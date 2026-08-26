import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Fingerprint,
  QrCode,
  ShieldCheck,
  Stethoscope,
  FlaskConical,
  Pill,
  ScrollText,
  LockKeyhole,
  UserRound,
  ClipboardList,
} from 'lucide-react';
import '../styles/spline-overrides.css';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <Hero variant="trust" />

      {/* Value Pillars Section */}
      <section className="py-section bg-band relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <div className="eyebrow-chip mb-5">Why Wumi</div>
            <h2 className="text-h2 mb-6" style={{ color: 'var(--text)' }}>
              Records that follow the <span className="accent-word">patient</span>
            </h2>
            <p className="text-lead max-w-3xl mx-auto" style={{ color: 'var(--text-muted)' }}>
              In most of Pakistan, a patient's medical history lives in paper files and shopping bags —
              or nowhere at all. Wumi Health replaces that with one record the patient owns and every
              provider they choose can act on.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Fingerprint,
                title: 'CNIC-anchored identity',
                desc: 'Every record anchors to the patient\'s CNIC with a scannable QR health card — the same ID they already carry, verified at every encounter.',
                chip: 'Identity core live',
              },
              {
                icon: LockKeyhole,
                title: 'Consent-governed access',
                desc: 'The patient decides who sees what. Permissions are enforced in the database itself — role defaults plus per-patient grants, denial always wins.',
                chip: 'Enforced in row-level security',
              },
              {
                icon: ShieldCheck,
                title: 'Security designed first',
                desc: '748 passing database security assertions, an immutable append-only audit trail across 26 tables, and free-text PHI encrypted at rest.',
                chip: 'Foundation-first architecture',
              },
            ].map((pillar) => (
              <div key={pillar.title} className="group ember-card ember-card-hover p-8 text-center">
                <div className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 transition-transform duration-medium ease-wumi group-hover:scale-110"
                  style={{ background: 'var(--chip)' }}>
                  <pillar.icon className="h-10 w-10 text-mint-core" />
                </div>
                <h3 className="text-h3 font-semibold mb-4 transition-colors group-hover:text-mint-core" style={{ color: 'var(--text)' }}>
                  {pillar.title}
                </h3>
                <p className="mb-6 leading-relaxed text-body" style={{ color: 'var(--text-muted)' }}>
                  {pillar.desc}
                </p>
                <div className="eyebrow-chip">{pillar.chip}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-section relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="eyebrow-chip mb-5">One connected loop</div>
            <h2 className="text-h2 mb-6" style={{ color: 'var(--text)' }}>
              Clinic, labs, pharmacy — <span className="accent-word">one record</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-px" style={{ background: 'linear-gradient(to right, var(--chip), var(--brand-ring), var(--chip))' }}></div>

            {[
              {
                step: '1', icon: UserRound,
                title: 'Patient checks in by CNIC or QR',
                desc: 'No registration queues, no repeated forms. The clinician pulls up the longitudinal timeline — past encounters, results and prescriptions — instantly.',
              },
              {
                step: '2', icon: Stethoscope,
                title: 'Clinician documents and prescribes',
                desc: 'Encounters, e-prescriptions and test orders are written to the shared clinical core, each entry landing on the patient-owned record with a full audit trail.',
              },
              {
                step: '3', icon: FlaskConical,
                title: 'Labs publish straight to the record',
                desc: 'Structured lab results arrive in the lab inbox, get published to the patient\'s record and notify them — no phone calls, no lost paper slips.',
              },
            ].map((item) => (
              <div key={item.step} className="text-center relative group">
                <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 relative z-10 transition-transform duration-medium ease-wumi group-hover:scale-110 shadow-glow"
                  style={{ background: 'var(--surface)', boxShadow: 'inset 0 0 0 1px var(--hairline), var(--lift-md)' }}>
                  <item.icon className="h-9 w-9 text-mint-core" />
                  <span className="absolute -top-1 -right-1 w-7 h-7 rounded-pill text-xs font-bold flex items-center justify-center"
                    style={{ background: 'var(--grad)', color: '#0e1319' }}>{item.step}</span>
                </div>
                <h3 className="text-h3 font-semibold mb-4 transition-colors group-hover:text-mint-core" style={{ color: 'var(--text)' }}>
                  {item.title}
                </h3>
                <p className="leading-relaxed" style={{ color: 'var(--text-muted)' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Build Status — verified engineering facts only (BUILD_FACTS.md) */}
      <section className="py-16 bg-band">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-medium uppercase tracking-widest mb-8" style={{ color: 'var(--text-muted)' }}>
              Built in the open · measured against the repository
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-mint-core mono mb-2">6/13</div>
                <div style={{ color: 'var(--text-muted)' }}>Build phases closed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-mint-core mono mb-2">40</div>
                <div style={{ color: 'var(--text-muted)' }}>Tables under row-level security</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-mint-core mono mb-2">748</div>
                <div style={{ color: 'var(--text-muted)' }}>Database security assertions passing</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-mint-core mono mb-2">26</div>
                <div style={{ color: 'var(--text-muted)' }}>Tables with immutable audit</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="eyebrow-chip mb-5">Platform modules</div>
            <h2 className="text-h2 mb-4" style={{ color: 'var(--text)' }}>
              What's <span className="accent-word">live</span> today
            </h2>
            <p className="text-lead" style={{ color: 'var(--text-muted)' }}>
              Six of thirteen phases closed — each new module inherits the same security core
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: QrCode, title: 'Identity & Authorization', desc: 'CNIC-anchored identity with QR health cards, nine roles with database-enforced permissions, MFA before role routing.', status: 'Live' },
              { icon: ScrollText, title: 'FHIR-aligned Clinical Core', desc: 'Encounters, e-prescribing and test orders on a standards-aligned clinical core with consent built into row-level security.', status: 'Live' },
              { icon: UserRound, title: 'Patient Longitudinal Record', desc: 'A lifetime timeline with trends and a PIN-gated vault for sensitive entries — the record the patient holds.', status: 'Live' },
              { icon: Stethoscope, title: 'Clinician Workflow', desc: 'CNIC/QR lookup, encounter documentation, uploads and prescribing in one clinical loop.', status: 'Live' },
              { icon: FlaskConical, title: 'Labs Vertical', desc: 'Realtime order inbox, structured results, publish-to-record with patient notification.', status: 'Live' },
              { icon: Pill, title: 'Pharmacy Rail', desc: 'Prescriptions flow to dispensing with a fail-closed drug-interaction checker; dispense events land back on the record.', status: 'In flight', muted: true },
            ].map((feature) => (
              <Card key={feature.title} className="ember-card ember-card-hover border-0 hover:shadow-wumi-lg">
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ background: 'var(--chip)' }}>
                      <feature.icon className="h-6 w-6 text-mint-core" />
                    </div>
                    <span className="eyebrow-chip">{feature.status}</span>
                  </div>
                  <CardTitle className="text-xl" style={{ color: 'var(--text)' }}>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base" style={{ color: 'var(--text-muted)' }}>{feature.desc}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>

          <p className="text-center mt-10 text-sm flex items-center justify-center gap-2" style={{ color: 'var(--text-muted)' }}>
            <ClipboardList className="h-4 w-4" />
            Scheduling, billing, messaging and analytics extend the same core — not yet claimed as shipped.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
