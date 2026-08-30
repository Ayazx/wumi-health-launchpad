import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import NumberFlow from '@number-flow/react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { BlurText } from '@/components/magic/BlurText';
import { BlurFade } from '@/components/magic/BlurFade';
import { Magnetic } from '@/components/magic/Magnetic';

const facts = [
  { label: 'Friends', value: '15 years — since 3rd grade' },
  { label: 'School', value: 'Together through A Levels' },
  { label: 'Bootstrap', value: '$20K of their own — $10K each' },
];

const problems = [
  {
    n: '01',
    title: 'Records travel in shopping bags',
    body: 'Patients carry their own history — loose papers, folded reports, plastic folders. Lose the bag, lose the record.',
  },
  {
    n: '02',
    title: 'Every visit starts from zero',
    body: 'New clinic, new form, same questions. Allergies, past surgeries, last prescription — retold from memory or not at all.',
  },
  {
    n: '03',
    title: 'Lab results never reach the record',
    body: 'A report gets printed, handed over, filed at home. The treating clinician may never see it — and the next one certainly won’t.',
  },
];

const founders = [
  {
    initials: 'MM',
    name: 'Muhammed Musa',
    role: 'Founder & CEO',
    rows: [
      ['Education', 'Ph.D. in Computer Science'],
      ['Day to day', 'Leads all of Wumi’s engineering'],
      ['Stake', '51%'],
    ],
    note: 'Built the platform foundation-first — identity, authorization, consent and audit landed before features did.',
  },
  {
    initials: 'AA',
    name: 'Ayaz Ahmed Awan, MD',
    role: 'Co-founder',
    rows: [
      ['Clinical', 'Practicing physician, 12+ publications — Annals of Medicine & Surgery, Cureus, JPMA'],
      ['Operator', 'Founded MCORP, a profitable construction firm'],
      ['Stake', '49%'],
    ],
    note: 'Every clinical workflow passes through practicing-clinician judgment before it ships.',
  },
];

const build = [
  { value: 748, suffix: '', label: 'database security assertions' },
  { value: 26, suffix: '', label: 'tables with immutable audit' },
  { value: 40, suffix: '', label: 'tables under row-level security' },
  { value: 6, suffix: '/13', label: 'build phases closed — honest roadmap for the rest' },
];

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />

      {/* 1 — Opening statement: left-set serif, one hot-word, no chips */}
      <section className="pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-h1 max-w-4xl mb-8" style={{ color: 'var(--text)' }}>
            <BlurText as="span" stagger={55}>
              An engineer and a physician, building the record that
            </BlurText>{' '}
            <span className="hot-word">follows</span>{' '}
            <span>the patient.</span>
          </h1>
          <BlurFade delay={260}>
            <p className="text-lead max-w-2xl" style={{ color: 'var(--text-muted)' }}>
              We know each other because we grew up together. We built Wumi because the
              system we grew up around still loses people’s histories.
            </p>
          </BlurFade>
        </div>
      </section>

      {/* 2 — The problem: asymmetric 12-col, numbered editorial rows */}
      <section className="py-section bg-band grain relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <BlurText
                  as="h2"
                  className="text-h2 mb-6"
                  accentWord="travel"
                >
                  Paper doesn’t travel
                </BlurText>
                <BlurFade delay={200}>
                  <p className="text-lead max-w-md" style={{ color: 'var(--text-muted)' }}>
                    Pakistan has world-class clinicians and world-class engineers. Between
                    them sits a paper folder — and it breaks the chain every single time.
                  </p>
                </BlurFade>
              </div>
            </div>
            <div className="lg:col-span-7">
              {problems.map((p, i) => (
                <BlurFade key={p.n} delay={i * 120}>
                  <div className="flex gap-6 sm:gap-10 py-8 border-t" style={{ borderColor: 'var(--hairline)' }}>
                    <span className="mono text-sm shrink-0 pt-1" style={{ color: 'var(--grad-text)' }}>{p.n}</span>
                    <div>
                      <h3 className="text-h3 mb-3" style={{ color: 'var(--text)' }}>{p.title}</h3>
                      <p className="text-body max-w-xl leading-relaxed" style={{ color: 'var(--text-muted)' }}>{p.body}</p>
                    </div>
                  </div>
                </BlurFade>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3 — Founders: monograms, fact rows, real stakes only */}
      <section className="py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurText
            as="h2"
            className="text-h2 max-w-3xl mb-10"
            accentWord="record"
          >
            Two people, one shared record
          </BlurText>

          <BlurFade>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-14 pb-8 border-b" style={{ borderColor: 'var(--hairline)' }}>
              {facts.map((f) => (
                <div key={f.label}>
                  <p className="mono text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--grad-text)' }}>{f.label}</p>
                  <p className="text-body font-medium" style={{ color: 'var(--text)' }}>{f.value}</p>
                </div>
              ))}
            </div>
          </BlurFade>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl lg:max-w-none">
            {founders.map((f, i) => (
              <BlurFade key={f.initials} delay={i * 140} className={i === 1 ? 'lg:mt-12' : ''}>
                <article className="ember-card ember-card-hover p-8 md:p-10 h-full">
                  <div className="flex items-center gap-5 mb-8">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
                      style={{ background: 'var(--chip)', boxShadow: 'inset 0 0 0 1px var(--brand-ring)' }}
                      aria-hidden="true"
                    >
                      <span className="font-display italic text-2xl" style={{ color: 'var(--grad-text)' }}>{f.initials}</span>
                    </div>
                    <div>
                      <h3 className="text-h3" style={{ color: 'var(--text)' }}>{f.name}</h3>
                      <p className="mono text-xs uppercase tracking-widest mt-1" style={{ color: 'var(--text-muted)' }}>{f.role}</p>
                    </div>
                  </div>

                  <dl className="mb-8">
                    {f.rows.map(([k, v]) => (
                      <div key={k} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 py-3 border-t" style={{ borderColor: 'var(--hairline)' }}>
                        <dt className="mono text-xs uppercase tracking-widest shrink-0 sm:w-24" style={{ color: 'var(--text-muted)' }}>{k}</dt>
                        <dd className="text-body sm:text-right sm:ml-auto" style={{ color: 'var(--text)' }}>{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className="text-body leading-relaxed" style={{ color: 'var(--text-muted)' }}>{f.note}</p>
                </article>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* 4 — How they build: acid block, the high-contrast moment */}
      <section className="pb-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlurFade>
            <div className="acid-block rounded-card p-8 md:p-16">
              <BlurText
                as="h2"
                className="text-h2 max-w-3xl mb-4"
                stagger={55}
              >
                Security landed before features
              </BlurText>
              <p className="text-lead max-w-2xl mb-12" style={{ color: 'rgba(4,30,35,0.72)' }}>
                We built the parts you can’t see first. Consent is enforced in the database,
                not an app setting. The patient grants access; denial always wins; every read is audited.
              </p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10">
                {build.map((b) => (
                  <div key={b.label} className="stat-cell pl-5 md:pl-7 border-l-2 first:border-l-0">
                    <div className="mono text-4xl md:text-6xl font-medium mb-3">
                      <NumberFlow value={b.value} />{b.suffix}
                    </div>
                    <p className="text-sm md:text-base font-medium max-w-[16ch]" style={{ color: 'rgba(4,30,35,0.72)' }}>{b.label}</p>
                  </div>
                ))}
              </div>
              <p className="mono text-sm mt-12 pt-6 border-t" style={{ borderColor: 'rgba(4,30,35,0.18)', color: 'rgba(4,30,35,0.72)' }}>
                PHI is encrypted at rest. 7 of 13 phases open — we’ll tell you when the rest land.
              </p>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* 5 — Close: where, then what */}
      <section className="py-section bg-band grain relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <BlurText
            as="h2"
            className="text-h2 max-w-3xl mb-10"
            accentWord="next"
          >
            Pakistan first. MENA next. Patients always
          </BlurText>
          <BlurFade delay={180}>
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
export default About;
