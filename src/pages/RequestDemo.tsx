import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

const RequestDemo = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle demo request logic here
    console.log('Demo request:', { fullName, email, company, message });
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-100 to-white flex items-center justify-center p-4">
        <Card className="w-full max-w-lg">
          <CardContent className="text-center py-12 space-y-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-8 h-8 text-blue-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-neutral-900">Thanks! Your demo request is in 🚀</CardTitle>
            <CardDescription className="text-neutral-600 text-lg">
              We'll reach out soon to schedule your personalized demo.
            </CardDescription>
            <div className="text-sm text-neutral-500 space-y-1 mt-6">
              <p>📅 Response time: Within 24 hours</p>
              <p>💙 No spam, just product love</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-100 to-white flex items-center justify-center p-4">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center space-y-1">
          <CardTitle className="text-2xl font-bold text-neutral-900">Request a Demo 🚀</CardTitle>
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
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Work Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your work email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="company">Company Name / Organization</Label>
              <Input
                id="company"
                type="text"
                placeholder="Enter your company name"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="message">Anything specific you'd like us to cover? <span className="text-neutral-500">(Optional)</span></Label>
              <Textarea
                id="message"
                placeholder="Tell us about your specific needs or challenges..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                className="resize-none"
              />
            </div>

            <Button 
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-md transition-colors"
            >
              Show Me the Demo 🚀
            </Button>
          </form>

          <div className="text-center text-sm text-neutral-500 space-y-1">
            <p>📞 We'll get back to you within 24 hours</p>
            <p>🔒 No spam, just product love 💙</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RequestDemo;