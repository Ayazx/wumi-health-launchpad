import { Header } from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-h1 font-bold text-neutral-900 mb-6">
            Built by clinicians,<br />
            <span className="text-wumi-primary">for clinicians</span>
          </h1>
          <p className="text-lead text-neutral-700 max-w-2xl mx-auto">
            I started Wumi Health because I was spending more time on administrative tasks 
            than caring for patients. Every clinic deserves technology that works for them, 
            not against them.
          </p>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-16 bg-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-h2 font-bold text-neutral-900 mb-6">
                Why I built Wumi Health
              </h2>
              <div className="space-y-4 text-neutral-700">
                <p>
                  As a practicing physician, I watched colleagues burn out not from patient care, 
                  but from drowning in paperwork and administrative overhead. Small practices 
                  were closing because they couldn't afford enterprise software, yet couldn't 
                  survive without proper tools.
                </p>
                <p>
                  I spent my evenings building what became Wumi Health—a practice management 
                  platform designed specifically for small and medium clinics. No bloated 
                  features you'll never use. No complex implementations that take months. 
                  Just simple, powerful tools that let you focus on medicine.
                </p>
                <p>
                  Today, hundreds of clinics use Wumi Health to save time on admin work, 
                  reduce billing errors, and improve patient care. This is just the beginning.
                </p>
              </div>
              <div className="mt-8">
                <Button variant="primary" size="lg">
                  Join Our Mission <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-wumi p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-hero rounded-full"></div>
                  <div>
                    <h3 className="font-semibold text-neutral-900">Dr. Alex Chen</h3>
                    <p className="text-neutral-600">Founder & CEO</p>
                  </div>
                </div>
                <blockquote className="text-neutral-700 italic">
                  "Every hour saved on admin work is an hour that can be spent with patients. 
                  That's why Wumi Health exists."
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-h2 font-bold text-neutral-900 mb-6">Our Mission</h2>
            <p className="text-lead text-neutral-700 max-w-3xl mx-auto">
              To give small and medium healthcare practices the same powerful tools 
              that large health systems use, without the complexity or cost.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group text-center bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-neutral-100/50">
              <div className="w-20 h-20 bg-gradient-to-br from-wumi-primary to-wumi-primary/70 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-wumi-primary/25 group-hover:scale-110 transition-transform duration-300">
                <div className="w-10 h-10 bg-white rounded-2xl shadow-inner"></div>
              </div>
              <h3 className="text-h3 font-semibold text-neutral-900 mb-4 group-hover:text-wumi-primary transition-colors">Simplicity First</h3>
              <p className="text-neutral-700 leading-relaxed">
                Technology should be intuitive, not overwhelming. We build tools that 
                make complex workflows simple.
              </p>
            </div>
            
            <div className="group text-center bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-neutral-100/50">
              <div className="w-20 h-20 bg-gradient-to-br from-wumi-secondary to-wumi-secondary/70 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-wumi-secondary/25 group-hover:scale-110 transition-transform duration-300">
                <div className="w-10 h-10 bg-white rounded-2xl shadow-inner"></div>
              </div>
              <h3 className="text-h3 font-semibold text-neutral-900 mb-4 group-hover:text-wumi-secondary transition-colors">Patient-Centered</h3>
              <p className="text-neutral-700 leading-relaxed">
                Every feature we build serves one purpose: helping clinicians provide 
                better patient care.
              </p>
            </div>
            
            <div className="group text-center bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-neutral-100/50">
              <div className="w-20 h-20 bg-gradient-to-br from-wumi-accent to-wumi-accent/70 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-wumi-accent/25 group-hover:scale-110 transition-transform duration-300">
                <div className="w-10 h-10 bg-white rounded-2xl shadow-inner"></div>
              </div>
              <h3 className="text-h3 font-semibold text-neutral-900 mb-4 group-hover:text-wumi-accent transition-colors">Accessible</h3>
              <p className="text-neutral-700 leading-relaxed">
                Powerful practice management shouldn't be limited to large health systems. 
                We make it affordable for everyone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-h2 font-bold text-neutral-900 mb-4">Meet the Team</h2>
            <p className="text-lead text-neutral-700">
              A diverse group of clinicians, engineers, and healthcare experts 
              working to transform practice management.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Dr. Alex Chen', role: 'Founder & CEO', bg: 'bg-wumi-primary' },
              { name: 'Sarah Martinez', role: 'Head of Product', bg: 'bg-wumi-secondary' },
              { name: 'Mike Johnson', role: 'Lead Engineer', bg: 'bg-wumi-accent' },
              { name: 'Dr. Lisa Wong', role: 'Clinical Advisor', bg: 'bg-neutral-700' },
              { name: 'James Smith', role: 'Head of Design', bg: 'bg-wumi-primary' },
              { name: 'Emma Davis', role: 'Customer Success', bg: 'bg-wumi-secondary' },
            ].map((member, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-wumi p-6 text-center">
                <div className={`w-20 h-20 ${member.bg} rounded-full mx-auto mb-4`}></div>
                <h3 className="font-semibold text-neutral-900 mb-1">{member.name}</h3>
                <p className="text-neutral-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;