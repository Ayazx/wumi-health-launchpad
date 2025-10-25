import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { Check, ArrowLeft, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

const RequestDemo = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('submit-demo-request', {
        body: {
          name: fullName,
          email: email,
          org: company,
          notes: message,
        },
      });

      if (error) throw error;

      console.log('Demo request submitted:', data);
      setIsSubmitted(true);
    } catch (error) {
      console.error('Error submitting demo request:', error);
      toast({
        title: 'Error',
        description: 'Failed to submit demo request. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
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
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  className="bg-white/20 backdrop-blur-sm border-0 shadow-inner text-white placeholder:text-primary/80 focus:bg-white/30 transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Work Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-white/20 backdrop-blur-sm border-0 shadow-inner text-white placeholder:text-primary/80 focus:bg-white/30 transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="company">Company Name / Organization</Label>
                <Input
                  id="company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  required
                  className="bg-white/20 backdrop-blur-sm border-0 shadow-inner text-white placeholder:text-primary/80 focus:bg-white/30 transition-all"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message">Anything specific you'd like us to cover? <span className="text-neutral-500">(Optional)</span></Label>
                <Textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  className="resize-none bg-white/20 backdrop-blur-sm border-0 shadow-inner text-white placeholder:text-primary/80 focus:bg-white/30 transition-all"
                />
              </div>

              <Button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 rounded-md transition-colors"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Show Me the Demo'
                )}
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