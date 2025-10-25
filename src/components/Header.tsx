import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';

export function Header() {
  const { user, signOut } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!user) return setIsAdmin(false);
      const { data, error } = await supabase.rpc('has_role', { _user_id: user.id, _role: 'admin' });
      if (!mounted) return;
      setIsAdmin(Boolean(data) && !error);
    })();
    return () => { mounted = false; };
  }, [user]);

  return (
    <header className="w-full border-b bg-background">
      <div className="mx-auto max-w-6xl flex items-center justify-between p-4">
        <Link to="/" className="font-semibold text-lg">Wumi Health</Link>
        <nav className="flex items-center gap-3">
          <Link to="/see-demo" className="text-sm hover:underline">Demo</Link>
          <Link to="/request-demo" className="text-sm hover:underline">Request Demo</Link>
          {user ? (
            <>
              {isAdmin && <Link to="/admin/access-requests" className="text-sm hover:underline">Admin</Link>}
              <span className="text-sm text-muted-foreground hidden sm:inline">{user.email}</span>
              <Button size="sm" variant="outline" onClick={signOut}>Sign Out</Button>
            </>
          ) : (
            <>
              <Link to="/signin" className="text-sm hover:underline">Sign In</Link>
              <Link to="/signup" className="text-sm hover:underline">Sign Up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}