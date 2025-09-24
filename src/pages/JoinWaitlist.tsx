import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { Check, ArrowLeft } from 'lucide-react';

const JoinWaitlist = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [usage, setUsage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle waitlist logic here
    console.log('Waitlist signup:', { fullName, email, usage });
    setIsSubmitted(true);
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
              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-white">Full Name</Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  className="bg-white/20 backdrop-blur-sm border-0 shadow-inner text-white placeholder:text-primary/80 focus:bg-white/30 transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-white">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-white/20 backdrop-blur-sm border-0 shadow-inner text-white placeholder:text-primary/80 focus:bg-white/30 transition-all"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="usage" className="text-white">How do you plan to use Lovable? <span className="text-white/60">(Optional)</span></Label>
                <Select value={usage} onValueChange={setUsage}>
                  <SelectTrigger className="bg-white/20 backdrop-blur-sm border-0 shadow-inner text-white focus:bg-white/30 transition-all">
                    <SelectValue placeholder="Choose an option" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="research">Research</SelectItem>
                    <SelectItem value="team-collaboration">Team Collaboration</SelectItem>
                    <SelectItem value="personal">Personal Projects</SelectItem>
                    <SelectItem value="business">Business Use</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 rounded-md transition-colors"
              >
                Count Me In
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