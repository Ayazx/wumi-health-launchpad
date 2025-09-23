import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, CheckCircle, Clock, DollarSign, Stethoscope, Brain, FileText, BarChart, Users, Star, Quote } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <Hero variant="trust" />

      {/* Value Pillars Section */}
      <section className="py-16 bg-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-h2 font-bold text-neutral-900 mb-4">
              Why Wumi Health?
            </h2>
            <p className="text-lead text-neutral-700 max-w-3xl mx-auto">
              We built Wumi Health specifically for small and medium practices who need enterprise-grade 
              tools without the enterprise complexity or cost.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Save Time */}
            <div className="bg-white rounded-2xl shadow-wumi p-8 text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-wumi-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Clock className="h-8 w-8 text-wumi-primary" />
              </div>
              <h3 className="text-h3 font-bold text-neutral-900 mb-4">Save Clinicians' Time</h3>
              <p className="text-neutral-700 mb-6">
                Our AI scribe and automated workflows save 2+ hours per day on administrative tasks, 
                letting you focus on patient care instead of paperwork.
              </p>
              <div className="text-wumi-primary font-semibold text-sm">
                Average time saved: 2.3 hours/day
              </div>
            </div>

            {/* Reduce Leakage */}
            <div className="bg-white rounded-2xl shadow-wumi p-8 text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-wumi-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <DollarSign className="h-8 w-8 text-wumi-secondary" />
              </div>
              <h3 className="text-h3 font-bold text-neutral-900 mb-4">Reduce Billing Leakage</h3>
              <p className="text-neutral-700 mb-6">
                AI-powered claims scrubbing catches billing errors before submission, recovering 
                an average of $42K per practice annually.
              </p>
              <div className="text-wumi-secondary font-semibold text-sm">
                95% reduction in billing errors
              </div>
            </div>

            {/* Built for SMB */}
            <div className="bg-white rounded-2xl shadow-wumi p-8 text-center hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-wumi-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Stethoscope className="h-8 w-8 text-wumi-accent" />
              </div>
              <h3 className="text-h3 font-bold text-neutral-900 mb-4">Built for SMB Clinics</h3>
              <p className="text-neutral-700 mb-6">
                Simple setup, transparent pricing, and dedicated support designed specifically 
                for practices with 1-20 providers.
              </p>
              <div className="text-wumi-accent font-semibold text-sm">
                5-minute setup, no IT required
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-h2 font-bold text-neutral-900 mb-4">
              How It Works
            </h2>
            <p className="text-lead text-neutral-700">
              Get started in minutes, not months
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-h3 font-semibold text-neutral-900 mb-3">Quick Setup</h3>
              <p className="text-neutral-700">
                Connect your existing systems with our simple onboarding wizard. 
                No complex integrations or IT support needed.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-h3 font-semibold text-neutral-900 mb-3">AI Learns Your Practice</h3>
              <p className="text-neutral-700">
                Our AI studies your workflow patterns and billing history to provide 
                personalized recommendations and automations.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-h3 font-semibold text-neutral-900 mb-3">Start Saving Time & Money</h3>
              <p className="text-neutral-700">
                Immediately begin benefiting from automated documentation, 
                error-free billing, and streamlined workflows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 3D Section */}
      <section className="py-16 bg-gradient-to-br from-wumi-primary/5 to-wumi-secondary/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-h2 font-bold text-neutral-900 mb-4">
              Experience the Future of Healthcare
            </h2>
            <p className="text-lead text-neutral-700">
              Interact with our 3D visualization to see how AI transforms clinical workflows
            </p>
          </div>
          
          <div className="relative w-full aspect-video rounded-3xl overflow-hidden bg-white/20 backdrop-blur-sm border border-white/30 min-h-[500px]">
            <iframe 
              src='https://my.spline.design/aheadpill-xQjiHPmn027EVKhwM56Ghm3Z/' 
              frameBorder='0' 
              width='100%' 
              height='100%'
              className="rounded-3xl"
            />
          </div>
        </div>
      </section>

      {/* Product Carousel */}
      <section className="py-16 bg-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-h2 font-bold text-neutral-900 mb-4">
              See Wumi Health in Action
            </h2>
            <p className="text-lead text-neutral-700">
              Real screenshots from practices using Wumi Health daily
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-wumi overflow-hidden">
              <div className="h-64 bg-gradient-hero"></div>
              <div className="p-6">
                <h3 className="font-semibold text-neutral-900 mb-2">AI Scribe Dashboard</h3>
                <p className="text-sm text-neutral-700">
                  Real-time documentation as you speak with patients
                </p>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-wumi overflow-hidden">
              <div className="h-64 bg-gradient-flow"></div>
              <div className="p-6">
                <h3 className="font-semibold text-neutral-900 mb-2">Claims Scrubber</h3>
                <p className="text-sm text-neutral-700">
                  AI-powered error detection before claim submission
                </p>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-wumi overflow-hidden">
              <div className="h-64 bg-wumi-accent/20"></div>
              <div className="p-6">
                <h3 className="font-semibold text-neutral-900 mb-2">Revenue Analytics</h3>
                <p className="text-sm text-neutral-700">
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
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-h2 font-bold text-neutral-900 mb-4">
              What Doctors Are Saying
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-wumi p-8">
              <div className="flex items-center mb-6">
                {[1,2,3,4,5].map((star) => (
                  <Star key={star} className="h-5 w-5 text-wumi-accent fill-current" />
                ))}
              </div>
              <blockquote className="text-neutral-700 mb-6">
                "Wumi Health saved our practice. We were drowning in billing errors and admin work. 
                Now our claims success rate is 98% and I'm spending 3 more hours per day with patients."
              </blockquote>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-hero rounded-full"></div>
                <div>
                  <div className="font-semibold text-neutral-900">Dr. Sarah Martinez</div>
                  <div className="text-sm text-neutral-600">Family Medicine, Phoenix</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-wumi p-8">
              <div className="flex items-center mb-6">
                {[1,2,3,4,5].map((star) => (
                  <Star key={star} className="h-5 w-5 text-wumi-accent fill-current" />
                ))}
              </div>
              <blockquote className="text-neutral-700 mb-6">
                "The AI scribe is incredible. It listens to my patient conversations and creates 
                perfect documentation. I finish my notes as soon as the patient leaves."
              </blockquote>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-flow rounded-full"></div>
                <div>
                  <div className="font-semibold text-neutral-900">Dr. Michael Chen</div>
                  <div className="text-sm text-neutral-600">Internal Medicine, Seattle</div>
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
