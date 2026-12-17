export const metadata = {
  alternates: { canonical: '/about' },
  title: 'About Stephen Thompson | The Founded Project',
  description: 'Stephen Thompson. Survivor-scholar-clinician. He builds governance infrastructure for the people institutions extract from.',
}

// ─── Ecosystem Node Card ───────────────────────────────────────────────────────
function NodeCard({ tag, name, desc, href, status, statusColor }) {
  const statusColors = {
    'Live': '#3D8B5E',
    'Forthcoming': '#C88A00',
    'In Progress': '#C88A00',
    'Complete': '#3D8B5E',
    'Building': '#C88A00',
  }
  const dotColor = statusColors[status] || '#888'

  return (
    <div style={{
      backgroundColor: '#FFFFFF',
      border: '1.5px solid rgba(15,27,31,0.09)',
      borderRadius: 8,
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      height: '100%',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
        <span style={{ color: '#D8AB69', fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', lineHeight: 1.4 }}>{tag}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: dotColor, display: 'inline-block' }} />
          <span style={{ color: dotColor, fontSize: 9, fontWeight: 700, letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>{status}</span>
        </span>
      </div>
      <p style={{ color: '#0F1B1F', fontSize: 14, fontWeight: 700, lineHeight: 1.3 }}>{name}</p>
      <p style={{ color: 'rgba(15,27,31,0.6)', fontSize: 12, lineHeight: 1.6, flexGrow: 1 }}>{desc}</p>
      {href && (
        <a
          href={href}
          target={href.startsWith('http') ? '_blank' : '_self'}
          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
          style={{
            color: '#0F1B1F',
            fontSize: 11,
            fontWeight: 700,
            textDecoration: 'none',
            borderBottom: '1px solid #D8AB69',
            paddingBottom: 1,
            width: 'fit-content',
            marginTop: 4,
          }}
        >
          Visit →
        </a>
      )}
    </div>
  )
}

// ─── Domain Section ────────────────────────────────────────────────────────────
function DomainSection({ eyebrow, title, nodes }) {
  return (
    <div style={{ marginBottom: 56 }}>
      <div style={{ borderBottom: '1px solid rgba(15,27,31,0.1)', paddingBottom: 12, marginBottom: 24 }}>
        <span style={{ color: '#D8AB69', fontSize: 9, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>{eyebrow}</span>
        <span style={{ color: '#0F1B1F', fontSize: 15, fontWeight: 700 }}>{title}</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
        {nodes.map(node => <NodeCard key={node.name} {...node} />)}
      </div>
    </div>
  )
}

export default function About() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#0F1B1F' }} className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <p style={{ color: '#D8AB69' }} className="text-sm font-semibold uppercase tracking-widest mb-4">About</p>
          <h1 className="text-white text-5xl font-light leading-tight mb-6">
            Stephen Thompson
          </h1>
          <p className="text-gray-400">Survivor · Scholar · Clinician · Builder</p>
        </div>
      </section>

      {/* ── BIO ──────────────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#F5F0E8' }} className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <div style={{ width: '60px', height: '2px', backgroundColor: '#D8AB69' }} className="mb-8" />

            <p style={{ color: '#0F1B1F' }} className="text-lg leading-relaxed mb-6">
              This work came from survival. It grew into a system. The destination is a life you govern on your own terms.
            </p>

            <p style={{ color: '#0F1B1F' }} className="text-lg leading-relaxed mb-6">
              The question Stephen Thompson has been answering his entire career: what changes when survivors get the same structural tools institutions use every day?
            </p>

            <p style={{ color: '#0F1B1F' }} className="text-lg leading-relaxed mb-6">
              He comes from three generations of healers. He trained in integrative medicine, Traditional Chinese Medicine, and chiropractic. But the clinical work was never the full answer. It was the entry point.
            </p>

            <p style={{ color: '#0F1B1F' }} className="text-lg leading-relaxed mb-6">
              He lived through conditions he never planned to live through. Over years, he stopped treating the surviving as backstory and started treating it as data. The data named one pattern across every domain. The people modern systems extract from have the least access to the governance tools that would protect them. Extraction sits at the center of the diagnosis, and the work begins by naming who benefits when a person cannot pay attention to their own life.
            </p>

            <p style={{ color: '#0F1B1F' }} className="text-lg leading-relaxed mb-6">
              So he built the answer. Books, platforms, civic tools, coaching frameworks, AI systems, and a personal governance app. The infrastructure exists for the people institutions extract from, who have rarely been given the same structural intelligence the institutions take for granted.
            </p>

            <p style={{ color: '#0F1B1F' }} className="text-lg leading-relaxed mb-6">
              He practices at Stockheart Whole Health. He consults with organizations on corporate wellness and AI readiness through GreyDoc Consulting. He publishes. He codes. He advocates for civic truth through RhetoricalPoints and GroundedVote.
            </p>

            <p style={{ color: '#0F1B1F' }} className="text-lg leading-relaxed">
              The throughline across all of it is a single conviction: survivors deserve the tools to govern. Survival is genius. The goal is to give that genius somewhere to go.
            </p>
          </div>

          <div>
            <div style={{ backgroundColor: '#0F1B1F' }} className="p-8 rounded-sm">
              <p style={{ color: '#D8AB69' }} className="text-xs font-semibold uppercase tracking-widest mb-4">Quick Links</p>
              <ul className="space-y-3">
                {[
                  { label: 'The Founded', href: 'https://thefounded.app' },
                  { label: 'Journey from the Edge', href: 'https://www.amazon.com/dp/B0GTXBZGJY' },
                  { label: 'GroundedVote', href: 'https://groundedvote.com' },
                  { label: 'RhetoricalPoints', href: 'https://rhetoricalpoints.com' },
                  { label: 'GreyDoc Consulting', href: 'https://greydocconsulting.com' },
                  { label: 'Founded Emerging', href: 'https://thefoundedemerging.app' },
                ].map((item) => (
                  <li key={item.label}>
                    <a href={item.href} {...(item.href.startsWith('/') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                      style={{ color: 'rgba(245,240,232,0.6)', textDecoration: 'none', fontSize: '13px', borderBottom: '1px solid rgba(216,171,105,0.2)', paddingBottom: '2px', display: 'inline-block' }}>
                      {item.label} →
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── FULL ECOSYSTEM MAP ───────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#FAFAF7' }} className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p style={{ color: '#D8AB69' }} className="text-sm font-semibold uppercase tracking-widest mb-3">The Full Ecosystem</p>
          <h2 style={{ color: '#0F1B1F' }} className="text-4xl font-light mb-4">Every node. One architecture.</h2>
          <p style={{ color: 'rgba(15,27,31,0.55)' }} className="text-lg max-w-2xl mb-16 leading-relaxed">
            Every project below is an attempt to answer the same question from a different angle: what changes when underserved people get the same structural intelligence institutions use every day?
          </p>

          <DomainSection
            eyebrow="Self-Governance"
            title="Setting your own direction, and keeping it."
            nodes={[
              { tag: 'Governance · Daily Ritual · Decision', name: 'The Founded', status: 'Live', desc: 'You\'re already governing your life. This gives you the structure to do it intentionally. Mission. Decisions. Continuity. Built around the life you\'re actually living.', href: 'https://thefounded.app' },
              { tag: 'Youth · Governance · Leadership', name: 'Founded Emerging', status: 'Live', desc: 'Human Enterprise Theory applied to emerging adults. Six modules teaching them the structural tools that school never gets to.', href: 'https://thefoundedemerging.app' },
              { tag: 'Learning · Foundations · AI', name: 'Founded Academy', status: 'Live', desc: 'Free lessons inside The Founded and Founded Emerging on money, work, relationships, civic life, and personal safety, written for anyone who was never taught them directly. AI Academy builds a personalized path on top.', href: 'https://thefounded.app' },
              { tag: 'Governance · Theory · Framework', name: 'Founded: Human Enterprise Theory', status: 'Forthcoming', desc: 'Reclaimed agency deserves somewhere to live. Human Enterprise Theory is the structure. Built for survivors ready to protect what they built.' },
              { tag: 'Coaching · Method · Practice', name: 'Thompson Coaching Method', status: 'In Progress', desc: 'The practitioner framework underneath the Founded apps. The manual is compiled and in active practice. The student edition and the certification course are in production now.' },
              { tag: 'Certification · Coaching · Clinicians', name: 'Practitioner Certification', status: 'In Progress', desc: 'The Thompson Coaching Method, taught to licensed clinicians as a live cohort and certified on recorded and documented work.', href: '/certification' },
            ]}
          />

          <DomainSection
            eyebrow="Health"
            title="Care and practice for the body that does the living."
            nodes={[
              { tag: 'Clinical · Integrative · Whole Person', name: 'Stockheart Whole Health', status: 'Live', desc: 'Integrative clinical practice in Minneapolis. Chiropractic, acupuncture, and whole-person health for patients in the community.' },
              { tag: 'Somatic · Clinical · Practitioner', name: 'P/AIRS Bodywork', status: 'Forthcoming', desc: 'A practitioner manual for daily somatic work. Touch. Conversation. Nervous system practice you can pick up between clients.' },
              { tag: 'Story Medicine · Integrative · Clinical', name: 'The Body Integrative', status: 'In Progress', desc: 'A translation of integrative medicine through the language of story rather than biomedical pathology. The book the clinic was waiting for.', href: '/books' },
              { tag: 'Movement · Qigong · Practice', name: 'Golden Eight', status: 'Forthcoming', desc: 'A ten-week live course in Baduanjin: eight slow movements, taught standing or seated by Stephen Thompson. The next cohort starts in early 2027.', href: '/golden-eight' },
              { tag: 'Reset · Structure · Accountability', name: 'Rooted Reset', status: 'Live', desc: 'A 21-day structured reset program. Daily worksheets, breathwork protocols, and community accountability. 21 days of rebuilding from the ground up.' },
              { tag: 'Memoir · Trauma · Reclamation', name: 'Journey from the Edge', status: 'Live', desc: 'The body learns to survive. This book honors those adaptations, names the cost, and walks the road back to choice. On Amazon now.', href: 'https://www.amazon.com/dp/B0GTXBZGJY' },
            ]}
          />

          <DomainSection
            eyebrow="Community"
            title="People to do the hard work alongside."
            nodes={[
              { tag: 'Community · Healing · Reclamation', name: 'Rooted Reclaimers', status: 'Live', desc: 'The community layer of the Thompson Ecosystem. Trauma-informed education, movement, breathwork, nutrition, and connection. Daily work, done together.', href: 'https://rootedreclaimers.com' },
              { tag: 'Retreat · Healing · Brotherhood', name: 'BLACC Retreats', status: 'Live', desc: 'Healing-centered retreat experiences for Black men and communities. Space. Brotherhood. Practice. The conditions reclamation needs.' },
            ]}
          />

          <DomainSection
            eyebrow="Work & Economy"
            title="Decisions and ownership where you earn a living."
            nodes={[
              { tag: 'Corporate Wellness · AI Training', name: 'GreyDoc Consulting', status: 'Live', desc: 'Clinician, author, and builder of systems for human reclamation. Corporate wellness, integrative health consulting, and responsible AI deployment for organizations.', href: 'https://greydocconsulting.com' },
              { tag: 'Method · Problem Solving · Facilitation', name: 'The Better Question', status: 'In Progress', desc: 'One method in three forms: a team game, a recursive problem-solving experience for executives, and a facilitation format for community decisions. Each round tests a problem for viability, then sustainability, then reproducibility, and closes on a question that rewrites it.' },
            ]}
          />

          <DomainSection
            eyebrow="Civics"
            title="A say in who governs, and how."
            nodes={[
              { tag: 'Civic · Democracy · Alignment', name: 'GroundedVote', status: 'Live', desc: 'Your vote should reflect what you actually believe. Honest, bias-audited questions show you which candidates match your values.', href: 'https://groundedvote.com' },
              { tag: 'Civic · Research · Measurement', name: 'Freedom Apex Index', status: 'In Progress', desc: 'A research program measuring how societies raise or lower the cost of becoming and staying an agent. It scores countries across six domains, from political liberty to environmental repair, and publishes its uncertainty alongside every score.' },
              { tag: 'Civic · History · Culture', name: 'A Republic Possessed: How White Supremacy and Its American Hosts', status: 'In Progress', desc: 'How white supremacy outlives its defeats. After each loss, its beneficiaries adapt and bend courts, legislatures, and other institutions back toward the same hierarchy.' },
              { tag: 'Civic · Community · Education', name: 'Youth AI Training', status: 'In Progress', desc: 'AI literacy training for young people. They\'ll grow up inside systems that tech founders, governments, and ad platforms are designing right now. They deserve the language to understand it and the skill to respond. Transitioning to nonprofit.' },
            ]}
          />

          <DomainSection
            eyebrow="Truth"
            title="Telling what’s real when it’s contested."
            nodes={[
              { tag: 'Civic Accountability · Speech Analysis', name: 'RhetoricalPoints', status: 'Live', desc: 'Public discourse runs on disorientation. Four AI models score political speech in real time. Hear what people are actually saying. Signal restored.', href: 'https://rhetoricalpoints.com' },
              { tag: 'Conversation · Media Literacy · Public', name: 'Consider Otherwise: Life Conversations', status: 'In Progress', desc: 'Conversations with the public about the questions The Founded Project asks, about politics, and about whatever the day put in front of all of us. Everybody gets time. When a claim comes up that we can check, RhetoricalPoints checks it live, and the standard is the same for the host\u2019s claims as for yours. When a conversation needs more structure, it moves to the debate room.' },
              { tag: 'Civic Agency · AI · Media Literacy', name: 'Rhetorical Points: Bot vs Bot', status: 'In Progress', desc: 'Two AI models take opposite sides of a real question and talk it out while the RhetoricalPoints engine scores both of them live. Watch where each one stretches, dodges, or wins the point. Notice which one you believed before the scores came up. That gap is the whole lesson.' },
              { tag: 'Fiction · Power · Identity', name: 'The Manufactured Knight', status: 'In Progress', desc: 'Julian Virelli has been the city\u2019s vigilante folk hero since he was twenty-one, inside a world his parents built for him, where every villain is an actor and every rescue is placed in the news. Book One is drafted.', href: '/books' },
            ]}
          />

          {/* Destination callout */}
          <div style={{ backgroundColor: '#0F1B1F', borderRadius: 12, padding: '40px 48px', textAlign: 'center', marginTop: 16 }}>
            <p style={{ color: 'rgba(216,171,105,0.6)', fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 16 }}>The Destination</p>
            <p style={{ color: '#F5F0E8', fontSize: 20, fontWeight: 300, lineHeight: 1.5, maxWidth: 560, margin: '0 auto 28px' }}>
              Every node in this ecosystem points to one place. Where reclaimed agency becomes personal governance.
            </p>
            <a href="https://thefounded.app" target="_blank" rel="noopener noreferrer"
              style={{ backgroundColor: '#D8AB69', color: '#0F1B1F', padding: '14px 40px', borderRadius: 6, fontWeight: 700, fontSize: 14, textDecoration: 'none', display: 'inline-block' }}>
              The Founded →
            </a>
          </div>
        </div>
      </section>

      {/* ── THE ARC ───────────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#F5F0E8' }} className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p style={{ color: '#D8AB69' }} className="text-sm font-semibold uppercase tracking-widest mb-4">The Thompson Ecosystem</p>
          <h2 style={{ color: '#0F1B1F' }} className="text-3xl font-light mb-4">One question. Many answers.</h2>
          <p style={{ color: '#0F1B1F' }} className="text-lg opacity-60 max-w-2xl mb-12">
            Every project in this ecosystem is an attempt to answer the same question from a different angle: what changes when underserved people get the same structural intelligence institutions use every day?
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                theme: 'Name the survival.',
                name: 'Journey from the Edge',
                desc: 'The body learns to survive. This book names those patterns, honors them as the intelligence they are, and begins the walk back to choice.',
                link: { label: 'Buy on Amazon', href: 'https://www.amazon.com/dp/B0GTXBZGJY' },
              },
              {
                theme: 'Find your people.',
                name: 'Rooted Reclaimers',
                desc: 'The community layer. Trauma-informed education, movement, breathwork, nutrition, and connection. Daily work, done together.',
                link: null,
              },
              {
                theme: 'Build the governance.',
                name: 'The Founded',
                desc: 'You\'re already governing your life. This gives you the structure to do it intentionally. The destination for every node in this ecosystem.',
                link: { label: 'The Founded', href: 'https://thefounded.app' },
              },
            ].map((layer) => (
              <div key={layer.name} className="border-t-2 pt-6" style={{ borderColor: '#D8AB69' }}>
                <p style={{ color: '#D8AB69' }} className="text-xs font-semibold uppercase tracking-wider mb-2">{layer.theme}</p>
                <h3 style={{ color: '#0F1B1F' }} className="text-lg font-semibold mb-4">{layer.name}</h3>
                <p style={{ color: '#0F1B1F' }} className="text-sm leading-relaxed opacity-70 mb-4">{layer.desc}</p>
                {layer.link && (
                  <a href={layer.link.href} target="_blank" rel="noopener noreferrer"
                    style={{ color: '#0F1B1F', fontSize: '12px', fontWeight: 700, textDecoration: 'none', borderBottom: '1px solid #D8AB69', paddingBottom: '1px' }}>
                    {layer.link.label} →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#0F1B1F' }} className="py-20 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-white text-2xl font-light mb-2">Connect with the work.</h2>
            <p className="text-gray-400 text-sm">Publishers, media, speaking invitations, clinical inquiries, and partnership conversations welcome.</p>
          </div>
          <div className="flex gap-4 flex-wrap">
            <a href="/speaking" style={{ backgroundColor: '#D8AB69', color: '#0F1B1F' }} className="px-6 py-3 text-sm font-semibold rounded hover:opacity-90 transition-opacity">
              Speaking
            </a>
            <a href="https://greydocconsulting.com" target="_blank" rel="noopener noreferrer"
              style={{ border: '1px solid rgba(216,171,105,0.4)', color: '#D8AB69' }}
              className="px-6 py-3 text-sm font-semibold rounded hover:bg-white/5 transition-colors">
              GreyDoc Consulting
            </a>
            <a href="/contact" style={{ border: '1px solid #D8AB69', color: '#D8AB69' }} className="px-6 py-3 text-sm font-semibold rounded hover:bg-white/5 transition-colors">
              Contact
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
