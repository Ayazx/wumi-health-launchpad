import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';
import wumiLogoMark from '@/assets/wumi-logo-mark.png';
import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Spline from '@splinetool/react-spline';

interface HeroProps {
  variant?: 'trust' | 'urgency' | 'clinician';
}

const Hero = ({ variant = 'trust' }: HeroProps) => {
  const brainRef = useRef<any>(null);
  const splineAppRef = useRef<any>(null);
  const splineContainerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number>();
  const containerRef = useRef<HTMLDivElement>(null);
  const isHoveringRef = useRef(false);
  const mousePosRef = useRef({ x: 0, y: 0 });
  const baseBrainPosition = useRef({ x: 0, y: 0, z: 0 });
  
  // Mouse interaction state
  const [isHovering, setIsHovering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });
  
  // Distance-based animation state
  const [baseRevenue, setBaseRevenue] = useState(0);
  const [currentRevenue, setCurrentRevenue] = useState(0);
  const [basePatients, setBasePatients] = useState(0);
  const [currentPatients, setCurrentPatients] = useState(0);
  const [baseClaimsSuccess, setBaseClaimsSuccess] = useState(0);
  const [currentClaimsSuccess, setCurrentClaimsSuccess] = useState(0);
  const [isHoveringJoinButton, setIsHoveringJoinButton] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [hasMouseMoved, setHasMouseMoved] = useState(false);
  const revenueAnimationRef = useRef<number>();
  const patientsAnimationRef = useRef<number>();
  const claimsAnimationRef = useRef<number>();
  const joinButtonRef = useRef<HTMLElement | null>(null);

  const [dashboardData, setDashboardData] = useState({
    patients: 0,
    claimsSuccess: 0,
    billingQueue: 0,
    claimsReview: 0
  });

  const [animatedData, setAnimatedData] = useState({
    patients: 0,
    claimsSuccess: 0,
    billingQueue: 0,
    claimsReview: 0
  });

  useEffect(() => {
    // Set baseRevenue once on load (random between $10K - $155K)
    const randomBase = Math.random() * (155 - 10) + 10;
    setBaseRevenue(randomBase);
    setCurrentRevenue(randomBase);

    // Set basePatients once on load (random between 30 - 70)
    const randomPatients = Math.floor(Math.random() * (70 - 30) + 30);
    setBasePatients(randomPatients);
    setCurrentPatients(randomPatients);

    // Set baseClaimsSuccess once on load (random between 95 - 99%)
    const randomClaims = Math.floor(Math.random() * (99 - 95 + 1) + 95);
    setBaseClaimsSuccess(randomClaims);
    setCurrentClaimsSuccess(randomClaims);

    // Set target values for other metrics
    const targets = {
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

  // Calculate distance from cursor to Join Waitlist button
  const calculateDistanceToJoinButton = (mouseX: number, mouseY: number) => {
    if (!joinButtonRef.current) return 300; // Max distance if button not found
    
    const rect = joinButtonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distance = Math.sqrt(
      Math.pow(mouseX - centerX, 2) + Math.pow(mouseY - centerY, 2)
    );
    
    return distance;
  };

  // Global mouse move handler for distance tracking
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      if (!hasMouseMoved) {
        setHasMouseMoved(true);
      }
    };

    window.addEventListener('mousemove', handleGlobalMouseMove);
    return () => window.removeEventListener('mousemove', handleGlobalMouseMove);
  }, [hasMouseMoved]);

  // Distance-based animation effect
  useEffect(() => {
    if (revenueAnimationRef.current) {
      cancelAnimationFrame(revenueAnimationRef.current);
    }
    if (patientsAnimationRef.current) {
      cancelAnimationFrame(patientsAnimationRef.current);
    }
    if (claimsAnimationRef.current) {
      cancelAnimationFrame(claimsAnimationRef.current);
    }

    // Don't calculate distance factor until first mouse move
    if (!hasMouseMoved) {
      return;
    }

    const calculateDistanceFactor = () => {
      const distance = calculateDistanceToJoinButton(cursorPos.x, cursorPos.y);
      const maxDistance = Math.sqrt(window.innerWidth**2 + window.innerHeight**2);
      const linear = Math.max(0, 1 - (distance / maxDistance));
      return Math.pow(linear, 2.5); // Exponential easing curve
    };

    const factor = calculateDistanceFactor();

    const calculateTargetRevenue = () => {
      if (isHoveringJoinButton) {
        return baseRevenue * 2.0; // Lock at max when hovering button
      }
      const multiplier = 0.6 + (2.0 - 0.6) * factor;
      return baseRevenue * multiplier;
    };

    const calculateTargetPatients = () => {
      if (isHoveringJoinButton) {
        return basePatients * 2.0; // Lock at max when hovering button
      }
      const multiplier = 0.7 + (1.3 * factor);
      return basePatients * multiplier;
    };

    const calculateTargetClaimsSuccess = () => {
      if (isHoveringJoinButton) {
        return 100; // Lock at exactly 100% when hovering button
      }
      // Interpolate between 85% floor and 100% ceiling
      return 85 + (baseClaimsSuccess + (100 - baseClaimsSuccess) * factor - 85) * factor;
    };

    const targetRevenue = calculateTargetRevenue();
    const targetPatients = calculateTargetPatients();
    const targetClaimsSuccess = calculateTargetClaimsSuccess();
    
    const animateRevenue = () => {
      setCurrentRevenue(prev => {
        const diff = targetRevenue - prev;
        const step = diff * 0.08; // Smooth lerp factor
        
        // Stop animation when close enough
        if (Math.abs(diff) < 0.01) {
          return targetRevenue;
        }
        
        const newValue = prev + step;
        revenueAnimationRef.current = requestAnimationFrame(animateRevenue);
        return newValue;
      });
    };

    const animatePatients = () => {
      setCurrentPatients(prev => {
        const diff = targetPatients - prev;
        const step = diff * 0.08; // Smooth lerp factor
        
        // Stop animation when close enough
        if (Math.abs(diff) < 0.01) {
          return targetPatients;
        }
        
        const newValue = prev + step;
        patientsAnimationRef.current = requestAnimationFrame(animatePatients);
        return newValue;
      });
    };

    const animateClaimsSuccess = () => {
      setCurrentClaimsSuccess(prev => {
        const diff = targetClaimsSuccess - prev;
        const step = diff * 0.08; // Smooth lerp factor
        
        // Stop animation when close enough
        if (Math.abs(diff) < 0.01) {
          return targetClaimsSuccess;
        }
        
        const newValue = prev + step;
        claimsAnimationRef.current = requestAnimationFrame(animateClaimsSuccess);
        return newValue;
      });
    };

    if (baseRevenue > 0) { // Only start animation after baseRevenue is set
      animateRevenue();
    }

    if (basePatients > 0) { // Only start animation after basePatients is set
      animatePatients();
    }

    if (baseClaimsSuccess > 0) { // Only start animation after baseClaimsSuccess is set
      animateClaimsSuccess();
    }

    return () => {
      if (revenueAnimationRef.current) {
        cancelAnimationFrame(revenueAnimationRef.current);
      }
      if (patientsAnimationRef.current) {
        cancelAnimationFrame(patientsAnimationRef.current);
      }
      if (claimsAnimationRef.current) {
        cancelAnimationFrame(claimsAnimationRef.current);
      }
    };
  }, [baseRevenue, basePatients, baseClaimsSuccess, cursorPos, isHoveringJoinButton, hasMouseMoved]);

  // Enhanced rotation animation with interaction states
  const startRotation = () => {
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
    }
    
    const animate = () => {
      // Apply orbital motion using CSS transforms
      if (splineContainerRef.current) {
        const t = Date.now() * 0.001;
        
        // Calculate orbital position with increased range
        const orbitalX = Math.sin(t) * 60; // doubled from 30
        const orbitalY = Math.sin(t * 0.7) * 30; // doubled from 15
        const orbitalZ = Math.cos(t) * 20; // doubled from 10
        
        // Apply CSS transform
        splineContainerRef.current.style.transform = `translate3d(${orbitalX}px, ${orbitalY}px, ${orbitalZ}px)`;
      }

      if (brainRef.current) {
        if (isDragging) {
          // Keep existing drag logic without orbital position interference
        } else {
          // Idle spin
          brainRef.current.rotation.y += 0.0125;

          if (isHoveringRef.current) {
            const rect = containerRef.current?.getBoundingClientRect();
            if (rect) {
              const dx = mousePosRef.current.x - rect.width / 2;
              const dy = mousePosRef.current.y - rect.height / 2;
              const distance = Math.sqrt(dx * dx + dy * dy);
              const radius = 150;

              if (distance < radius) {
                // Apply subtle hover tilt
                brainRef.current.position.x = dx * 0.005;
                brainRef.current.position.y = -dy * 0.005;
                brainRef.current.position.z = 0;
              } else {
                // Reset to center
                brainRef.current.position.x = 0;
                brainRef.current.position.y = 0;
                brainRef.current.position.z = 0;
              }
            }
          } else {
            // Reset to center when not hovering
            brainRef.current.position.x = 0;
            brainRef.current.position.y = 0;
            brainRef.current.position.z = 0;
          }
        }
      }

      frameRef.current = requestAnimationFrame(animate);
    };
    animate();
  };

  
  const logObjectTree = (object: any, depth: number = 0) => {
    const prefix = " ".repeat(depth * 2);

    if (!object) {
      console.log(`${prefix}⚠️ undefined object`);
      return;
    }

    console.log(
      `${prefix}- name="${object.name || "(no name)"}", type=${object.type}, isMesh=${object.isMesh}`
    );

    if (object.children && object.children.length) {
      object.children.forEach((child: any) => logObjectTree(child, depth + 1));
    }
  };

  const handleSplineLoad = (spline: any) => {
    console.log('Loaded spline app:', spline);
    
    // Store spline app reference
    splineAppRef.current = spline;
    
    // Log scene tree
    console.log("🔎 Scene Tree:");
    if (spline && spline.scene) {
      logObjectTree(spline.scene, 0);
    } else {
      console.warn("⚠️ spline.scene is undefined");
    }

    // Attempt to find brain
    const brainObj =
      spline.findObjectByName("Brain") ||
      spline.findObjectByName("brain") ||
      spline.findObjectByName("Sphere") ||
      spline.findObjectByName("Model") ||
      spline.findObjectByName("Mesh");

    if (brainObj) {
      console.log("🎯 Found brain object:", brainObj);
      if (brainObj.children) {
        console.log("👶 Brain children:", brainObj.children);
        brainObj.children.forEach((child: any, i: number) => {
          console.log(
            `Child[${i}] name=${child.name} type=${child.type} isMesh=${child.isMesh}`
          );
        });
      }
      brainRef.current = brainObj;
      // Capture base position for floating animation
      baseBrainPosition.current = {
        x: brainObj.position.x,
        y: brainObj.position.y,
        z: brainObj.position.z
      };
      startRotation();
    } else {
      console.warn("⚠️ No brain object found with the common names");
    }
  };

  // Cleanup animation frame on unmount
  useEffect(() => {
    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  // Mouse event handlers
  const handleMouseEnter = () => {
    isHoveringRef.current = true;
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    isHoveringRef.current = false;
    setIsHovering(false);
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mousePosRef.current = { x, y };
      setMousePos({ x, y });

      if (isDragging && brainRef.current) {
        // Direct drag rotation
        const deltaX = e.clientX - lastMousePos.x;
        const deltaY = e.clientY - lastMousePos.y;
        brainRef.current.rotation.y += deltaX * 0.01;
        brainRef.current.rotation.x += deltaY * 0.01;
      }
      
      setLastMousePos({ x: e.clientX, y: e.clientY });
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setLastMousePos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Global mouse up event to handle drag end outside component
  useEffect(() => {
    const handleGlobalMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('mouseup', handleGlobalMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, []);

  // Comprehensive watermark removal strategy
  useEffect(() => {
    const hideSplineWatermark = () => {
      // Search for all divs that might be the watermark
      const allDivs = document.querySelectorAll('div');
      
      allDivs.forEach((div) => {
        const style = window.getComputedStyle(div);
        const innerHTML = div.innerHTML.toLowerCase();
        
        // Check for typical watermark characteristics
        if (
          // Position-based checks
          (style.position === 'absolute' || style.position === 'fixed') &&
          (style.bottom === '0px' || style.right === '0px') ||
          // Content-based checks
          innerHTML.includes('spline') ||
          innerHTML.includes('watermark') ||
          // Style-based checks
          style.pointerEvents === 'none' ||
          // Check for small divs in corners
          (parseInt(style.width) < 200 && parseInt(style.height) < 100 &&
           (style.bottom === '0px' || style.right === '0px'))
        ) {
          (div as HTMLElement).style.display = 'none';
          console.log('Hidden potential watermark:', div);
        }
      });
      
      // Also check for canvas siblings
      const canvases = document.querySelectorAll('canvas');
      canvases.forEach((canvas) => {
        const nextSibling = canvas.nextElementSibling;
        if (nextSibling && nextSibling.tagName === 'DIV') {
          (nextSibling as HTMLElement).style.display = 'none';
        }
      });
      
      // Check iframes too
      const iframes = document.querySelectorAll('iframe');
      iframes.forEach((iframe) => {
        try {
          const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
          if (iframeDoc) {
            const watermarks = iframeDoc.querySelectorAll('div');
            watermarks.forEach((div) => {
              if (div.innerHTML.toLowerCase().includes('spline')) {
                (div as HTMLElement).style.display = 'none';
              }
            });
          }
        } catch (e) {
          // Cross-origin iframe, can't access
        }
      });
    };

    // Run immediately and then periodically
    hideSplineWatermark();
    const interval = setInterval(hideSplineWatermark, 500);
    
    // Stop after 10 seconds
    setTimeout(() => clearInterval(interval), 10000);
    
    return () => clearInterval(interval);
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

  return (
    <section className="pt-20 pb-16 bg-white relative overflow-hidden">
      {/* Spline Background */}
      <div className="absolute inset-0 z-0">
        <div 
          ref={splineContainerRef} 
          className="spline-orbital-container w-full h-full"
          style={{ position: 'relative' }}
        >
          <Spline 
            scene="https://prod.spline.design/vzYukMCOf3bmei9x/scene.splinecode" 
            onLoad={handleSplineLoad}
          />
        </div>
      </div>
      <div 
        ref={containerRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pointer-events-none"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        style={{ pointerEvents: 'auto' }}
      >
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
                <Button 
                variant="hero" 
                size="xl" 
                className="group pointer-events-auto" 
                onMouseEnter={() => setIsHoveringJoinButton(true)}
                onMouseLeave={() => setIsHoveringJoinButton(false)}
                ref={(el) => joinButtonRef.current = el}
                asChild
              >
                <Link to={content.primaryCtaLink || "/join-waitlist"}>
                  {content.primaryCta}
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button 
                variant="hero-secondary" 
                size="xl" 
                className="group pointer-events-auto"
                asChild
              >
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
              <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border-0 p-6">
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
                      <div className={`text-lg font-bold transition-all duration-300 ${
                        currentRevenue >= baseRevenue
                          ? 'text-wumi-primary'
                          : currentRevenue >= baseRevenue * 0.8
                          ? 'text-amber-500'
                          : 'text-red-500'
                      } ${
                        isHoveringJoinButton 
                          ? 'transform scale-110 font-extrabold' 
                          : ''
                      }`}>
                        ${currentRevenue.toFixed(1)}K
                      </div>
                      <div className="text-xs text-neutral-500">Revenue Today</div>
                    </div>
                    <div className="bg-neutral-100 rounded-lg p-3">
                      <div className={`text-lg font-bold transition-all duration-300 ${
                        currentPatients >= basePatients 
                          ? 'text-wumi-primary'
                          : currentPatients >= basePatients * 0.85
                          ? 'text-amber-500'
                          : 'text-red-500'
                      }`}>
                        {Math.round(currentPatients)}
                      </div>
                      <div className="text-xs text-neutral-500">Patients Seen</div>
                    </div>
                    <div className="bg-neutral-100 rounded-lg p-3">
                      <div className={`text-lg font-bold transition-all duration-300 ${
                        currentClaimsSuccess >= 95 
                          ? 'text-wumi-primary'
                          : currentClaimsSuccess >= 90
                          ? 'text-amber-500'
                          : 'text-red-500'
                      }`}>
                        {Math.round(currentClaimsSuccess)}%
                      </div>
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