import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';
import wumiLogoMark from '@/assets/wumi-logo-mark.png';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Spline from '@splinetool/react-spline';
import '../styles/spline-overrides.css';

interface HeroProps {
  variant?: 'trust' | 'urgency' | 'clinician';
}

const Hero = ({ variant = 'trust' }: HeroProps) => {
  const [dashboardData, setDashboardData] = useState({
    revenue: 0,
    patients: 0,
    claimsSuccess: 0,
    billingQueue: 0,
    claimsReview: 0
  });

  const [animatedData, setAnimatedData] = useState({
    revenue: 0,
    patients: 0,
    claimsSuccess: 0,
    billingQueue: 0,
    claimsReview: 0
  });

  const [splineApp, setSplineApp] = useState(null);
  const [isHovering, setIsHovering] = useState(false);
  const [brainObject, setBrainObject] = useState(null);
  const [idleRotation, setIdleRotation] = useState(0);
  const [animationFrame, setAnimationFrame] = useState(null);

  useEffect(() => {
    // Set target values
    const targets = {
      revenue: Math.floor(Math.random() * 30 + 15), // $15K - $45K
      patients: Math.floor(Math.random() * 40 + 30), // 30-70 patients
      claimsSuccess: Math.floor(Math.random() * 5 + 95), // 95-99%
      billingQueue: Math.floor(Math.random() * 8 + 1), // 1-8 ready
      claimsReview: Math.floor(Math.random() * 5 + 1) // 1-5 flagged
    };
    
    setDashboardData(targets);

    // Animate numbers from 0 to targets
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepDuration = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const easeOutQuart = 1 - Math.pow(1 - progress, 4); // Smooth easing

      setAnimatedData({
        revenue: Math.floor(targets.revenue * easeOutQuart),
        patients: Math.floor(targets.patients * easeOutQuart),
        claimsSuccess: Math.floor(targets.claimsSuccess * easeOutQuart),
        billingQueue: Math.floor(targets.billingQueue * easeOutQuart),
        claimsReview: Math.floor(targets.claimsReview * easeOutQuart)
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setAnimatedData(targets); // Ensure exact final values
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, []);

  const heroContent = {
    trust: {
      headline: "The practice management platform trusted by hundreds of clinics",
      subheadline: "Stop losing revenue to billing errors and administrative overhead. Wumi Health streamlines your entire practice workflow so you can focus on patient care.",
      primaryCta: "Join the Waitlist",
      primaryCtaLink: "/join-waitlist",
      secondaryCta: "See Product Demo",
      secondaryCtaLink: "/see-demo"
    },
    urgency: {
      headline: "Stop losing $50K+ annually to billing leakage and inefficiencies", 
      subheadline: "Small clinics lose an average of 3-5% of potential revenue to preventable billing errors. Wumi Health's AI-powered platform identifies and fixes these issues before they cost you money.",
      primaryCta: "Join the Waitlist", 
      primaryCtaLink: "/join-waitlist",
      secondaryCta: "Calculate Your Losses",
      secondaryCtaLink: "#"
    },
    clinician: {
      headline: "Spend 2+ hours less per day on administrative tasks",
      subheadline: "I built Wumi Health because I was spending more time on paperwork than with patients. Our AI scribe and automated workflows give you your time back.",
      primaryCta: "Join the Waitlist",
      primaryCtaLink: "/join-waitlist",
      secondaryCta: "Meet the Founder",
      secondaryCtaLink: "#"
    }
  };

  const content = heroContent[variant];

  const handleSplineLoad = (spline) => {
    setSplineApp(spline);
    
    // Find brain object and set up animations
    try {
      const brainObj = spline.findObjectByName('Brain') || 
                      spline.findObjectByName('brain') || 
                      spline.findObjectByName('Sphere') ||
                      spline.scene.children.find(child => child.name.toLowerCase().includes('brain')) ||
                      spline.scene.children[0]; // Fallback to first object
      
      if (brainObj) {
        // Scale up the brain by ~15%
        brainObj.scale.set(1.15, 1.15, 1.15);
        
        setBrainObject(brainObj);
        startIdleAnimation(brainObj);
        console.log('Brain object found and scaled:', brainObj);
      } else {
        console.log('No brain object found, available objects:', spline.scene.children);
      }
    } catch (error) {
      console.log('Brain object setup error:', error);
    }
  };

  const startIdleAnimation = (brainObj) => {
    if (!brainObj) return;
    
    // Clear any existing animation
    if (animationFrame) {
      cancelAnimationFrame(animationFrame);
    }
    
    // Reset vertical rotation to 0
    brainObj.rotation.x = 0;
    brainObj.rotation.z = 0;
    
    // Start continuous horizontal rotation
    const animate = () => {
      if (!isHovering && brainObj) {
        setIdleRotation(prev => prev + 0.008);
        brainObj.rotation.y = idleRotation;
        const frameId = requestAnimationFrame(animate);
        setAnimationFrame(frameId);
      }
    };
    animate();
  };

  const handleMouseMove = (event) => {
    if (!isHovering || !brainObject) return;
    
    // Stop idle animation when hovering
    if (animationFrame) {
      cancelAnimationFrame(animationFrame);
      setAnimationFrame(null);
    }
    
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Calculate normalized mouse position (-1 to 1)
    const mouseX = (event.clientX - centerX) / (rect.width / 2);
    const mouseY = (event.clientY - centerY) / (rect.height / 2);
    
    // Map cursor position to rotation (with natural limits)
    const targetRotationY = mouseX * Math.PI * 0.3; // Horizontal follow
    const targetRotationX = -mouseY * Math.PI * 0.2; // Vertical tilt (inverted for natural feel)
    
    // Smooth interpolation to target rotation (chasing effect)
    brainObject.rotation.y += (targetRotationY - brainObject.rotation.y) * 0.12;
    brainObject.rotation.x += (targetRotationX - brainObject.rotation.x) * 0.12;
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
    // Stop idle animation immediately when entering hover
    if (animationFrame) {
      cancelAnimationFrame(animationFrame);
      setAnimationFrame(null);
    }
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    
    // Smooth reset to idle animation
    if (brainObject) {
      const resetAnimation = () => {
        // Gradually return vertical rotation to 0
        const targetX = 0;
        const currentX = brainObject.rotation.x;
        
        // Smooth interpolation back to horizontal plane
        if (Math.abs(currentX - targetX) > 0.01) {
          brainObject.rotation.x += (targetX - currentX) * 0.1;
          requestAnimationFrame(resetAnimation);
        } else {
          // Once vertical is reset, resume horizontal idle spinning
          brainObject.rotation.x = 0;
          setIdleRotation(brainObject.rotation.y); // Continue from current Y position
          startIdleAnimation(brainObject);
        }
      };
      resetAnimation();
    }
  };


  return (
    <section className="pt-20 pb-16 bg-white relative overflow-hidden">
      {/* Interactive Spline Brain Background */}
      <div 
        className="absolute inset-0 z-0 opacity-90"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <Spline
          scene="https://prod.spline.design/vzYukMCOf3bmei9x/scene.splinecode"
          onLoad={handleSplineLoad}
          className="w-full h-full"
          style={{ pointerEvents: 'auto' }}
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pointer-events-none">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start lg:items-center">
          {/* Left Column - Content */}
          <div className="order-2 lg:order-1 lg:pt-8">
            
            <h1 className="text-h1 font-bold text-neutral-900 mb-8 leading-tight">
              {content.headline.split(' ').map((word, index) => {
                // Highlight key words
                const keyWords = ['trusted', '$50K+', '2+', 'hours'];
                const isKeyWord = keyWords.some(key => word.includes(key));
                return (
                  <span 
                    key={index} 
                    className={isKeyWord ? 'text-wumi-primary' : ''}
                  >
                    {word}{' '}
                  </span>
                );
              })}
            </h1>
            
            <p className="text-lead text-neutral-700 mb-8 max-w-lg">
              {content.subheadline}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button variant="hero" size="xl" className="group pointer-events-auto" asChild>
                <Link to={content.primaryCtaLink || "/join-waitlist"}>
                  {content.primaryCta}
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button variant="ghost" size="xl" className="group pointer-events-auto text-neutral-900 hover:bg-wumi-primary hover:text-white transition-all" asChild>
                <Link to={content.secondaryCtaLink || "/see-demo"}>
                  <Play className="mr-2 h-5 w-5" />
                  {content.secondaryCta}
                </Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-8 text-sm text-neutral-500">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-wumi-primary rounded-full"></div>
                <span>HIPAA Compliant</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-wumi-primary rounded-full"></div>
                <span>SOC 2 Certified</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-wumi-primary rounded-full"></div>
                <span>24/7 Support</span>
              </div>
            </div>
          </div>

          {/* Right Column - Product Mockup */}
          <div className="order-1 lg:order-2">
            <div className="relative">
              {/* Main Product Card */}
              <div className="bg-white/25 backdrop-blur-lg rounded-2xl shadow-wumi border border-white/40 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <img src={wumiLogoMark} alt="Wumi Health Logo" className="w-10 h-10" />
                      <div>
                        <h3 className="font-semibold text-neutral-900">Wumi Health</h3>
                        <p className="text-sm text-neutral-500">Practice Dashboard</p>
                      </div>
                    </div>
                    <div className="w-3 h-3 bg-wumi-primary rounded-full animate-pulse"></div>
                  </div>
                
                {/* Mock Dashboard Content */}
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-neutral-100 rounded-lg p-3">
                      <div className="text-lg font-bold text-wumi-primary">${animatedData.revenue}.{Math.floor(Math.random() * 9)}K</div>
                      <div className="text-xs text-neutral-500">Revenue Today</div>
                    </div>
                    <div className="bg-neutral-100 rounded-lg p-3">
                      <div className="text-lg font-bold text-red-600">{animatedData.patients}</div>
                      <div className="text-xs text-neutral-500">Patients Seen</div>
                    </div>
                    <div className="bg-neutral-100 rounded-lg p-3">
                      <div className="text-lg font-bold text-wumi-secondary">{animatedData.claimsSuccess}%</div>
                      <div className="text-xs text-neutral-500">Claims Success</div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-feature rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">AI Scribe Active</span>
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    </div>
                    <div className="text-xs text-neutral-600">
                      "Patient presents with acute bronchitis symptoms..."
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between py-2 border-b border-neutral-200">
                    <span className="text-sm">Billing Queue</span>
                    <span className="text-xs bg-wumi-primary/10 text-wumi-primary px-2 py-1 rounded">{animatedData.billingQueue} Ready</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-neutral-200">
                    <span className="text-sm">Claims Review</span>
                    <span className="text-xs bg-red-50 text-red-600 px-2 py-1 rounded">{animatedData.claimsReview} Flagged</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;