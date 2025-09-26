import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, CheckCircle, Clock, DollarSign, Stethoscope, Brain, FileText, BarChart, Users, Star, Quote } from 'lucide-react';
import '../styles/spline-overrides.css';

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <Hero variant="trust" />

      {/* Value Pillars Section */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 to-neutral-100/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-h2 font-bold text-neutral-900 mb-6">
              Why Wumi Health?
            </h2>
            <p className="text-lead text-neutral-700 max-w-3xl mx-auto">
              We built Wumi Health specifically for small and medium practices who need enterprise-grade 
              tools without the enterprise complexity or cost.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Save Time */}
            <div className="group bg-white rounded-3xl shadow-wumi p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 hover:bg-gradient-to-br hover:from-white hover:to-wumi-primary/5 border border-neutral-100/50">
              <div className="w-20 h-20 bg-gradient-to-br from-wumi-primary to-wumi-primary/70 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-wumi-primary/25 group-hover:scale-110 transition-transform duration-300">
                <Clock className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-h3 font-bold text-neutral-900 mb-4 group-hover:text-wumi-primary transition-colors">Save Clinicians' Time</h3>
              <p className="text-neutral-700 mb-6 leading-relaxed">
                Our AI scribe and automated workflows save 2+ hours per day on administrative tasks, 
                letting you focus on patient care instead of paperwork.
              </p>
              <div className="inline-flex items-center justify-center bg-wumi-primary/10 text-wumi-primary font-semibold text-sm px-4 py-2 rounded-full">
                Average time saved: 2.3 hours/day
              </div>
            </div>

            {/* Reduce Leakage */}
            <div className="group bg-white rounded-3xl shadow-wumi p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 hover:bg-gradient-to-br hover:from-white hover:to-wumi-secondary/5 border border-neutral-100/50">
              <div className="w-20 h-20 bg-gradient-to-br from-wumi-secondary to-wumi-secondary/70 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-wumi-secondary/25 group-hover:scale-110 transition-transform duration-300">
                <DollarSign className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-h3 font-bold text-neutral-900 mb-4 group-hover:text-wumi-secondary transition-colors">Reduce Billing Leakage</h3>
              <p className="text-neutral-700 mb-6 leading-relaxed">
                AI-powered claims scrubbing catches billing errors before submission, recovering 
                an average of $42K per practice annually.
              </p>
              <div className="inline-flex items-center justify-center bg-wumi-secondary/10 text-wumi-secondary font-semibold text-sm px-4 py-2 rounded-full">
                95% reduction in billing errors
              </div>
            </div>

            {/* Built for SMB */}
            <div className="group bg-white rounded-3xl shadow-wumi p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 hover:bg-gradient-to-br hover:from-white hover:to-wumi-accent/5 border border-neutral-100/50">
              <div className="w-20 h-20 bg-gradient-to-br from-wumi-accent to-wumi-accent/70 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-wumi-accent/25 group-hover:scale-110 transition-transform duration-300">
                <Stethoscope className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-h3 font-bold text-neutral-900 mb-4 group-hover:text-wumi-accent transition-colors">Built for SMB Clinics</h3>
              <p className="text-neutral-700 mb-6 leading-relaxed">
                Simple setup, transparent pricing, and dedicated support designed specifically 
                for practices with 1-20 providers.
              </p>
              <div className="inline-flex items-center justify-center bg-wumi-accent/10 text-wumi-accent font-semibold text-sm px-4 py-2 rounded-full">
                5-minute setup, no IT required
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-h2 font-bold text-neutral-900 mb-6">
              How It Works
            </h2>
            <p className="text-lead text-neutral-700">
              Get started in minutes, not months
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connection Lines */}
            <div className="hidden md:block absolute top-10 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-wumi-primary/20 via-wumi-secondary/40 to-wumi-accent/20"></div>
            
            <div className="text-center relative group">
              <div className="w-24 h-24 bg-gradient-to-br from-wumi-primary to-wumi-primary/70 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-wumi-primary/25 group-hover:scale-110 transition-all duration-300 relative z-10">
                <span className="text-3xl font-bold text-white">1</span>
              </div>
              <h3 className="text-h3 font-semibold text-neutral-900 mb-4 group-hover:text-wumi-primary transition-colors">Quick Setup</h3>
              <p className="text-neutral-700 leading-relaxed">
                Connect your existing systems with our simple onboarding wizard. 
                No complex integrations or IT support needed.
              </p>
            </div>
            
            <div className="text-center relative group">
              <div className="w-24 h-24 bg-gradient-to-br from-wumi-secondary to-wumi-secondary/70 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-wumi-secondary/25 group-hover:scale-110 transition-all duration-300 relative z-10">
                <span className="text-3xl font-bold text-white">2</span>
              </div>
              <h3 className="text-h3 font-semibold text-neutral-900 mb-4 group-hover:text-wumi-secondary transition-colors">AI Learns Your Practice</h3>
              <p className="text-neutral-700 leading-relaxed">
                Our AI studies your workflow patterns and billing history to provide 
                personalized recommendations and automations.
              </p>
            </div>
            
            <div className="text-center relative group">
              <div className="w-24 h-24 bg-gradient-to-br from-wumi-accent to-wumi-accent/70 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-wumi-accent/25 group-hover:scale-110 transition-all duration-300 relative z-10">
                <span className="text-3xl font-bold text-white">3</span>
              </div>
              <h3 className="text-h3 font-semibold text-neutral-900 mb-4 group-hover:text-wumi-accent transition-colors">Start Saving Time & Money</h3>
              <p className="text-neutral-700 leading-relaxed">
                Immediately begin benefiting from automated documentation, 
                error-free billing, and streamlined workflows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 3D Section */}
      <section className="py-0 bg-gradient-to-br from-wumi-primary/5 to-wumi-secondary/5 relative overflow-hidden">
        <div className="text-center py-16 px-4 sm:px-6 lg:px-8">
          <h2 className="text-h2 font-bold text-neutral-900 mb-4">
            Experience the Future of Healthcare
          </h2>
          <p className="text-lead text-neutral-700 mb-8">
            Interact with our 3D visualization to see how AI transforms clinical workflows
          </p>
        </div>
        
        <div className="brain-wrapper">
          <div className="w-full h-screen relative brain-container">
            {/* Desktop iframe with full animations */}
            <iframe 
              src='https://my.spline.design/aheadpill-xQjiHPmn027EVKhwM56Ghm3Z/' 
              frameBorder='0' 
              width='100%' 
              height='100%'
              className="absolute inset-0 hidden md:block desktop-brain-iframe"
              style={{ pointerEvents: 'auto' }}
            />
            {/* Mobile iframe - attempting URL parameters to reduce motion */}
            <iframe 
              src='https://my.spline.design/aheadpill-xQjiHPmn027EVKhwM56Ghm3Z/?autoplay=false' 
              frameBorder='0' 
              width='100%' 
              height='100%'
              className="absolute inset-0 block md:hidden mobile-brain-iframe"
              style={{ pointerEvents: 'auto' }}
            />
            {/* Hide Spline watermark */}
            <div className="absolute bottom-4 right-0 w-40 h-10 bg-[#f4f8f8] z-10"></div>
          </div>
        </div>
      </section>

      {/* Product Carousel */}
      <section className="py-20 bg-gradient-to-br from-neutral-100 to-neutral-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-h2 font-bold text-neutral-900 mb-6">
              See Wumi Health in Action
            </h2>
            <p className="text-lead text-neutral-700">
              Real screenshots from practices using Wumi Health daily
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-neutral-100/50">
              <div className="h-72 bg-gradient-hero relative overflow-hidden">
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 text-white text-xs font-medium">
                    Live AI Documentation
                  </div>
                </div>
              </div>
              <div className="p-8">
                <h3 className="font-bold text-neutral-900 mb-3 text-xl group-hover:text-wumi-primary transition-colors text-center">AI Scribe Dashboard</h3>
                <p className="text-neutral-700 leading-relaxed text-center">
                  Real-time documentation as you speak with patients
                </p>
              </div>
            </div>
            
            <div className="group bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-neutral-100/50">
              <div className="h-72 bg-gradient-flow relative overflow-hidden">
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 text-white text-xs font-medium">
                    Error Detection Active
                  </div>
                </div>
              </div>
              <div className="p-8">
                <h3 className="font-bold text-neutral-900 mb-3 text-xl group-hover:text-wumi-secondary transition-colors text-center">Claims Scrubber</h3>
                <p className="text-neutral-700 leading-relaxed text-center">
                  AI-powered error detection before claim submission
                </p>
              </div>
            </div>
            
            <div className="group bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-neutral-100/50">
              <div className="h-72 bg-gradient-to-br from-wumi-accent/30 to-wumi-accent/10 relative overflow-hidden">
                <div className="absolute inset-0 bg-wumi-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 text-wumi-accent text-xs font-medium">
                    Revenue Insights
                  </div>
                </div>
              </div>
              <div className="p-8">
                <h3 className="font-bold text-neutral-900 mb-3 text-xl group-hover:text-wumi-accent transition-colors text-center">Revenue Analytics</h3>
                <p className="text-neutral-700 leading-relaxed text-center">
                  Track performance and identify revenue opportunities
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Logos/Stats */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-neutral-500 font-medium mb-8">
              Trusted by hundreds of practices nationwide
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-60">
              {[1,2,3,4,5,6,7,8].map((i) => (
                <div key={i} className="w-24 h-12 bg-neutral-300 rounded"></div>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-wumi-primary mb-2">500+</div>
              <div className="text-neutral-700">Active Practices</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-wumi-secondary mb-2">$2.1M</div>
              <div className="text-neutral-700">Revenue Recovered</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-wumi-accent mb-2">95%</div>
              <div className="text-neutral-700">Claims Accuracy</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-neutral-900 mb-2">2.3hrs</div>
              <div className="text-neutral-700">Daily Time Saved</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-h2 font-bold text-neutral-900 mb-4">
              Everything Your Practice Needs
            </h2>
            <p className="text-lead text-neutral-700">
              Six integrated modules that work together seamlessly
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Stethoscope, title: 'Clinical OS', desc: 'Patient records, scheduling, and care coordination in one place' },
              { icon: DollarSign, title: 'Financial OS', desc: 'Billing, payments, and revenue cycle management' },
              { icon: Users, title: 'Commercial OS', desc: 'Patient engagement and practice growth tools' },
              { icon: Brain, title: 'AI Scribe', desc: 'Automated clinical documentation from natural conversation' },
              { icon: FileText, title: 'Claims Scrubber', desc: 'AI-powered error detection and correction before submission' },
              { icon: BarChart, title: 'Revenue Dashboard', desc: 'Real-time analytics and performance insights' }
            ].map((feature, index) => (
              <Card key={index} className="hover:shadow-wumi transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-wumi-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-wumi-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{feature.desc}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-h2 font-bold text-neutral-900 mb-6">
              What Doctors Are Saying
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group bg-white rounded-3xl shadow-xl p-10 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-neutral-100/50 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-wumi-primary to-wumi-secondary"></div>
              <div className="flex items-center mb-8">
                {[1,2,3,4,5].map((star) => (
                  <Star key={star} className="h-6 w-6 text-wumi-accent fill-current mr-1" />
                ))}
              </div>
              <blockquote className="text-neutral-700 mb-8 text-lg leading-relaxed font-medium">
                "Wumi Health saved our practice. We were drowning in billing errors and admin work. 
                Now our claims success rate is 98% and I'm spending 3 more hours per day with patients."
              </blockquote>
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-hero rounded-full shadow-lg shadow-wumi-primary/25"></div>
                <div>
                  <div className="font-bold text-neutral-900 text-lg">Dr. Sarah Martinez</div>
                  <div className="text-neutral-600">Family Medicine, Phoenix</div>
                </div>
              </div>
            </div>
            
            <div className="group bg-white rounded-3xl shadow-xl p-10 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-neutral-100/50 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-wumi-secondary to-wumi-accent"></div>
              <div className="flex items-center mb-8">
                {[1,2,3,4,5].map((star) => (
                  <Star key={star} className="h-6 w-6 text-wumi-accent fill-current mr-1" />
                ))}
              </div>
              <blockquote className="text-neutral-700 mb-8 text-lg leading-relaxed font-medium">
                "The AI scribe is incredible. It listens to my patient conversations and creates 
                perfect documentation. I finish my notes as soon as the patient leaves."
              </blockquote>
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-flow rounded-full shadow-lg shadow-wumi-secondary/25"></div>
                <div>
                  <div className="font-bold text-neutral-900 text-lg">Dr. Michael Chen</div>
                  <div className="text-neutral-600">Internal Medicine, Seattle</div>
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

export default Index;
