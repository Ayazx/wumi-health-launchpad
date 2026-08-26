import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';
import wumiLogoMark from '@/assets/wumi-logo-mark.png';
import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Spline from '@splinetool/react-spline';
import { BorderBeam } from '@/components/magic/BorderBeam';

interface SplineObject {
  rotation: { x: number; y: number; z: number };
  position: { x: number; y: number; z: number };
}

interface HeroProps {
  variant?: 'trust' | 'urgency' | 'clinician';
}

const Hero = ({ variant = 'trust' }: HeroProps) => {
  const brainRef = useRef<SplineObject | null>(null);
  const splineContainerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number>();
  const containerRef = useRef<HTMLDivElement>(null);
  const isHoveringRef = useRef(false);
  const isDraggingRef = useRef(false);
  const lastMousePosRef = useRef({ x: 0, y: 0 });

  const heroContent = {
    trust: {
      headline: "One record for every Pakistani patient",
      accentWord: "record",
      subheadline: "Wumi Health unifies clinics, labs and pharmacies around a single consent-governed health record anchored to each patient's CNIC — so care follows the person, not the paper file.",
      primaryCta: "Join the Waitlist",
      secondaryCta: "See How It Works"
    },
    urgency: {
      headline: "Your patient's history shouldn't live in a shopping bag",
      accentWord: "history",
      subheadline: "Most Pakistani patients carry their records by hand — or not at all. Wumi Health anchors every encounter, lab result and prescription to a CNIC-anchored record the patient owns and controls.",
      primaryCta: "Join the Waitlist",
      secondaryCta: "See How It Works"
    },
    clinician: {
      headline: "The clinic OS built with clinicians, not just for them",
      accentWord: "with",
      subheadline: "Co-founded by a practicing physician, Wumi Health gives doctors, nurses, labs and pharmacists one consent-governed workspace — encounters, e-prescribing, test orders and structured lab results in one loop.",
      primaryCta: "Join the Waitlist",
      secondaryCta: "Meet the Team"
    }
  };

  const content = heroContent[variant];

  // Spline idle spin + hover tilt. Drag-to-rotate kept as the signature
  // interaction; orbital float removed (motion earns its place).
  useEffect(() => {
    const animate = () => {
      if (brainRef.current && !isDraggingRef.current) {
        brainRef.current.rotation.y += 0.004;
        if (isHoveringRef.current) {
          const rect = containerRef.current?.getBoundingClientRect();
          if (rect && window.innerWidth >= 768) {
            const dx = lastMousePosRef.current.x - rect.left;
            const dy = lastMousePosRef.current.y - rect.top;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < 200) {
              brainRef.current.position.x += ((dx - rect.width / 2) * 0.002 - brainRef.current.position.x) * 0.05;
              brainRef.current.position.y += ((rect.height / 2 - dy) * 0.002 - brainRef.current.position.y) * 0.05;
            } else {
              brainRef.current.position.x *= 0.95;
              brainRef.current.position.y *= 0.95;
            }
          }
        } else {
          brainRef.current.position.x *= 0.95;
          brainRef.current.position.y *= 0.95;
        }
      }
      frameRef.current = requestAnimationFrame(animate);
    };
    animate();
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current || !brainRef.current) return;
    brainRef.current.rotation.y += e.movementX * 0.01;
    brainRef.current.rotation.x += e.movementY * 0.01;
  };

  const handleSplineLoad = (spline: { findObjectByName?: (name: string) => SplineObject | undefined }) => {
    const brainObj =
      spline?.findObjectByName("Brain") ||
      spline?.findObjectByName("brain") ||
      spline?.findObjectByName("Sphere") ||
      spline?.findObjectByName("Model");
    if (brainObj) {
      brainRef.current = brainObj;
    }
  };

  return (
    <section className="pt-32 pb-16 relative overflow-hidden">
      {/* Spotlight glows + Spline Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="spotlight spotlight--a"></div>
        <div className="spotlight spotlight--b"></div>
        <div
          ref={splineContainerRef}
          className="w-full h-full opacity-90 md:translate-x-[35%] md:scale-[1.15]"
          style={{ position: 'relative' }}
        >
          <Spline
            scene="https://prod.spline.design/vzYukMCOf3bmei9x/scene.splinecode"
            onLoad={handleSplineLoad}
            className="w-full h-full max-w-full overflow-hidden md:overflow-visible"
          />
        </div>
      </div>
      <div
        ref={containerRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pointer-events-none"
        onMouseEnter={() => { isHoveringRef.current = true; }}
        onMouseLeave={() => { isHoveringRef.current = false; }}
        onMouseMove={handleMouseMove}
        onMouseDown={(e) => {
          isDraggingRef.current = true;
          lastMousePosRef.current = { x: e.clientX, y: e.clientY };
        }}
        onMouseUp={() => { isDraggingRef.current = false; }}
        style={{ pointerEvents: 'auto' }}
      >
        <div className="max-w-3xl">
          <div className="eyebrow-chip mb-6">Built for Pakistan · Expanding to MENA</div>

          <h1 className="text-h1 mb-8" style={{ color: 'var(--text)' }}>
            {content.headline.split(content.accentWord).map((part, i, arr) => (
              <span key={i}>
                {part}
                {i < arr.length - 1 && (
                  <span className="accent-word">{content.accentWord}</span>
                )}
              </span>
            ))}
          </h1>

          <p className="text-lead mb-8 max-w-xl" style={{ color: 'var(--text-muted)' }}>
            {content.subheadline}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button variant="hero" size="xl" className="group pointer-events-auto" asChild>
              <Link to="/join-waitlist">
                {content.primaryCta}
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button variant="hero-secondary" size="xl" className="group pointer-events-auto" asChild>
              <Link to="/see-demo">
                <Play className="mr-2 h-5 w-5" />
                {content.secondaryCta}
              </Link>
            </Button>
          </div>

          {/* Verified security posture — BUILD_FACTS.md */}
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm" style={{ color: 'var(--text-muted)' }}>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-mint-core rounded-full"></div>
              <span>Row-level security on every table</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-mint-core rounded-full"></div>
              <span>Immutable audit trail</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-mint-core rounded-full"></div>
              <span>PHI encrypted at rest</span>
            </div>
          </div>
        </div>

        {/* Product truth card — structural facts only, no fabricated numbers */}
        <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 w-[380px] pointer-events-auto">
          <div className="ember-card p-6 backdrop-blur-md relative overflow-hidden">
            <BorderBeam size={110} duration={8} />
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center space-x-3">
                <img src={wumiLogoMark} alt="Wumi Health" className="w-9 h-9" />
                <div>
                  <h3 className="font-semibold text-sm" style={{ color: 'var(--text)' }}>Patient Record</h3>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>CNIC-anchored · Consent-governed</p>
                </div>
              </div>
              <span className="eyebrow-chip">Live</span>
            </div>

            <div className="space-y-3">
              <div className="rounded-lg p-3" style={{ background: 'var(--surface2)' }}>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium" style={{ color: 'var(--text)' }}>Encounter · Today</span>
                  <span className="text-xs px-2 py-0.5 rounded-pill" style={{ background: 'var(--chip)', color: 'var(--color-brand-300)' }}>Audited</span>
                </div>
                <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                  Written to the patient's timeline — visible only to granted roles
                </p>
              </div>

              <div className="rounded-lg p-3" style={{ background: 'var(--surface2)' }}>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium" style={{ color: 'var(--text)' }}>Lab Result Inbox</span>
                  <span className="text-xs px-2 py-0.5 rounded-pill" style={{ background: 'var(--chip)', color: 'var(--color-brand-300)' }}>Structured</span>
                </div>
                <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                  Results publish straight into the record and notify the patient
                </p>
              </div>

              <div className="rounded-lg p-3" style={{ background: 'var(--surface2)' }}>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium" style={{ color: 'var(--text)' }}>E-Prescription</span>
                  <span className="text-xs px-2 py-0.5 rounded-pill" style={{ background: 'var(--chip)', color: 'var(--color-brand-300)' }}>Pharmacy-ready</span>
                </div>
                <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                  Flows to the pharmacy rail — dispense events land back on the record
                </p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t text-xs" style={{ borderColor: 'var(--hairline)', color: 'var(--text-muted)' }}>
              6 of 13 build phases closed · identity, clinical core, labs vertical live
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
