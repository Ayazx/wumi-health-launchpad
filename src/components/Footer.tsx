import { Button } from '@/components/ui/button';
import wumiLogo from '@/assets/wumi-logo-header.png';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative overflow-hidden" style={{ background: 'var(--deep)', borderTop: '1px solid var(--hairline)' }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, var(--brand-ring), transparent)' }}></div>

      {/* Main CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-section relative">
        <div className="text-center mb-14">
          <h2 className="text-h2 mb-6" style={{ color: 'var(--text)' }}>
            Bring your clinic onto the <span className="accent-word">record</span>
          </h2>
          <p className="text-lead max-w-2xl mx-auto" style={{ color: 'var(--text-muted)' }}>
            Join the waitlist for early access — the first cohort of clinics goes live once
            the pharmacy vertical closes.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="hero" size="lg" className="group" asChild>
            <Link to="/join-waitlist">
              Join the Waitlist
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button variant="hero-secondary" size="lg" asChild>
            <Link to="/contact">Talk to the Team</Link>
          </Button>
        </div>
      </div>

      {/* Footer Links */}
      <div style={{ borderTop: '1px solid var(--hairline)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="md:col-span-2">
              <img src={wumiLogo} alt="Wumi Health" className="h-8 w-auto mb-4" />
              <p className="max-w-md text-body leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                The clinic operating system for Pakistan — one consent-governed health record
                anchored to each patient's CNIC, with labs and pharmacies on the same rails.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold mb-4 text-sm uppercase tracking-widest" style={{ color: 'var(--text)' }}>Company</h3>
              <ul className="space-y-2" style={{ color: 'var(--text-muted)' }}>
                <li><a href="/about" className="link-slide hover:text-mint-core transition-colors">About</a></li>
                <li><a href="/blog" className="link-slide hover:text-mint-core transition-colors">Field Notes</a></li>
                <li><a href="/contact" className="link-slide hover:text-mint-core transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="font-semibold mb-4 text-sm uppercase tracking-widest" style={{ color: 'var(--text)' }}>Get Involved</h3>
              <ul className="space-y-2" style={{ color: 'var(--text-muted)' }}>
                <li><Link to="/join-waitlist" className="link-slide hover:text-mint-core transition-colors">Join the Waitlist</Link></li>
                <li><Link to="/request-demo" className="link-slide hover:text-mint-core transition-colors">Request a Demo</Link></li>
                <li><Link to="/contact" className="link-slide hover:text-mint-core transition-colors">Partnerships</Link></li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4" style={{ borderTop: '1px solid var(--hairline)' }}>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              © 2026 Wumi Health. All rights reserved.
            </p>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              Built in Pakistan · Patient records owned by patients
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
