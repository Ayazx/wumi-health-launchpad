import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Check, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

function AfterSignup({ email }: { email: string }) {
  const [sending, setSending] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const resend = async () => {
    setSending(true); setMsg(null); setErr(null);
    const { error } = await supabase.auth.resend({ type: 'signup', email });
    setSending(false);
    if (error) setErr(error.message);
    else setMsg('Verification email sent. Please check your inbox.');
  };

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
        <Card className="w-full max-w-md border-0 bg-white/10 backdrop-blur-md shadow-2xl">
          <CardContent className="text-center py-12 space-y-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-neutral-900">Check Your Email 📧</CardTitle>
            <CardDescription className="text-neutral-600">
              We sent a verification link to <strong>{email}</strong>. Click it to activate your account.
            </CardDescription>
            
            <div className="mt-4 space-y-3">
              <div className="flex gap-3 justify-center flex-wrap">
                <button 
                  className="text-sm underline text-primary hover:text-primary/80" 
                  onClick={resend} 
                  disabled={sending}
                >
                  {sending ? 'Resending…' : 'Resend verification email'}
                </button>
                <a 
                  href="https://mail.google.com" 
                  className="text-sm underline text-primary hover:text-primary/80" 
                  target="_blank" 
                  rel="noreferrer"
                >
                  Open Gmail
                </a>
                <a 
                  href="https://outlook.live.com" 
                  className="text-sm underline text-primary hover:text-primary/80" 
                  target="_blank" 
                  rel="noreferrer"
                >
                  Open Outlook
                </a>
              </div>
              {msg && <div className="text-green-600 text-sm">{msg}</div>}
              {err && <div className="text-red-600 text-sm">{err}</div>}
            </div>

            <Link to="/signin" className="inline-block mt-6">
              <Button variant="outline" className="bg-white/20 backdrop-blur-sm border-0 hover:bg-white/30">
                Go to Sign In
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

const SignUp = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/signin`,
        data: {
          full_name: fullName,
        },
      },
    });

    setLoading(false);

    if (error) {
      toast({
        variant: 'destructive',
        title: 'Sign up failed',
        description: error.message,
      });
      return;
    }

    setIsSubmitted(true);
  };

  const passwordRequirements = {
    length: password.length >= 8,
    hasLetter: /[a-zA-Z]/.test(password),
    hasNumber: /\d/.test(password)
  };

  const isPasswordValid = Object.values(passwordRequirements).every(Boolean);

  if (isSubmitted) {
    return <AfterSignup email={email} />;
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
        <Card className="w-full max-w-md border-0 bg-white/10 backdrop-blur-md shadow-2xl">
        <CardHeader className="text-center space-y-1">
          <CardTitle className="text-2xl font-bold text-neutral-900">Create Your Account</CardTitle>
          <CardDescription className="text-neutral-600">
            Join thousands of healthcare professionals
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
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="bg-white/20 backdrop-blur-sm border-0 shadow-inner text-white placeholder:text-primary/80 focus:bg-white/30 transition-all pr-12"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-white/70" />
                  ) : (
                    <Eye className="h-4 w-4 text-white/70" />
                  )}
                </Button>
              </div>
              
              {password && (
                <div className="text-xs space-y-1 mt-2">
                  <p className="text-neutral-600 mb-1">Password requirements:</p>
                  <div className="space-y-1">
                    <div className={`flex items-center gap-2 ${passwordRequirements.length ? 'text-green-600' : 'text-neutral-500'}`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${passwordRequirements.length ? 'bg-green-600' : 'bg-neutral-300'}`} />
                      At least 8 characters
                    </div>
                    <div className={`flex items-center gap-2 ${passwordRequirements.hasLetter ? 'text-green-600' : 'text-neutral-500'}`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${passwordRequirements.hasLetter ? 'bg-green-600' : 'bg-neutral-300'}`} />
                      Contains letters
                    </div>
                    <div className={`flex items-center gap-2 ${passwordRequirements.hasNumber ? 'text-green-600' : 'text-neutral-500'}`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${passwordRequirements.hasNumber ? 'bg-green-600' : 'bg-neutral-300'}`} />
                      Contains numbers
                    </div>
                  </div>
                  <p className="text-neutral-500 italic mt-2">
                    No, 'password123' doesn't count 😉
                  </p>
                </div>
              )}
            </div>

            <Button 
              type="submit" 
              className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 rounded-md transition-colors"
              disabled={!isPasswordValid || loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating account...
                </>
              ) : (
                'Create Account'
              )}
            </Button>
          </form>

          <div className="text-center">
            <p className="text-neutral-600 text-sm">
              Already have an account?{' '}
              <Link 
                to="/signin" 
                className="text-primary hover:text-primary/80 font-medium transition-colors"
              >
                Sign In
              </Link>
            </p>
          </div>
        </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SignUp;