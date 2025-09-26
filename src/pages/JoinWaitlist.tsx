import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { Check, ArrowLeft } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';

interface FormData {
  name: string;
  email: string;
  role: string;
  honeypot: string; // Hidden field for spam protection
}

const JoinWaitlist = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    role: '',
    honeypot: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRoleChange = (value: string) => {
    setFormData(prev => ({ ...prev, role: value }));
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
          type: 'waitlist_signup',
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
      (window as any).gtag('event', 'join_waitlist_submitted', {
        event_category: 'engagement',
        event_label: 'waitlist_form'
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
        role: formData.role || null
      };

      const { error } = await supabase
        .from('waitlist')
        .insert([submitData]);

      if (error) throw error;

      // Fire analytics event
      trackGAEvent();

      // Trigger Zapier webhook
      await triggerZapierWebhook(submitData);

      setIsSubmitted(true);
      toast({
        title: 'Success!',
        description: 'You\'ve been added to our waitlist. We\'ll notify you when we launch!'
      });
    } catch (error) {
      console.error('Waitlist signup error:', error);
      toast({
        title: 'Error',
        description: 'Failed to join waitlist. Please try again.',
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
          src='https://my.spline.design/animatedbackgroundgradientforweb-QQJp2dBfngHGTzFBGlCKPEmD/' 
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
          <Card className="w-full max-w-md border-0 bg-white/10 backdrop-blur-md shadow-2xl">
            <CardContent className="text-center py-12 space-y-4">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                <Check className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-2xl font-bold text-white">Boom! You're officially lovable</CardTitle>
              <CardDescription className="text-white/80 text-lg">
                Get ready for something amazing coming your way.
              </CardDescription>
              <div className="text-sm text-white/60 space-y-1 mt-6">
                <p>You'll be the first to know when we launch</p>
                <p>No spam, just lovable updates</p>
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
        src='https://my.spline.design/animatedbackgroundgradientforweb-QQJp2dBfngHGTzFBGlCKPEmD/' 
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
        <Card className="w-full max-w-md border-0 bg-white/10 backdrop-blur-md shadow-2xl">
          <CardHeader className="text-center space-y-1">
            <CardTitle className="text-2xl font-bold text-white">Be the first to know</CardTitle>
            <CardDescription className="text-white/80">
              Spots are limited — sign up to get early access.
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
                <Label htmlFor="name" className="text-white">Full Name</Label>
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
                <Label htmlFor="email" className="text-white">Email Address</Label>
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
                <Label htmlFor="role" className="text-white">How do you plan to use Wumi? <span className="text-white/60">(Optional)</span></Label>
                <Select value={formData.role} onValueChange={handleRoleChange}>
                  <SelectTrigger className="bg-white/20 backdrop-blur-sm border-0 shadow-inner text-white focus:bg-white/30 transition-all">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="healthcare-provider">Healthcare Provider</SelectItem>
                    <SelectItem value="administrator">Administrator</SelectItem>
                    <SelectItem value="patient">Patient</SelectItem>
                    <SelectItem value="developer">Developer</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 rounded-md transition-colors"
              >
                {isSubmitting ? 'Joining...' : 'Count Me In'}
              </Button>
            </form>

            <div className="text-center text-sm text-white/60">
              <p>We'll only email you about early access — no spam</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default JoinWaitlist;