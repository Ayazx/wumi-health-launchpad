import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, role }),
      });
      
      if (response.ok) {
        setEmail('');
        setRole('');
        alert('Thanks for joining our waitlist!');
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <footer className="bg-gradient-hero text-white">
      {/* Main CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-h2 font-bold mb-4">
            Ready to transform your<br />
            clinic's operations?
          </h2>
          <p className="text-lead text-white/90 mb-8 max-w-2xl mx-auto">
            Join hundreds of clinics already using Wumi Health to save time, reduce billing leakage, 
            and focus on what matters most—patient care.
          </p>
        </div>

        {/* Waitlist Form */}
        <form onSubmit={handleWaitlistSubmit} className="max-w-md mx-auto mb-16">
          <div className="space-y-4">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
            />
            <Select value={role} onValueChange={setRole} required>
              <SelectTrigger className="bg-white/10 border-white/20 text-white">
                <SelectValue placeholder="Select your role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="physician">Physician</SelectItem>
                <SelectItem value="practice-manager">Practice Manager</SelectItem>
                <SelectItem value="administrator">Administrator</SelectItem>
                <SelectItem value="billing-specialist">Billing Specialist</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
            <Button type="submit" variant="hero-outline" size="lg" className="w-full">
              Join the Waitlist
            </Button>
          </div>
        </form>
      </div>

      {/* Footer Links */}
      <div className="border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-white/20 rounded-lg"></div>
                <span className="font-bold text-xl">Wumi Health</span>
              </div>
              <p className="text-white/80 mb-4 max-w-md">
                The all-in-one practice management platform designed specifically for 
                small and medium healthcare practices.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-white/80">
                <li><a href="/about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="/blog" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-white/80">
                <li><a href="/contact" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="/contact" className="hover:text-white transition-colors">Contact Support</a></li>
                <li><a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-white/60 text-sm">
              © 2024 Wumi Health. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-white/60 hover:text-white text-sm">Privacy</a>
              <a href="#" className="text-white/60 hover:text-white text-sm">Terms</a>
              <a href="#" className="text-white/60 hover:text-white text-sm">Security</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;