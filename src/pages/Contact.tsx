import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Mail, MapPin, Clock, ArrowRight, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    type: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert("Thanks for reaching out! We'll get back to you soon.");
    setFormData({ name: '', email: '', organization: '', type: '', message: '' });
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="eyebrow-chip mb-5">Contact</div>
          <h1 className="text-h1 mb-6" style={{ color: 'var(--text)' }}>
            Talk to the <span className="accent-word">team</span>
          </h1>
          <p className="text-lead max-w-2xl mx-auto" style={{ color: 'var(--text-muted)' }}>
            Clinics, labs and pharmacies interested in joining early — or partners who want to
            build the connected health layer for Pakistan with us.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="pb-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="ember-card p-8">
              <h2 className="text-h3 font-semibold mb-6" style={{ color: 'var(--text)' }}>Send us a message</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-muted)' }}>
                      Full Name *
                    </label>
                    <Input
                      required
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-muted)' }}>
                      Email *
                    </label>
                    <Input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-muted)' }}>
                    Clinic / Lab / Organization
                  </label>
                  <Input
                    value={formData.organization}
                    onChange={(e) => handleChange('organization', e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-muted)' }}>
                    I'm reaching out as *
                  </label>
                  <Select value={formData.type} onValueChange={(value) => handleChange('type', value)} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose one" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="clinic">Clinic / Physician</SelectItem>
                      <SelectItem value="lab">Laboratory</SelectItem>
                      <SelectItem value="pharmacy">Pharmacy</SelectItem>
                      <SelectItem value="patient">Patient — early access</SelectItem>
                      <SelectItem value="partnership">Partnership / Integration</SelectItem>
                      <SelectItem value="investor">Investor</SelectItem>
                      <SelectItem value="general">General Inquiry</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-muted)' }}>
                    Message *
                  </label>
                  <Textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                  />
                </div>

                <Button type="submit" variant="hero" size="lg" className="w-full">
                  Send Message
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-h3 font-semibold mb-6" style={{ color: 'var(--text)' }}>Reach us directly</h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'var(--chip)' }}>
                      <Mail className="h-6 w-6 text-mint-core" />
                    </div>
                    <div>
                      <h3 className="font-semibold" style={{ color: 'var(--text)' }}>Email</h3>
                      <p style={{ color: 'var(--text-muted)' }}>hello@wumihealth.com</p>
                      <p className="text-sm" style={{ color: 'var(--text-muted)' }}>We read everything; replies within two working days</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'var(--chip)' }}>
                      <MapPin className="h-6 w-6 text-mint-core" />
                    </div>
                    <div>
                      <h3 className="font-semibold" style={{ color: 'var(--text)' }}>Where we work</h3>
                      <p style={{ color: 'var(--text-muted)' }}>
                        Built in Pakistan, for Pakistan first —<br />
                        expanding across MENA next.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'var(--chip)' }}>
                      <Clock className="h-6 w-6 text-mint-core" />
                    </div>
                    <div>
                      <h3 className="font-semibold" style={{ color: 'var(--text)' }}>Early access</h3>
                      <p style={{ color: 'var(--text-muted)' }}>
                        We're onboarding a small first cohort of clinics while the pharmacy
                        vertical completes. Join the waitlist to hold a place.
                      </p>
                      <Button variant="sec" size="sm" className="mt-3 group" asChild>
                        <a href="/join-waitlist">
                          Join the Waitlist
                          <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security posture card */}
              <div className="rounded-card p-6" style={{ background: 'var(--chip)', boxShadow: 'inset 0 0 0 1px var(--brand-ring)' }}>
                <div className="flex items-center gap-3 mb-2">
                  <ShieldCheck className="h-5 w-5 text-mint-core" />
                  <h3 className="font-semibold" style={{ color: 'var(--text)' }}>How your data is protected</h3>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  Row-level security on every table, an immutable audit trail, and free-text PHI
                  encrypted at rest. Access is consent-governed — the patient grants it, denial
                  always wins.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
