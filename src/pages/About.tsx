import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { GraduationCap, Stethoscope, Hammer, LockKeyhole, ShieldCheck } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="eyebrow-chip mb-5">About Wumi Health</div>
          <h1 className="text-h1 mb-6" style={{ color: 'var(--text)' }}>
            An engineer and a physician, building for the <span className="accent-word">patient</span>
          </h1>
          <p className="text-lead max-w-2xl mx-auto" style={{ color: 'var(--text-muted)' }}>
            Wumi Health started with a simple observation: Pakistan has world-class clinicians
            and world-class engineers — but a patient's medical history still doesn't follow them.
          </p>
        </div>
      </section>

      {/* Founding team */}
      <section className="py-16 bg-band">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="eyebrow-chip mb-5">Founding team</div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: GraduationCap,
                name: 'Muhammed Musa',
                role: 'Engineering',
                bio: 'Ph.D. in Computer Science. Leads all of Wumi\'s engineering — from the Flutter clinical apps to the database-enforced security model. Built the platform foundation-first: row-level security, immutable audit and consent enforcement landed before features did.',
              },
              {
                icon: Stethoscope,
                name: 'Ayaz Ahmed Awan, MD',
                role: 'Clinical',
                bio: 'Physician with 12+ peer-reviewed publications (Annals of Medicine & Surgery, Cureus, JPMA). Also built MCORP, a profitable construction firm. Every clinical workflow in Wumi passes through practicing-clinician judgment first.',
              },
            ].map((founder) => (
              <div key={founder.name} className="ember-card p-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'var(--chip)' }}>
                    <founder.icon className="h-7 w-7 text-mint-core" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg" style={{ color: 'var(--text)' }}>{founder.name}</h3>
                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{founder.role}</p>
                  </div>
                </div>
                <blockquote className="leading-relaxed border-l-2 pl-4" style={{ color: 'var(--text-muted)', borderColor: 'var(--brand-ring)' }}>
                  {founder.bio}
                </blockquote>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Principles */}
      <section className="py-section relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-h2 mb-6" style={{ color: 'var(--text)' }}>
              Mission & <span className="accent-word">principles</span>
            </h2>
            <p className="text-lead max-w-3xl mx-auto" style={{ color: 'var(--text-muted)' }}>
              Give every Pakistani patient one health record they own — and give every clinic,
              lab and pharmacy the connected rails to act on it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: LockKeyhole,
                title: 'Patient-owned by default',
                desc: 'Consent is enforced in the database itself, not in an app setting. The patient grants access; denial always wins; every read is audited.',
              },
              {
                icon: ShieldCheck,
                title: 'Security before features',
                desc: 'We built identity, authorization, consent and audit before scheduling or billing. Every module inherits that foundation instead of bolting it on.',
              },
              {
                icon: Hammer,
                title: 'Built with clinicians',
                  desc: 'A practicing physician reviews everything that ships. Workflows mirror how clinics actually run in Pakistan — CNIC check-in, QR cards, WhatsApp-era expectations.',
              },
            ].map((value) => (
              <div key={value.title} className="group ember-card ember-card-hover p-8 text-center">
                <div className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 transition-transform duration-medium ease-wumi group-hover:scale-110"
                  style={{ background: 'var(--chip)' }}>
                  <value.icon className="h-9 w-9 text-mint-core" />
                </div>
                <h3 className="text-h3 font-semibold mb-4 transition-colors group-hover:text-mint-core" style={{ color: 'var(--text)' }}>
                  {value.title}
                </h3>
                <p className="leading-relaxed text-body" style={{ color: 'var(--text-muted)' }}>{value.desc}</p>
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
