import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';

export default function AuthDebug() {
  const { user, loading } = useAuth();
  const [session, setSession] = useState<any | null>(null);
  const [profile, setProfile] = useState<any | null>(null);
  const [roles, setRoles] = useState<any[]>([]);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
      if (!user) return;
      const { data: p } = await supabase.from('profiles').select('*').eq('id', user.id).maybeSingle();
      setProfile(p || null);
      const { data: rs } = await supabase.from('user_roles').select('*').eq('user_id', user.id);
      setRoles(rs || []);
      const { data: admin } = await supabase.rpc('has_role', { _user_id: user.id, _role: 'admin' });
      setIsAdmin(Boolean(admin));
    })();
  }, [user]);

  return (
    <div className="mx-auto max-w-3xl p-6 space-y-4">
      <h1 className="text-2xl font-semibold mb-2">Auth Debug</h1>
      <Button onClick={() => window.location.reload()}>Refresh Page</Button>
      <pre className="bg-muted p-3 rounded overflow-auto text-xs">{JSON.stringify({ loading, user }, null, 2)}</pre>
      <pre className="bg-muted p-3 rounded overflow-auto text-xs">{JSON.stringify({ session }, null, 2)}</pre>
      <pre className="bg-muted p-3 rounded overflow-auto text-xs">{JSON.stringify({ profile }, null, 2)}</pre>
      <pre className="bg-muted p-3 rounded overflow-auto text-xs">{JSON.stringify({ roles, isAdmin }, null, 2)}</pre>
    </div>
  );
}
