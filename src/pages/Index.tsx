import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import DashboardPreview from '@/components/DashboardPreview';
import ScrollProgress from '@/components/ScrollProgress';
import NumberFlow from '@number-flow/react';
import { Button } from '@/components/ui/button';
import { BlurFade } from '@/components/magic/BlurFade';
import { BlurText } from '@/components/magic/BlurText';
import { Marquee } from '@/components/magic/Marquee';
import { Magnetic } from '@/components/magic/Magnetic';
import {
  Fingerprint,
  FlaskConical,
  Pill,
  QrCode,
  ScrollText,
  ShieldCheck,
  Stethoscope,
  UserRound,
  ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';

/* Home — section grammar deliberately varied: statement hero → product
   preview → editorial rows → real-sequence rail → oversized stats → bento.
   One kicker max; no repeated eyebrow cadence. */

const Index = () => {
  return (
    <div className="min-h-screen">
      <ScrollProgress />
      <Header />

      <Hero variant="trust" />

      {/* Product first — the clinic OS, on one screen */}
      <DashboardPreview />

      {/* Value — editorial rows, hairline dividers, no icon boxes */}
      <section className="py-section bg-band grain relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-4">
            <BlurFade className="lg:col-span-5">
              <BlurText as="h2" className="text-h2" accentWord="patient">
                Records that follow the patient
              </BlurText>
            </BlurFade>
            <BlurFade delay={100} className="lg:col-span-6 lg:col-start-7 self-end">
              <p className="text-lead" style={{ color: 'var(--text-muted)' }}>
                In most of Pakistan, a patient's medical history lives in paper files and shopping
                bags — or nowhere at all. Wumi replaces that with one record the patient owns and
                every provider they choose can act on.
              </p>
            </BlurFade>
          </div>

          <div>
            {[
              {
                num: '01',
                icon: Fingerprint,
                title: 'CNIC-anchored identity',
                desc: 'Every record anchors to the patient\'s CNIC with a scannable QR health card — the same ID they already carry, verified at every encounter. No registration queues, no repeated forms.',
                meta: 'Identity core — live',
              },
              {
                num: '02',
                icon: ShieldCheck,
                title: 'Consent-governed access',
                desc: 'The patient decides who sees what. Permissions are enforced in the database itself — role defaults plus per-patient grants, and denial always wins over any override.',
                meta: 'Enforced in row-level security',
              },
              {
                num: '03',
                icon: ScrollText,
                title: 'Security designed first',
                desc: '748 passing database security assertions, an immutable append-only audit trail across 26 tables, and free-text PHI encrypted at rest. The foundation shipped before the features.',
                meta: 'Foundation-first architecture',
              },
            ].map((row, i) => (
              <BlurFade key={row.num} delay={i * 90}>
                <div className="edit-row group">
                  <span className="edit-row__num">{row.num}</span>
                  <div>
                    <span className="inline-icon-row mb-3">
                      <row.icon />
                      <h3 className="text-h3" style={{ color: 'var(--text)' }}>{row.title}</h3>
                    </span>
                    <p className="mono text-xs mt-2 md:hidden" style={{ color: 'var(--text-muted)' }}>{row.meta}</p>
                  </div>
                  <div className="self-center">
                    <p className="leading-relaxed" style={{ color: 'var(--text-muted)' }}>{row.desc}</p>
                    <p className="mono text-xs mt-3 hidden md:block" style={{ color: 'var(--grad-text)' }}>{row.meta}</p>
                  </div>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* How it works — a real sequence on a rail */}
      <section className="py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <BlurFade className="lg:col-span-4">
              <BlurText as="h2" className="text-h2 mb-6" accentWord="finish">
                One loop, start to finish
              </BlurText>
              <p className="text-lead" style={{ color: 'var(--text-muted)' }}>
                Clinic, labs, pharmacy — three rails writing to a single patient-owned record.
                Every entry lands with a full audit trail.
              </p>
            </BlurFade>

            <div className="lg:col-span-7 lg:col-start-6">
              {[
                {
                  num: '1',
                  icon: UserRound,
                  title: 'Patient checks in by CNIC or QR',
                  desc: 'No queues, no repeated forms. The clinician pulls up the longitudinal timeline — past encounters, results and prescriptions — instantly.',
                },
                {
                  num: '2',
                  icon: Stethoscope,
                  title: 'Clinician documents and prescribes',
                  desc: 'Encounters, e-prescriptions and test orders are written to the shared clinical core, each entry landing on the patient-owned record.',
                },
                {
                  num: '3',
                  icon: FlaskConical,
                  title: 'Labs publish straight to the record',
                  desc: 'Structured results arrive in the lab inbox, publish to the record and notify the patient — no phone calls, no lost paper slips.',
                },
              ].map((step, i) => (
                <BlurFade key={step.num} delay={i * 110}>
                  <div className="rail-step group">
                    <span className="rail-step__num">{step.num}</span>
                    <span className="inline-icon-row mb-3">
                      <step.icon />
                      <h3 className="text-h3" style={{ color: 'var(--text)' }}>{step.title}</h3>
                    </span>
                    <p className="leading-relaxed max-w-xl" style={{ color: 'var(--text-muted)' }}>{step.desc}</p>
                  </div>
                </BlurFade>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Build status — oversized mono numerals, NumberFlow */}
      <section className="py-24 bg-deep relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <BlurFade className="mb-12">
            <p className="mono text-sm mb-10" style={{ color: 'var(--text-muted)' }}>
              Built in the open · measured against the repository
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4">
              {[
                { value: 6, suffix: '/13', label: 'Build phases closed' },
                { value: 40, label: 'Tables under row-level security' },
                { value: 748, label: 'Database security assertions passing' },
                { value: 26, label: 'Tables with immutable audit' },
              ].map((s, i) => (
                <BlurFade key={s.label} delay={i * 80}>
                  <div className="stat-cell">
                    <NumberFlow
                      value={s.value}
                      className="mono text-5xl md:text-6xl font-medium mb-3"
                      style={{ color: 'var(--color-brand-300)' }}
                      suffix={s.suffix}
                      transformTiming={{ duration: 900, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
                    />
                    <div className="text-sm mt-2" style={{ color: 'var(--text-muted)' }}>{s.label}</div>
                  </div>
                </BlurFade>
              ))}
            </div>
          </BlurFade>
        </div>
      </section>

      {/* Modules — bento, inline icons, varied spans */}
      <section className="py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            <BlurFade className="lg:col-span-5">
              <BlurText as="h2" className="text-h2" accentWord="live">
                What's live today
              </BlurText>
            </BlurFade>
            <BlurFade delay={100} className="lg:col-span-6 lg:col-start-7 self-end">
              <p className="text-lead" style={{ color: 'var(--text-muted)' }}>
                Six of thirteen phases closed. Each new module inherits the same security core —
                scheduling, billing, messaging and analytics are next, and not claimed as shipped.
              </p>
            </BlurFade>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
            {[
              { icon: QrCode, title: 'Identity & Authorization', desc: 'CNIC-anchored identity with QR health cards, nine roles with database-enforced permissions, MFA before role routing.', status: 'Live', span: 'lg:col-span-2' },
              { icon: ScrollText, title: 'FHIR-aligned Clinical Core', desc: 'Encounters, e-prescribing and test orders on a standards-aligned clinical core with consent built into row-level security.', status: 'Live', span: 'lg:col-span-2' },
              { icon: UserRound, title: 'Patient Longitudinal Record', desc: 'A lifetime timeline with trends and a PIN-gated vault for sensitive entries — the record the patient holds.', status: 'Live', span: 'lg:col-span-2' },
              { icon: Stethoscope, title: 'Clinician Workflow', desc: 'CNIC/QR lookup, encounter documentation, uploads and prescribing in one clinical loop.', status: 'Live', span: 'lg:col-span-3' },
              { icon: FlaskConical, title: 'Labs Vertical', desc: 'Realtime order inbox, structured results, publish-to-record with patient notification.', status: 'Live', span: 'lg:col-span-3' },
              { icon: Pill, title: 'Pharmacy Rail', desc: 'Prescriptions flow to dispensing with a fail-closed drug-interaction checker; dispense events land back on the record. The last rail before the first cohort goes live.', status: 'In flight', span: 'lg:col-span-6', featured: true },
            ].map((feature, i) => (
              <BlurFade key={feature.title} delay={i * 70} className={feature.span}>
                <div
                  className="ember-card ember-card-hover p-7 h-full"
                  style={feature.featured ? { boxShadow: 'inset 0 0 0 1px var(--brand-ring), var(--lift-md)' } : undefined}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="inline-icon-row">
                      <feature.icon />
                      <h3 className="text-lg font-semibold" style={{ color: 'var(--text)' }}>{feature.title}</h3>
                    </span>
                    <span className="mono text-xs flex items-center gap-2 shrink-0" style={{ color: 'var(--text-muted)' }}>
                      <span className="status-dot" style={{ background: feature.status === 'Live' ? 'var(--color-brand-300)' : 'var(--signal-tide)' }} />
                      {feature.status}
                    </span>
                  </div>
                  <p className="leading-relaxed" style={{ color: 'var(--text-muted)' }}>{feature.desc}</p>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* Ticker strip — real product phrases, no logos */}
      <Marquee
        duration={30}
        className="py-6 bg-deep"
        items={[
          <span key="a" className="mono text-sm uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>One record</span>,
          <span key="b" className="mono text-sm uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>CNIC-anchored</span>,
          <span key="c" className="mono text-sm uppercase tracking-widest" style={{ color: 'var(--color-brand-300)' }}>Consent-governed</span>,
          <span key="d" className="mono text-sm uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Clinic OS</span>,
          <span key="e" className="mono text-sm uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Labs on rails</span>,
          <span key="f" className="mono text-sm uppercase tracking-widest" style={{ color: 'var(--color-brand-300)' }}>Pharmacy-ready</span>,
          <span key="g" className="mono text-sm uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Immutable audit</span>,
          <span key="h" className="mono text-sm uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Patient-owned</span>,
        ]}
      />

      {/* Closing statement + CTA */}
      <section className="py-section bg-band grain relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <BlurFade>
            <BlurText
              as="h2"
              className="text-h2 max-w-3xl mb-10"
              accentWord="talk"
              stagger={60}
            >
              If you run a clinic, a lab, or a pharmacy — talk to us
            </BlurText>
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <Magnetic strength={9}>
                <Link to="/request-demo">
                  <Button variant="hero" size="xl" className="group">
                    Request a demo
                    <ArrowRight className="ml-1 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </Magnetic>
              <Link to="/join-waitlist" className="link-slide inline-flex items-center text-base font-medium py-3" style={{ color: 'var(--text)' }}>
                Or join the waitlist
                <ArrowRight className="icon-nudge ml-2 h-4 w-4" style={{ color: 'var(--grad-text)' }} />
              </Link>
            </div>
          </BlurFade>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
