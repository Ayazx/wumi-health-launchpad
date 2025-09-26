import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import wumiLogo from '@/assets/wumi-logo-header.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDifference = Math.abs(currentScrollY - lastScrollY);
      
      // Clear existing timeout
      clearTimeout(timeoutId);
      
      // Show header immediately when scrolling up or at top
      if (currentScrollY < lastScrollY || currentScrollY < 100) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && scrollDifference > 10) {
        // Hide header when scrolling down with significant movement
        setIsVisible(false);
      }
      
      // Show header briefly after scroll stops
      timeoutId = setTimeout(() => {
        if (currentScrollY > 100) {
          setIsVisible(true);
          // Hide again after 2 seconds if user continues scrolling
          setTimeout(() => {
            if (window.scrollY > currentScrollY + 50) {
              setIsVisible(false);
            }
          }, 2000);
        }
      }, 150);
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timeoutId);
    };
  }, [lastScrollY]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-[9999] bg-white/40 backdrop-blur-xl border-b border-white/30 will-change-transform transform-gpu transition-transform duration-300 ease-in-out ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}>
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
            <a href="/" className="text-neutral-700 hover:text-wumi-primary transition-colors font-semibold">Home</a>
            <a href="/about" className="text-neutral-700 hover:text-wumi-primary transition-colors font-semibold">About</a>
            <a href="/blog" className="text-neutral-700 hover:text-wumi-primary transition-colors font-semibold">Blog</a>
            <a href="/contact" className="text-neutral-700 hover:text-wumi-primary transition-colors font-semibold">Contact</a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/signin">
              <Button variant="ghost" size="sm" className="text-neutral-900 hover:bg-wumi-primary hover:text-white transition-all">
                Sign In
              </Button>
            </Link>
            <Link to="/request-demo">
              <Button variant="hero" size="sm">
                Request Demo
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-neutral-300">
              <a href="/" className="block px-3 py-2 text-neutral-700 hover:text-wumi-primary font-semibold">Home</a>
              <a href="/about" className="block px-3 py-2 text-neutral-700 hover:text-wumi-primary font-semibold">About</a>
              <a href="/blog" className="block px-3 py-2 text-neutral-700 hover:text-wumi-primary font-semibold">Blog</a>
              <a href="/contact" className="block px-3 py-2 text-neutral-700 hover:text-wumi-primary font-semibold">Contact</a>
              <div className="pt-4 space-y-2">
                <Link to="/signin" className="block">
                  <Button variant="ghost" size="sm" className="w-full text-neutral-900 hover:bg-wumi-primary hover:text-white transition-all">
                    Sign In
                  </Button>
                </Link>
                <Link to="/request-demo" className="block">
                  <Button variant="hero" size="sm" className="w-full">
                    Request Demo
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;