import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { Check, ArrowLeft } from 'lucide-react';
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

const RequestDemo = () => {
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
      <div className="fixed inset-0 w-full h-full overflow-hidden">
        <iframe 
          src='https://my.spline.design/abstractgradientbackground-2IQJPyEwMJRSEu3lwhQvN7cC/' 
          frameBorder='0' 
          width='100%' 
          height='100%'
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ border: 'none' }}
        />
        <div className="absolute inset-0 flex items-center justify-center p-4 z-10 pointer-events-auto">
          <Link 
            to="/" 
            className="absolute top-6 left-6 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all text-white/80 hover:text-white"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <Card className="w-full max-w-lg border-0 bg-white/10 backdrop-blur-md shadow-2xl">
            <CardContent className="text-center py-12 space-y-4">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                <Check className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-2xl font-bold text-neutral-900">Thanks! Your demo request is in</CardTitle>
              <CardDescription className="text-neutral-600 text-lg">
                We'll reach out soon to schedule your personalized demo.
              </CardDescription>
              <div className="text-sm text-neutral-500 space-y-1 mt-6">
                <p>Response time: Within 24 hours</p>
                <p>No spam, just product love</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden">
      <iframe 
        src='https://my.spline.design/abstractgradientbackground-2IQJPyEwMJRSEu3lwhQvN7cC/' 
        frameBorder='0' 
        width='100%' 
        height='100%'
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ border: 'none' }}
      />
      <div className="absolute inset-0 flex items-center justify-center p-4 z-10 pointer-events-auto">
        <Link 
          to="/" 
          className="absolute top-6 left-6 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all text-white/80 hover:text-white"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <Card className="w-full max-w-lg border-0 bg-white/10 backdrop-blur-md shadow-2xl">
          <CardHeader className="text-center space-y-1">
            <CardTitle className="text-2xl font-bold text-neutral-900">Request Demo</CardTitle>
            <CardDescription className="text-neutral-600">
              We'd love to show you around
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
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
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="bg-white/20 backdrop-blur-sm border-0 shadow-inner text-white placeholder:text-primary/80 focus:bg-white/30 transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Work Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="bg-white/20 backdrop-blur-sm border-0 shadow-inner text-white placeholder:text-primary/80 focus:bg-white/30 transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="org">Company Name / Organization</Label>
                <Input
                  id="org"
                  name="org"
                  type="text"
                  value={formData.org}
                  onChange={handleInputChange}
                  className="bg-white/20 backdrop-blur-sm border-0 shadow-inner text-white placeholder:text-primary/80 focus:bg-white/30 transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number <span className="text-neutral-500">(Optional)</span></Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="bg-white/20 backdrop-blur-sm border-0 shadow-inner text-white placeholder:text-primary/80 focus:bg-white/30 transition-all"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="notes">Anything specific you'd like us to cover? <span className="text-neutral-500">(Optional)</span></Label>
                <Textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows={4}
                  className="resize-none bg-white/20 backdrop-blur-sm border-0 shadow-inner text-white placeholder:text-primary/80 focus:bg-white/30 transition-all"
                />
              </div>

              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 rounded-md transition-colors"
              >
                {isSubmitting ? 'Submitting...' : 'Show Me the Demo'}
              </Button>
            </form>

            <div className="text-center text-sm text-neutral-500 space-y-1">
              <p>We'll get back to you within 24 hours</p>
              <p>No spam, just product love</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RequestDemo;