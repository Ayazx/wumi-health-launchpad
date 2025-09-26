import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { supabase } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';

interface FormData {
  name: string;
  email: string;
  org: string;
  phone: string;
  notes: string;
  honeypot: string; // Hidden field for spam protection
}

export const RequestDemoForm = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    org: '',
    phone: '',
    notes: '',
    honeypot: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = (): string | null => {
    if (!formData.name.trim()) return 'Name is required';
    if (!formData.email.trim()) return 'Email is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) return 'Invalid email format';
    if (formData.honeypot) return 'Spam detected'; // Honeypot check
    return null;
  };

  const triggerZapierWebhook = async (data: any) => {
    const webhookUrl = import.meta.env.VITE_ZAPIER_WEBHOOK_URL;
    if (!webhookUrl) return;

    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        mode: 'no-cors',
        body: JSON.stringify({
          type: 'demo_request',
          timestamp: new Date().toISOString(),
          ...data
        })
      });
    } catch (error) {
      console.error('Zapier webhook error:', error);
    }
  };

  const trackGAEvent = () => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'request_demo_submitted', {
        event_category: 'engagement',
        event_label: 'demo_form'
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationError = validateForm();
    if (validationError) {
      toast({
        title: 'Error',
        description: validationError,
        variant: 'destructive'
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const submitData = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        org: formData.org.trim() || null,
        phone: formData.phone.trim() || null,
        notes: formData.notes.trim() || null
      };

      const { error } = await supabase
        .from('demo_requests')
        .insert([submitData]);

      if (error) throw error;

      // Fire analytics event
      trackGAEvent();

      // Trigger Zapier webhook
      await triggerZapierWebhook(submitData);

      setIsSubmitted(true);
      toast({
        title: 'Success!',
        description: 'Demo request submitted successfully. We\'ll be in touch soon!'
      });
    } catch (error) {
      console.error('Demo request error:', error);
      toast({
        title: 'Error',
        description: 'Failed to submit demo request. Please try again.',
        variant: 'destructive'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-h3 text-primary">Request Received!</CardTitle>
          <CardDescription>
            Thank you for your interest. Our team will contact you within 24 hours to schedule your demo.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button 
            onClick={() => setIsSubmitted(false)} 
            variant="outline" 
            className="w-full"
          >
            Submit Another Request
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="text-h3">Request a Demo</CardTitle>
        <CardDescription>
          Get a personalized demo of our platform
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Honeypot field - hidden from users */}
          <div style={{ display: 'none' }}>
            <Label htmlFor="honeypot">Leave this field empty</Label>
            <Input
              id="honeypot"
              name="honeypot"
              value={formData.honeypot}
              onChange={handleInputChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              placeholder="Enter your full name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="org">Organization</Label>
            <Input
              id="org"
              name="org"
              value={formData.org}
              onChange={handleInputChange}
              placeholder="Your organization"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="Your phone number"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes</Label>
            <Textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              placeholder="Tell us about your specific needs"
              rows={3}
            />
          </div>

          <Button 
            type="submit" 
            className="w-full" 
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Request Demo'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};