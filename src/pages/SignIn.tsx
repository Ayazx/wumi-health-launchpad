import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const navigate = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setErr(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) return setErr(error.message);
    navigate('/see-demo');
  };

  return (
    <div className="mx-auto max-w-md p-6">
      <h1 className="text-2xl font-semibold mb-2">Sign In</h1>
      <p className="text-sm text-muted-foreground mb-6">Use your work email and password.</p>
      <form onSubmit={onSubmit} className="space-y-4">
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
          {loading ? 'Signing in…' : 'Sign In'}
        </Button>
      </form>
      <p className="text-sm mt-4">No account? <Link to="/signup" className="underline">Sign up</Link></p>
    </div>
  );
}
