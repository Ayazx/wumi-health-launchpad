import { useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function SignUp() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setErr(null);
    const { error } = await supabase.auth.signUp({
      email, password,
      options: {
        emailRedirectTo: `${window.location.origin}/signin`,
        data: { full_name: fullName },
      }
    });
    setLoading(false);
    if (error) return setErr(error.message);
    setDone(true);
  };

  if (done) {
    return (
      <div className="mx-auto max-w-md p-6">
        <h1 className="text-2xl font-semibold mb-2">Account created</h1>
        <p className="text-sm text-muted-foreground">
          You can now sign in with your email and password.
        </p>
        <div className="mt-4">
          <Link to="/signin" className="underline">Go to Sign In</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md p-6">
      <h1 className="text-2xl font-semibold mb-2">Create Account</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <Label>Full Name</Label>
          <Input required value={fullName} onChange={e=>setFullName(e.target.value)} />
        </div>
        <div>
          <Label>Work Email</Label>
          <Input type="email" required value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <Label>Password</Label>
          <Input type="password" required value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        {err && <div className="text-red-600 text-sm">{err}</div>}
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? 'Creating…' : 'Create Account'}
        </Button>
      </form>
      <p className="text-sm mt-4">Already have an account? <Link to="/signin" className="underline">Sign in</Link></p>
    </div>
  );
}
