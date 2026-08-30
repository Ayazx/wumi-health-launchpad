import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import wumiLogo from '@/assets/wumi-logo-header.png';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import ThemeToggle from '@/components/ThemeToggle';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const { user, signOut } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let timeoutId: ReturnType<typeof setTimeout>;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      clearTimeout(timeoutId);

      if (currentScrollY < lastScrollY || currentScrollY < 100) {
        setIsVisible(true);
      } else if (Math.abs(currentScrollY - lastScrollY) > 10) {
        setIsVisible(false);
        timeoutId = setTimeout(() => setIsVisible(true), 600);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timeoutId);
    };
  }, []);

  // Check admin status
  useEffect(() => {
    let mounted = true;

    const checkAdmin = async () => {
      if (!user) {
        setIsAdmin(false);
        return;
      }

      try {
        const { data, error } = await supabase.rpc('has_role', {
          _user_id: user.id,
          _role: 'admin'
        });

        if (mounted && data && !error) {
          setIsAdmin(true);
        } else if (mounted) {
          setIsAdmin(false);
        }
      } catch (error) {
        if (mounted) {
          setIsAdmin(false);
        }
      }
    };

    checkAdmin();

    return () => {
      mounted = false;
    };
  }, [user]);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/blog', label: 'Field Notes' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-[9999] transition-transform duration-medium ease-wumi ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}
      style={{ background: 'color-mix(in srgb, var(--canvas) 72%, transparent)', backdropFilter: 'blur(16px)', borderBottom: '1px solid var(--hairline)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="flex items-center">
              <img src={wumiLogo} alt="Wumi Health" className="h-12 w-auto" />
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}
                className="link-slide text-sm font-medium transition-colors hover:text-mint-core"
                style={{ color: 'var(--text-muted)' }}>
                {link.label}
              </a>
            ))}
          </nav>

          {/* Theme toggle + Desktop CTA */}
          <div className="hidden md:flex items-center space-x-3">
            <ThemeToggle />
            {user ? (
              <>
                <Link to="/see-demo">
                  <Button variant="ghost" size="sm">Demo</Button>
                </Link>
                {isAdmin && (
                  <Link to="/admin/access-requests">
                    <Button variant="ghost" size="sm">Admin</Button>
                  </Link>
                )}
                <span className="text-sm max-w-[150px] truncate" style={{ color: 'var(--text-muted)' }}>
                  {user.email}
                </span>
                <Button variant="outline" size="sm" onClick={signOut}>Sign Out</Button>
              </>
            ) : (
              <>
                <Link to="/signin">
                  <Button variant="ghost" size="sm">Sign In</Button>
                </Link>
                <Link to="/request-demo">
                  <Button variant="hero" size="sm">Request Demo</Button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-1">
            <ThemeToggle />
            <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-6" style={{ borderTop: '1px solid var(--hairline)' }}>
            <div className="pt-4 space-y-1">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2 font-medium rounded-lg transition-colors hover:bg-surface2"
                  style={{ color: 'var(--text-muted)' }}>
                  {link.label}
                </a>
              ))}
              <div className="pt-4 space-y-2 px-3">
                {user ? (
                  <>
                    <Link to="/see-demo" className="block" onClick={() => setIsMenuOpen(false)}>
                      <Button variant="outline" size="sm" className="w-full">Demo</Button>
                    </Link>
                    {isAdmin && (
                      <Link to="/admin/access-requests" className="block" onClick={() => setIsMenuOpen(false)}>
                        <Button variant="outline" size="sm" className="w-full">Admin</Button>
                      </Link>
                    )}
                    <div className="px-3 py-2 text-sm" style={{ color: 'var(--text-muted)' }}>
                      {user.email}
                    </div>
                    <Button variant="outline" size="sm" className="w-full" onClick={signOut}>
                      Sign Out
                    </Button>
                  </>
                ) : (
                  <>
                    <Link to="/signin" className="block" onClick={() => setIsMenuOpen(false)}>
                      <Button variant="outline" size="sm" className="w-full">Sign In</Button>
                    </Link>
                    <Link to="/request-demo" className="block" onClick={() => setIsMenuOpen(false)}>
                      <Button variant="hero" size="sm" className="w-full">Request Demo</Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
