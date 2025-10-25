import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';

function DemoPlaceholder() {
  return (
    <div className="mx-auto max-w-2xl p-6">
      <h1 className="text-2xl font-semibold mb-2">AI Demo</h1>
      <p className="text-muted-foreground">Your demo loads here. Replace this with the HMIS demo UI.</p>
    </div>
  );
}

export default function SeeDemo() {
  const { user, signOut } = useAuth();
  const [loading, setLoading] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      if (!user) {
        setLoading(false);
        return;
      }
      const { data, error } = await supabase.functions.invoke('get-access-state');
      if (!error && data?.demo_access) setHasAccess(true);
      setLoading(false);
    })();
  }, [user]);

  if (loading) return <div className="p-6 text-center">Loading…</div>;

  if (!user) {
    return (
      <div className="mx-auto max-w-md p-6 text-center">
        <h1 className="text-2xl font-semibold mb-2">Sign In to Access Demo</h1>
        <p className="text-muted-foreground mb-6">Please sign in to access the AI-powered HMIS demo.</p>
        <div className="flex gap-3 justify-center">
          <Link to="/signin" className="underline">Sign In</Link>
          <span>·</span>
          <Link to="/signup" className="underline">Create Account</Link>
          <span>·</span>
          <Link to="/request-demo" className="underline">Request Demo</Link>
        </div>
      </div>
    );
  }

  if (!hasAccess) {
    return (
      <div className="mx-auto max-w-md p-6 text-center">
        <div className="text-5xl mb-2">🔒</div>
        <h1 className="text-2xl font-semibold">Demo Access Pending</h1>
        <p className="text-muted-foreground mt-2">Thanks! Your request is pending approval.</p>
        <div className="mt-4 text-sm text-muted-foreground">
          Signed in as: <strong>{user.email}</strong><br/>
          We'll notify you within 24 hours once your access is approved.
        </div>
        <div className="mt-6 flex gap-3 justify-center">
          <Button variant="outline" onClick={() => navigate('/request-demo')}>View Request Details</Button>
          <Button variant="ghost" onClick={signOut}>Sign Out</Button>
        </div>
        <p className="text-xs text-muted-foreground mt-4">No spam, just product love</p>
      </div>
    );
  }

  return <DemoPlaceholder />;
}
