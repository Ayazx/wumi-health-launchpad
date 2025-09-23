import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    type: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thanks for reaching out! We\'ll get back to you within 24 hours.');
    setFormData({ name: '', email: '', company: '', type: '', message: '' });
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-h1 font-bold text-neutral-900 mb-6">
            Get in <span className="text-wumi-primary">Touch</span>
          </h1>
          <p className="text-lead text-neutral-700 max-w-2xl mx-auto">
            Questions about Wumi Health? Want to schedule a demo? 
            We'd love to hear from you and help transform your practice.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-wumi p-8">
              <h2 className="text-h2 font-bold text-neutral-900 mb-6">Send us a message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Full Name *
                    </label>
                    <Input
                      required
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Dr. Jane Smith"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Email *
                    </label>
                    <Input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="jane@clinic.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Practice/Organization
                  </label>
                  <Input
                    value={formData.company}
                    onChange={(e) => handleChange('company', e.target.value)}
                    placeholder="Sunshine Family Medicine"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Inquiry Type *
                  </label>
                  <Select value={formData.type} onValueChange={(value) => handleChange('type', value)} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select inquiry type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="demo">Request a Demo</SelectItem>
                      <SelectItem value="pricing">Pricing Questions</SelectItem>
                      <SelectItem value="support">Technical Support</SelectItem>
                      <SelectItem value="partnership">Partnership Opportunity</SelectItem>
                      <SelectItem value="general">General Inquiry</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Message *
                  </label>
                  <Textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Tell us about your practice and how we can help..."
                  />
                </div>
                
                <Button type="submit" variant="primary" size="lg" className="w-full">
                  Send Message
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-h2 font-bold text-neutral-900 mb-6">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-wumi-primary/10 rounded-lg flex items-center justify-center">
                      <Mail className="h-6 w-6 text-wumi-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-neutral-900">Email</h3>
                      <p className="text-neutral-700">hello@wumihealth.com</p>
                      <p className="text-sm text-neutral-500">We'll respond within 24 hours</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-wumi-secondary/10 rounded-lg flex items-center justify-center">
                      <Phone className="h-6 w-6 text-wumi-secondary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-neutral-900">Phone</h3>
                      <p className="text-neutral-700">(555) 123-WUMI</p>
                      <p className="text-sm text-neutral-500">Monday - Friday, 9 AM - 6 PM PST</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-wumi-accent/10 rounded-lg flex items-center justify-center">
                      <MapPin className="h-6 w-6 text-wumi-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-neutral-900">Office</h3>
                      <p className="text-neutral-700">
                        123 Healthcare Blvd<br />
                        San Francisco, CA 94107
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-neutral-700/10 rounded-lg flex items-center justify-center">
                      <Clock className="h-6 w-6 text-neutral-700" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-neutral-900">Support Hours</h3>
                      <p className="text-neutral-700">24/7 Emergency Support</p>
                      <p className="text-sm text-neutral-500">For existing customers</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-gradient-hero rounded-2xl p-6 text-white">
                <h3 className="font-semibold mb-2">Need immediate assistance?</h3>
                <p className="text-white/90 mb-4 text-sm">
                  Book a 15-minute demo call and see Wumi Health in action.
                </p>
                <Button variant="hero-outline" size="sm">
                  Schedule Demo Call
                </Button>
              </div>

              {/* FAQ Links */}
              <div>
                <h3 className="font-semibold text-neutral-900 mb-4">Frequently Asked</h3>
                <div className="space-y-3">
                  <a href="#" className="block text-wumi-primary hover:text-wumi-primary/80 text-sm">
                    How does Wumi Health pricing work?
                  </a>
                  <a href="#" className="block text-wumi-primary hover:text-wumi-primary/80 text-sm">
                    What integrations are supported?
                  </a>
                  <a href="#" className="block text-wumi-primary hover:text-wumi-primary/80 text-sm">
                    How long does implementation take?
                  </a>
                  <a href="#" className="block text-wumi-primary hover:text-wumi-primary/80 text-sm">
                    Is my data secure and HIPAA compliant?
                  </a>
                </div>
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