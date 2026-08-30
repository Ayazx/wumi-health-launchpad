import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import wumiLogo from '@/assets/wumi-logo-header.png';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import ThemeToggle from '@/components/ThemeToggle';
import { Magnetic } from '@/components/magic/Magnetic';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [entered, setEntered] = useState(false);
  const { user, signOut } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Entrance slide on first paint
    const t = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(t);
  }, []);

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

      setScrolled(currentScrollY > 24);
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
    <header
      className={`fixed top-0 left-0 right-0 z-[9999] transition-transform duration-medium ease-wumi ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}
      style={{
        background: `color-mix(in srgb, var(--canvas) ${scrolled ? 82 : 60}%, transparent)`,
        backdropFilter: `blur(${scrolled ? 20 : 12}px)`,
        borderBottom: '1px solid var(--hairline)',
        transform: entered ? undefined : 'translateY(-100%)',
        transition: 'transform 700ms var(--easing), background 300ms var(--easing), backdrop-filter 300ms var(--easing)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-[height] duration-medium ease-wumi ${scrolled ? 'h-14' : 'h-20'}`}>
          {/* Logo — pops on hover */}
          <div className="flex-shrink-0">
            <a href="/" className="flex items-center group" aria-label="Wumi Health — home">
              <img
                src={wumiLogo}
                alt="Wumi Health"
                className="h-12 w-auto transition-transform duration-medium ease-wumi group-hover:scale-[1.07] group-hover:-rotate-1 group-focus-visible:scale-[1.07]"
                style={{ filter: 'drop-shadow(0 0 0px transparent)', transition: 'transform var(--motion-medium) var(--easing), filter var(--motion-medium) var(--easing)' }}
                onMouseEnter={(e) => { e.currentTarget.style.filter = 'drop-shadow(0 0 14px rgba(0, 206, 201, 0.45))'; }}
                onMouseLeave={(e) => { e.currentTarget.style.filter = 'drop-shadow(0 0 0px transparent)'; }}
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link, i) => (
              <a key={link.href} href={link.href}
                className="link-slide text-sm font-medium transition-colors duration-fast hover:text-mint-core"
                style={{
                  color: 'var(--text-muted)',
                  transitionDelay: `${i * 40}ms`,
                }}
                onMouseEnter={(e) => { e.currentTarget.style.letterSpacing = '0.04em'; }}
                onMouseLeave={(e) => { e.currentTarget.style.letterSpacing = '0em'; e.currentTarget.style.color = 'var(--text-muted)'; }}
              >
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
                <Magnetic strength={6}>
                  <Link to="/request-demo">
                    <Button variant="hero" size="sm">Request Demo</Button>
                  </Link>
                </Magnetic>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-1">
            <ThemeToggle />
            <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5 icon-tumble" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-6" style={{ borderTop: '1px solid var(--hairline)' }}>
            <div className="pt-4 space-y-1">
              {navLinks.map((link, i) => (
                <a key={link.href} href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2 font-medium rounded-lg transition-colors hover:bg-surface2"
                  style={{
                    color: 'var(--text-muted)',
                    animation: `menu-rise 420ms var(--easing) ${i * 60}ms both`,
                  }}>
                  {link.label}
                </a>
              ))}
              <style>{`@keyframes menu-rise { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }`}</style>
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
