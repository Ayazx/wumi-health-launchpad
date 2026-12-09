import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.58.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// Visitor text goes into HTML email: escape it, and cap it so the form cannot carry a payload.
const esc = (v: unknown, max = 200) =>
  String(v ?? "").slice(0, max).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const EMAIL_RE = /^[^\s@<>"]{1,64}@[^\s@<>"]{1,190}\.[a-z]{2,}$/i;

interface DemoRequestPayload {
  name: string;
  email: string;
  org: string;
  notes?: string;
  phone?: string;
}

serve(async (req: Request): Promise<Response> => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Get authenticated user if available
    const authHeader = req.headers.get("authorization");
    let userId: string | null = null;
    
    if (authHeader) {
      const token = authHeader.replace("Bearer ", "");
      const { data: { user }, error: authError } = await supabase.auth.getUser(token);
      if (!authError && user) {
        userId = user.id;
      }
    }

    const payload: DemoRequestPayload = await req.json();

    // Validate required fields
    if (!payload.name || !payload.email || !payload.org || !EMAIL_RE.test(String(payload.email))
      || String(payload.name).length > 120 || String(payload.org).length > 160
      || String(payload.notes ?? "").length > 2000 || String(payload.phone ?? "").length > 40) {
      return new Response(
        JSON.stringify({ error: "Missing required fields: name, email, org" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Insert demo request
    const { data: demoRequest, error: insertError } = await supabase
      .from("demo_requests")
      .insert({
        name: payload.name,
        email: payload.email,
        org: payload.org,
        notes: payload.notes || null,
        phone: payload.phone || null,
        user_id: userId,
        status: "pending",
        source: "website",
      })
      .select()
      .single();

    if (insertError) {
      console.error("Error inserting demo request:", insertError);
      return new Response(
        JSON.stringify({ error: "Failed to submit demo request" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    console.log("Demo request created:", demoRequest.id);

    // Send email notification (with fallback if RESEND_API_KEY missing)
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    const fromEmail = Deno.env.get("FROM_EMAIL") || "demo@wumihealth.com";
    const adminNotifyEmails = Deno.env.get("ADMIN_NOTIFY_EMAILS") || "";

    if (resendApiKey) {
      try {
        // Send user receipt email
        const userEmailResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [payload.email],
            subject: "Thanks for your demo request!",
            // Fixed text only: echoing visitor input to a typed-in address made this a relay.
            text: "Hello,\n\nThank you for requesting a demo of Wumi Health. We'll get back to you within 24 hours.\n\nIf you did not make this request, you can ignore this email.\n\nThe Wumi Health Team",
          }),
        });

        if (!userEmailResponse.ok) {
          console.error("Failed to send user email:", await userEmailResponse.text());
        } else {
          console.log("User receipt email sent");
        }

        // Send admin notification
        if (adminNotifyEmails) {
          const adminEmails = adminNotifyEmails.split(",").map((e) => e.trim());
          const adminEmailResponse = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${resendApiKey}`,
            },
            body: JSON.stringify({
              from: fromEmail,
              to: adminEmails,
              subject: `New Demo Request from ${String(payload.org).slice(0, 80).replace(/[\r\n]/g, " ")}`,
              html: `
                <h2>New Demo Request</h2>
                <ul>
                  <li><strong>Name:</strong> ${esc(payload.name, 120)}</li>
                  <li><strong>Email:</strong> ${esc(payload.email, 254)}</li>
                  <li><strong>Company:</strong> ${esc(payload.org, 160)}</li>
                  ${payload.phone ? `<li><strong>Phone:</strong> ${esc(payload.phone, 40)}</li>` : ""}
                  ${payload.notes ? `<li><strong>Notes:</strong> ${esc(payload.notes, 2000)}</li>` : ""}
                  <li><strong>User ID:</strong> ${userId || "Anonymous"}</li>
                  <li><strong>Request ID:</strong> ${demoRequest.id}</li>
                </ul>
                <p><a href="${supabaseUrl}/project/_/editor/${demoRequest.id}">View in Dashboard</a></p>
              `,
            }),
          });

          if (!adminEmailResponse.ok) {
            console.error("Failed to send admin email:", await adminEmailResponse.text());
          } else {
            console.log("Admin notification sent");
          }
        }
      } catch (emailError) {
        console.error("Email error:", emailError);
      }
    } else {
      console.log("⚠️ RESEND_API_KEY not set. Emails not sent (logged instead):");
      console.log("User receipt email would be sent");
      if (adminNotifyEmails) {
        console.log(`Admin notification would be sent to: ${adminNotifyEmails}`);
      }
    }

    return new Response(
      JSON.stringify({ ok: true, request_id: demoRequest.id }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in submit-demo-request:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
