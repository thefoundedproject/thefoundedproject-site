export const metadata = {
  alternates: { canonical: '/projects' },
  title: 'Projects | The Founded Project Ecosystem',
  description: 'The full ecosystem of The Founded Project. Platforms, civic tools, community programs, and consulting services. Human Enterprise Theory grounds all of it.',
}

const PLATFORMS = [
  {
    name: 'The Founded',
    url: 'https://thefounded.app',
    domain: 'thefounded.app',
    tag: 'Human Enterprise · Personal Governance',
    audience: 'Entrepreneurs · Emerging adults · Black men · Community builders',
    description: 'You\'re already governing your life. This gives you the structure to do it intentionally. Mission. Decisions. Continuity. Built around the life you\'re actually living. The destination for every node in this ecosystem.',
    features: ['Human Enterprise Theory overview', 'Personal governance board', 'Thompson Coaching Method', 'Six capitals tracking', 'Evening ritual + daily check-in', 'Crisis support integration'],
    color: '#0F1B1F',
    status: 'Live',
    statusColor: '#3D8B5E',
    appStore: 'https://apps.apple.com/us/app/the-founded/id6786498112',
  },
  {
    name: 'Founded Emerging',
    url: 'https://thefoundedemerging.app',
    domain: 'thefoundedemerging.app',
    tag: 'Youth Leadership · Emerging Adult Governance',
    audience: 'High school & college students · Alpha Phi Alpha chapters · Youth orgs · Leadership programs · Educators',
    description: 'Human Enterprise Theory applied to emerging adults, as an app and as a program. Six governance modules teach young people the structural tools that school never gets to, for high schoolers and college students building serious lives without a map. Youth-safe and crisis-aware. Parental consent comes with it.',
    features: ['Six governance modules', 'Human Enterprise Theory for youth', 'HBCU chapter programs', 'Youth program partnerships', 'Educator resources', 'Youth cohort enrollment', 'Parental consent + youth safety', '988 crisis integration'],
    color: '#1A3A42',
    status: 'Live',
    statusColor: '#3D8B5E',
    appStore: 'https://apps.apple.com/us/app/emerging/id6786498515',
  },
  {
    name: 'GroundedVote',
    url: 'https://groundedvote.com',
    domain: 'groundedvote.com',
    tag: 'Civic Alignment · Democratic Integrity',
    audience: 'Voters · Organizers · Civic educators · HBCU communities · First-generation voters',
    description: 'Your vote should reflect what you actually believe. GroundedVote asks honest, bias-audited questions and gives you an honest answer. RhetoricalPoints built the AI underneath.',
    features: ['AI-powered voter alignment quiz', 'Bias-audited question pipeline', 'Media literacy toolkit', 'Methodology whitepaper', 'Non-partisan design', 'Civic educator resources'],
    color: '#0D2233',
    status: 'Live',
    statusColor: '#3D8B5E',
  },
  {
    name: 'RhetoricalPoints',
    url: 'https://rhetoricalpoints.com',
    domain: 'rhetoricalpoints.com',
    tag: 'Civic Accountability · Speech Analysis · AI',
    audience: 'Civic educators · Journalists · Voters · Organizations · Students',
    description: 'Public discourse runs on disorientation. Four AI models score political speech in real time. Hear what people are actually saying. Signal restored. The engine that powers GroundedVote.',
    features: ['Real-time speech analysis', 'Four-model AI pipeline', 'Integrity scoring', 'Violation flagging', 'Debate fact-checking', 'Integration with GroundedVote'],
    color: '#1C1C2E',
    status: 'Live',
    statusColor: '#3D8B5E',
  },
]

const SERVICES = [
  {
    name: 'GreyDoc Consulting',
    url: 'https://greydocconsulting.com',
    domain: 'greydocconsulting.com',
    tag: 'Corporate Wellness · AI Training · Integrative Health',
    audience: 'Organizations · Enterprises · Healthcare institutions · Leadership teams',
    description: 'Clinician, author, and builder of systems for human reclamation. Corporate wellness, integrative health consulting, and responsible AI deployment for organizations. Burnout prevention, moral distress, and professional sustainability.',
    features: ['Corporate wellness programs', 'AI literacy and readiness training', 'Integrative health consultation', 'Burnout prevention frameworks', 'Professional sustainability strategy', 'Thompson Coaching Method for teams'],
    color: '#1A1A2E',
    status: 'Live',
    statusColor: '#3D8B5E',
  },
]

const COMMUNITY = [
  {
    name: 'Rooted Reclaimers',
    url: 'https://rootedreclaimers.com',
    domain: 'rootedreclaimers.com',
    tag: 'Community · Healing · Reclamation',
    audience: 'Trauma survivors · People in reclamation · Black and Brown communities',
    description: 'The community layer of the Thompson Ecosystem. Trauma-informed education, movement, breathwork, nutrition, and connection. Daily work, done together.',
    features: ['Trauma-informed education', 'Movement + breathwork', 'Nutrition and wellness', 'Community connection', 'Rooted Reset 21-day program', 'Integration with The Founded'],
    color: '#1B2D1E',
    status: 'Live',
    statusColor: '#3D8B5E',
  },
  {
    name: 'BLACC Retreats',
    tag: 'Healing · Brotherhood · Reclamation',
    audience: 'Black men · Community leaders · People in reclamation',
    description: 'Healing-centered retreat experiences for Black men and communities. Space. Brotherhood. Practice. The conditions reclamation needs. The first demo event has run and the format works. We\u2019re bringing on facilitators to take it to more rooms.',
    features: ['Healing-centered programming', 'Brotherhood cohorts', 'Breathwork + somatic practice', 'Governance workshops', 'Community building', 'Thompson method integration'],
    color: '#1F1F1F',
    status: 'Live',
    statusColor: '#3D8B5E',
  },
]

// Courses with their own page on this site. Wording comes from /golden-eight
// and /certification so the two places never disagree.
const COURSES = [
  {
    name: 'Golden Eight',
    url: '/golden-eight',
    domain: 'A ten-week Baduanjin course',
    tag: 'Movement · Qigong · Practice',
    audience: 'Thoughtful beginners · Returning practitioners · Anyone who prefers choice over performance pressure',
    description: 'A ten-week live course in Baduanjin, a sequence of eight slow movements with roots in Chinese practice going back centuries. Stephen Thompson teaches each one from the ground up, with a seated version of every movement. The next cohort starts in early 2027.',
    features: ['Ten live weekly sessions', 'A standing and a seated version of every movement', 'Workbook and practice videos', 'A micropractice menu for busy days', 'A practice plan sized to your week', 'Five evidence lanes for every claim'],
    color: '#1E2A22',
    status: 'Forthcoming',
    statusColor: '#C88A00',
  },
  {
    name: 'Practitioner Certification',
    url: '/certification',
    domain: 'Thompson Coaching Method',
    tag: 'Certification · Coaching · Clinicians',
    audience: 'Licensed clinicians · Health practitioners adding coaching to their working week',
    description: 'A coaching method for licensed clinicians, built by Stephen Thompson and certified on evidence: you prove from recordings and notes that you run the structure to standard. The start date for Cohort 1 is still to be set. Eight seats. $299.',
    features: ['What Coaching Is', 'The Session', 'Core Skills Lab', 'Right-Sized Goals', 'Retention, Setbacks, and Renewal', 'Discovery, Intake, and Ethical Conversion', 'Scope and Ethics', 'Practice Standards and Readiness'],
    color: '#22303A',
    status: 'In Progress',
    statusColor: '#C88A00',
  },
]

// The same six domains as /about, so both pages draw one map of the work.
// Cards are looked up by name; a domain with no detailed card here is
// skipped rather than shown empty.
const BY_NAME = Object.fromEntries([...PLATFORMS, ...SERVICES, ...COMMUNITY, ...COURSES].map(p => [p.name, p]))
const DOMAINS = [
  { eyebrow: 'Self-Governance', title: 'Setting your own direction, and keeping it.', names: ['The Founded', 'Founded Emerging', 'Practitioner Certification'] },
  { eyebrow: 'Health', title: 'Care and practice for the body that does the living.', names: ['Golden Eight'] },
  { eyebrow: 'Community', title: 'People to do the hard work alongside.', names: ['Rooted Reclaimers', 'BLACC Retreats'] },
  { eyebrow: 'Work & Economy', title: 'Decisions and ownership where you earn a living.', names: ['GreyDoc Consulting'] },
  { eyebrow: 'Civics', title: 'A say in who governs, and how.', names: ['GroundedVote'] },
  { eyebrow: 'Truth', title: 'Telling what’s real when it’s contested.', names: ['RhetoricalPoints'] },
].filter(d => d.names.length > 0)

/**
 * Progress bar for anything short of shipped. Live projects show the status dot
 * alone: a full bar on a running product reads as finished, which no live
 * product ever is. Each percentage carries a basis line so the number is checkable.
 */
function ProgressBar({ percent, basis }) {
  if (!percent || percent >= 100) return null
  return (
    <div style={{ marginTop: 16, maxWidth: 260 }}>
      <div
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${percent} percent complete`}
        style={{ height: 4, borderRadius: 2, backgroundColor: 'rgba(245,240,232,0.15)', overflow: 'hidden' }}
      >
        <div style={{ width: `${percent}%`, height: '100%', backgroundColor: '#D8AB69', borderRadius: 2 }} />
      </div>
      <p style={{ color: 'rgba(245,240,232,0.6)', fontSize: 12, lineHeight: 1.5, marginTop: 7 }}>
        <span style={{ fontWeight: 700, color: '#D8AB69' }}>{percent}%</span>
        {basis ? ` \u00b7 ${basis}` : ''}
      </p>
    </div>
  )
}

function ProjectCard({ name, url, appStore, domain, tag, audience, description, features, color, status, statusColor, percent, basis }) {
  return (
    <div className="grid md:grid-cols-5 gap-0 overflow-hidden rounded-sm" style={{ border: '1px solid rgba(15,27,31,0.08)' }}>
      <div className="md:col-span-2 p-10 flex flex-col justify-between" style={{ backgroundColor: color }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: statusColor, display: 'inline-block' }} />
            <p style={{ color: statusColor, fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{status}</p>
          </div>
          <p style={{ color: '#D8AB69' }} className="text-xs font-semibold uppercase tracking-widest mb-3">{tag}</p>
          <h2 className="text-white text-2xl font-semibold mb-2">{name}</h2>
          {domain && <p className="text-gray-400 text-xs">{domain}</p>}
          <ProgressBar percent={percent} basis={basis} />
        </div>
        {(url || appStore) && (
          <div className="flex flex-wrap gap-3 mt-8">
            {url && (
              // A page on this site opens in the same tab; another site opens in a new one.
              <a href={url} {...(url.startsWith('/') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                style={{ backgroundColor: '#D8AB69', color: '#0F1B1F' }}
                className="inline-block px-5 py-2.5 text-sm font-semibold rounded hover:opacity-90 transition-opacity w-fit">
                {url.startsWith('/') ? 'Learn more →' : 'Visit Site →'}
              </a>
            )}
            {appStore && (
              <a href={appStore} target="_blank" rel="noopener noreferrer"
                style={{ border: '1px solid #D8AB69', color: '#D8AB69' }}
                className="inline-block px-5 py-2.5 text-sm font-semibold rounded hover:opacity-90 transition-opacity w-fit">
                App Store →
              </a>
            )}
          </div>
        )}
      </div>
      <div className="md:col-span-3 p-10" style={{ backgroundColor: '#F5F0E8' }}>
        {audience && (
          <>
            <p style={{ color: '#D8AB69' }} className="text-xs font-semibold uppercase tracking-wider mb-2">Audience</p>
            <p style={{ color: '#0F1B1F' }} className="text-sm mb-6 opacity-70">{audience}</p>
          </>
        )}
        <p style={{ color: '#0F1B1F' }} className="leading-relaxed mb-6 text-sm">{description}</p>
        <ul className="space-y-2">
          {features.map(f => (
            <li key={f} className="flex items-center gap-2 text-sm" style={{ color: '#0F1B1F' }}>
              <span style={{ color: '#D8AB69' }}>→</span> {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

// Structured data for the two live iOS apps. Lets a search for either name
// resolve to an app with an install link rather than only a web page. Price,
// category and minimum iOS come from the App Store's own lookup, 2026-09-18.
const APPS_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'MobileApplication',
      name: 'The Founded',
      operatingSystem: 'iOS 16.4 or later',
      applicationCategory: 'HealthApplication',
      installUrl: 'https://apps.apple.com/us/app/the-founded/id6786498112',
      url: 'https://thefounded.app',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': 'https://thefoundedproject.com/#organization' },
    },
    {
      '@type': 'MobileApplication',
      name: 'Emerging',
      operatingSystem: 'iOS 16.4 or later',
      applicationCategory: 'HealthApplication',
      installUrl: 'https://apps.apple.com/us/app/emerging/id6786498515',
      url: 'https://thefoundedemerging.app',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': 'https://thefoundedproject.com/#organization' },
    },
  ],
}

export default function Projects() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(APPS_LD) }}
      />
      <section style={{ backgroundColor: '#0F1B1F' }} className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <p style={{ color: '#D8AB69' }} className="text-sm font-semibold uppercase tracking-widest mb-4">Ecosystem</p>
          <h1 className="text-white text-5xl font-light leading-tight mb-6">The Full Ecosystem.</h1>
          <p className="text-gray-300 text-lg max-w-2xl">
            Every platform, service, and community program in The Founded Project. Human Enterprise Theory grounds all of it. Each one points toward the same destination.
          </p>
        </div>
      </section>

      <section style={{ backgroundColor: '#FAFAF7' }} className="py-20 px-6">
        <div className="max-w-6xl mx-auto space-y-6">

          {DOMAINS.map((d, i) => (
            <div key={d.eyebrow} className="space-y-6">
              <div style={{ borderBottom: '1px solid rgba(15,27,31,0.1)', paddingBottom: 12, marginTop: i === 0 ? 0 : 48, marginBottom: 24 }}>
                <span style={{ color: '#D8AB69', fontSize: 9, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase' }}>{d.eyebrow}</span>
                <h2 style={{ color: '#0F1B1F', fontSize: 22, fontWeight: 300, marginTop: 4 }}>{d.title}</h2>
              </div>
              {d.names.map(n => <ProjectCard key={n} {...BY_NAME[n]} />)}
            </div>
          ))}

          {/* Destination */}
          <div style={{ backgroundColor: '#0F1B1F', borderRadius: 8, padding: '48px', textAlign: 'center', marginTop: 48 }}>
            <p style={{ color: 'rgba(216,171,105,0.6)', fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 16 }}>The Destination</p>
            <p style={{ color: '#F5F0E8', fontSize: 22, fontWeight: 300, lineHeight: 1.5, maxWidth: 500, margin: '0 auto 28px' }}>
              Every node in this ecosystem points to one place.
            </p>
            <a href="https://thefounded.app" target="_blank" rel="noopener noreferrer"
              style={{ backgroundColor: '#D8AB69', color: '#0F1B1F', padding: '16px 48px', borderRadius: 6, fontWeight: 700, fontSize: 14, textDecoration: 'none', display: 'inline-block' }}>
              The Founded →
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
