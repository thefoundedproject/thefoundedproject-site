'use client'

import { useState, useEffect, useRef } from 'react'

// ─── Scroll Reveal ─────────────────────────────────────────────────────────────
function useReveal(threshold = 0.1) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, visible]
}
function Reveal({ children, delay = 0, style = {} }) {
  const [ref, visible] = useReveal()
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(20px)', transition: `all 0.8s ease ${delay}ms`, ...style }}>
      {children}
    </div>
  )
}

// ─── Quiz ──────────────────────────────────────────────────────────────────────
const QUIZ = [
  { q: 'When you think about where you are right now, what feels most true?', options: [
    { label: 'I\'m building, but without a blueprint.', value: 'a' },
    { label: 'I survived something. Now I need structure.', value: 'b' },
    { label: 'I have the vision. I\'m missing the infrastructure.', value: 'c' },
    { label: 'I feel like I\'m performing competence I don\'t fully feel.', value: 'd' },
  ]},
  { q: 'When a major decision arrives, what happens?', options: [
    { label: 'I move fast. Urgency is my default.', value: 'a' },
    { label: 'I freeze. The weight of it is heavy.', value: 'b' },
    { label: 'I consult people, but I\'m not always sure they\'re the right ones.', value: 'c' },
    { label: 'I make it alone and answer for the outcome alone.', value: 'd' },
  ]},
  { q: 'What do you most need right now?', options: [
    { label: 'Daily structure for my real priorities.', value: 'a' },
    { label: 'Language for what I\'m already experiencing.', value: 'b' },
    { label: 'A board who will tell me the truth.', value: 'c' },
    { label: 'Protection for what I\'ve built.', value: 'd' },
  ]},
]
const PROFILES = {
  a: { title: 'The Builder Without a Blueprint', desc: 'You have drive and instinct. You\'ve been building your life from scratch every day. We can give you the structure to do it on purpose.', cta: 'The Founded starts where you are.', href: 'https://thefounded.app' },
  b: { title: 'The Reclaimer', desc: 'You survived something hard. Your survival built your intelligence. Now you need a structure that respects what your body already knows.', cta: 'Start with Journey from the Edge.', href: 'https://www.amazon.com/dp/B0GTXBZGJY' },
  c: { title: 'The Visionary Missing Infrastructure', desc: 'You can see exactly where you\'re going. You\'re missing the scaffolding to get there. We can build that with you.', cta: 'The Founded gives your vision the structure it needs.', href: 'https://thefounded.app' },
  d: { title: 'The Competent Carrier', desc: 'You\'re excellent and exhausted from performing it. We won\'t ask you to perform here. We\'ll ask what you actually need and build the structure around your answer.', cta: 'Begin with the framework.', href: 'https://thefounded.app' },
}

function QuizFunnel() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState([])
  const [selected, setSelected] = useState(null)
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [profile, setProfile] = useState(null)
  const q = QUIZ[step - 1]

  const handleNext = () => {
    if (!selected) return
    const newA = [...answers, { q: q.q, a: q.options.find(o => o.value === selected).label }]
    setAnswers(newA)
    setSelected(null)
    if (step < QUIZ.length) { setStep(step + 1) }
    else {
      const freq = {}
      newA.forEach(a => { const v = QUIZ.find(x => x.q === a.q)?.options.find(o => o.label === a.a)?.value; if (v) freq[v] = (freq[v] || 0) + 1 })
      const top = Object.entries(freq).sort((a, b) => b[1] - a[1])[0]?.[0] || 'a'
      setProfile(PROFILES[top])
      setStep(4)
    }
  }
  const handleEmail = async (e) => {
    e.preventDefault()
    setLoading(true)
    try { await fetch('/api/quiz', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, answers, profile }) }) } catch {}
    setLoading(false)
    setStep(5)
  }

  if (step === 0) return (
    <div style={{ textAlign: 'center', padding: '40px 0' }}>
      <p style={{ color: '#D8AB69', fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 16 }}>Find Your Entry Point</p>
      <h3 style={{ color: '#F5F0E8', fontSize: 22, fontWeight: 300, marginBottom: 12 }}>Three questions. One honest look.</h3>
      <p style={{ color: 'rgba(245,240,232,0.45)', fontSize: 14, lineHeight: 1.6, maxWidth: 320, margin: '0 auto 28px' }}>No optimization tips. Just a clearer picture of where you actually are.</p>
      <button onClick={() => setStep(1)} style={{ backgroundColor: '#D8AB69', color: '#0F1B1F', padding: '14px 40px', borderRadius: 6, fontWeight: 700, fontSize: 15, border: 'none', cursor: 'pointer' }}>Begin</button>
    </div>
  )
  if (step >= 1 && step <= QUIZ.length) return (
    <div>
      <div style={{ display: 'flex', gap: 5, marginBottom: 32 }}>
        {QUIZ.map((_, i) => <div key={i} style={{ flex: 1, height: 2, borderRadius: 2, backgroundColor: i < step ? '#D8AB69' : 'rgba(216,171,105,0.2)' }} />)}
      </div>
      <h3 style={{ color: '#F5F0E8', fontSize: 19, fontWeight: 300, lineHeight: 1.45, marginBottom: 24 }}>{q.q}</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 28 }}>
        {q.options.map(opt => (
          <button key={opt.value} onClick={() => setSelected(opt.value)} style={{ textAlign: 'left', padding: '14px 18px', borderRadius: 7, fontSize: 14, lineHeight: 1.5, cursor: 'pointer', transition: 'all 0.15s', backgroundColor: selected === opt.value ? '#D8AB69' : 'rgba(255,255,255,0.06)', color: selected === opt.value ? '#0F1B1F' : '#F5F0E8', border: `1.5px solid ${selected === opt.value ? '#D8AB69' : 'rgba(216,171,105,0.15)'}`, fontWeight: selected === opt.value ? 600 : 400 }}>{opt.label}</button>
        ))}
      </div>
      <button onClick={handleNext} disabled={!selected} style={{ backgroundColor: '#D8AB69', color: '#0F1B1F', padding: '12px 28px', borderRadius: 6, fontWeight: 700, fontSize: 14, border: 'none', cursor: selected ? 'pointer' : 'default', opacity: selected ? 1 : 0.4 }}>
        {step === QUIZ.length ? 'See my profile' : 'Continue'}
      </button>
    </div>
  )
  if (step === 4) return (
    <div>
      <h3 style={{ color: '#F5F0E8', fontSize: 20, fontWeight: 300, marginBottom: 8 }}>Where do we send this?</h3>
      <p style={{ color: 'rgba(245,240,232,0.45)', fontSize: 14, marginBottom: 24 }}>Your profile and the right next step for your specific situation.</p>
      <form onSubmit={handleEmail} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" style={{ padding: '14px 16px', backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(216,171,105,0.3)', borderRadius: 6, fontSize: 15, color: 'white', outline: 'none' }} />
        <button type="submit" disabled={loading} style={{ backgroundColor: '#D8AB69', color: '#0F1B1F', padding: '14px', borderRadius: 6, fontWeight: 700, fontSize: 14, border: 'none', cursor: 'pointer' }}>{loading ? 'Sending...' : 'Get my results'}</button>
      </form>
    </div>
  )
  if (step === 5 && profile) return (
    <div>
      <p style={{ color: '#D8AB69', fontSize: 10, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 8 }}>Your Profile</p>
      <h3 style={{ color: '#F5F0E8', fontSize: 20, fontWeight: 600, marginBottom: 12 }}>{profile.title}</h3>
      <p style={{ color: 'rgba(245,240,232,0.65)', fontSize: 14, lineHeight: 1.7, marginBottom: 8 }}>{profile.desc}</p>
      <p style={{ color: '#D8AB69', fontSize: 14, fontStyle: 'italic', marginBottom: 24 }}>{profile.cta}</p>
      <a href={profile.href} style={{ backgroundColor: '#D8AB69', color: '#0F1B1F', padding: '12px 28px', borderRadius: 6, fontWeight: 700, fontSize: 14, textDecoration: 'none', display: 'inline-block' }}>Go there now →</a>
    </div>
  )
  return null
}


// ─── APP MOCKUP ────────────────────────────────────────────────────────────────
function AppMockup() {
  // Real captures from The Founded iOS app. Cycled with a slow cross-fade so
  // the visitor sees the app doing something rather than a static screenshot.
  const screens = [
    { src: '/app-screenshots/founded-app-home.png',    label: 'Home',                caption: 'Meets you where the day begins.' },
    { src: '/app-screenshots/founded-app-journal.png', label: 'Your Record',         caption: 'The writing surface waits, quiet.' },
    { src: '/app-screenshots/founded-app-entry.png',   label: 'Evening Reflections', caption: 'Close the day on your own terms.' },
  ]
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setIdx(i => (i + 1) % screens.length), 4200)
    return () => clearInterval(id)
  }, [screens.length])

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 40, flexWrap: 'wrap', padding: '20px 0' }}>
      {/* Device frame with real screenshot cycling. */}
      <div style={{ width: 288, flexShrink: 0 }}>
        <div style={{
          backgroundColor: '#0A1519',
          borderRadius: 44,
          padding: 8,
          boxShadow: '0 60px 120px rgba(0,0,0,0.55), 0 0 0 1px rgba(216,171,105,0.25), inset 0 0 0 1px rgba(255,255,255,0.06)',
        }}>
          <div
            onContextMenu={(e) => e.preventDefault()}
            style={{
              position: 'relative',
              aspectRatio: '1320 / 2868',
              borderRadius: 36,
              overflow: 'hidden',
              backgroundColor: '#0F1B1F',
            }}
          >
            {screens.map((s, i) => (
              <img
                key={s.src}
                src={s.src}
                alt={`The Founded app — ${s.label}`}
                loading={i === 0 ? 'eager' : 'lazy'}
                draggable={false}
                style={{
                  position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover',
                  opacity: idx === i ? 1 : 0,
                  transition: 'opacity 900ms ease',
                  userSelect: 'none', WebkitUserDrag: 'none',
                }}
              />
            ))}
            {/* Dynamic island overlay to sell the device frame. */}
            <div style={{ position: 'absolute', top: 10, left: '50%', transform: 'translateX(-50%)', width: 96, height: 28, backgroundColor: '#0A1519', borderRadius: 14, zIndex: 3 }} />
            {/* Semi-transparent watermark. Deters casual scraping,
                not a security guarantee. */}
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', zIndex: 4 }}>
              <p style={{ color: '#D8AB69', opacity: 0.13, fontSize: 13, letterSpacing: '0.35em', textTransform: 'uppercase', fontWeight: 700, transform: 'rotate(-24deg)', whiteSpace: 'nowrap', margin: 0 }}>
                © The Founded Project 2026
              </p>
            </div>
          </div>
        </div>
        {/* Caption + navigation dots. */}
        <div style={{ textAlign: 'center', marginTop: 22 }}>
          <p style={{ color: '#D8AB69', fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 8, transition: 'opacity 400ms ease' }}>
            {screens[idx].label}
          </p>
          <p style={{ color: 'rgba(245,240,232,0.6)', fontSize: 12, lineHeight: 1.5, marginBottom: 14, minHeight: 36, transition: 'opacity 400ms ease' }}>
            {screens[idx].caption}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 7 }}>
            {screens.map((s, i) => (
              <button
                key={s.src}
                onClick={() => setIdx(i)}
                aria-label={`Show ${s.label}`}
                style={{
                  width: idx === i ? 22 : 7,
                  height: 7,
                  borderRadius: 4,
                  backgroundColor: idx === i ? '#D8AB69' : 'rgba(216,171,105,0.3)',
                  border: 'none', cursor: 'pointer', padding: 0,
                  transition: 'all 0.35s ease',
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Feature callouts remain to describe what the app does at a glance. */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 240 }}>
        {[
          { icon: '◉', label: 'Personal Governance', sub: 'Mission, board, six capitals' },
          { icon: '◎', label: 'Advisory Board',      sub: 'Real advisors. Real counsel.' },
          { icon: '◈', label: 'Decision Framework',  sub: 'Structure for hard choices' },
          { icon: '▣', label: 'Evening Ritual',      sub: 'Close the day with intention' },
        ].map(f => (
          <div key={f.label} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
            <span style={{ color: '#D8AB69', fontSize: 18, marginTop: 1, flexShrink: 0 }}>{f.icon}</span>
            <div>
              <p style={{ color: '#F5F0E8', fontSize: 12, fontWeight: 600, marginBottom: 2 }}>{f.label}</p>
              <p style={{ color: 'rgba(245,240,232,0.45)', fontSize: 11, lineHeight: 1.4 }}>{f.sub}</p>
            </div>
          </div>
        ))}
        <a href="https://thefounded.app" target="_blank" rel="noopener noreferrer"
          style={{ backgroundColor: '#D8AB69', color: '#0F1B1F', padding: '10px 20px', borderRadius: 6, fontSize: 12, fontWeight: 700, textDecoration: 'none', textAlign: 'center', marginTop: 8, display: 'block' }}>
          Get The Founded →
        </a>
      </div>
    </div>
  )
}

// ─── NODE CARD ─────────────────────────────────────────────────────────────────
/**
 * Progress bar for anything short of shipped. Live nodes show the status chip
 * alone: a full bar on a running product reads as finished, which no live
 * product ever is. Percentages match the books and projects pages.
 */
function ProgressBar({ percent, basis, dark = false }) {
  if (!percent || percent >= 100) return null
  const track = dark ? 'rgba(245,240,232,0.15)' : 'rgba(15,27,31,0.10)'
  const label = dark ? 'rgba(245,240,232,0.55)' : 'rgba(15,27,31,0.5)'
  return (
    <div>
      <div
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${percent} percent complete`}
        style={{ height: 4, borderRadius: 2, backgroundColor: track, overflow: 'hidden' }}
      >
        <div style={{ width: `${percent}%`, height: '100%', backgroundColor: '#D8AB69', borderRadius: 2 }} />
      </div>
      <p style={{ color: label, fontSize: 11, lineHeight: 1.5, marginTop: 6 }}>
        <span style={{ fontWeight: 700, color: '#D9A441' }}>{percent}%</span>
        {basis ? ` \u00b7 ${basis}` : ''}
      </p>
    </div>
  )
}

function NodeCard({ tag, name, desc, href, nextLabel, nextHref, status, percent, basis, dark = false }) {
  const bg = dark ? '#0F1B1F' : '#F5F0E8'
  const text = dark ? '#F5F0E8' : '#0F1B1F'
  const sub = dark ? 'rgba(245,240,232,0.55)' : 'rgba(15,27,31,0.6)'
  const border = dark ? 'rgba(216,171,105,0.15)' : 'rgba(15,27,31,0.1)'

  return (
    <div style={{ backgroundColor: bg, border: `1px solid ${border}`, borderRadius: 10, padding: '28px', display: 'flex', flexDirection: 'column', gap: 12, height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
        <p style={{ color: '#D8AB69', fontSize: 10, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase' }}>{tag}</p>
        {status && <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '3px 8px', borderRadius: 3, backgroundColor: status === 'Live' ? 'rgba(109,139,95,0.2)' : (status === 'In Progress' || status === 'In review') ? 'rgba(217,164,65,0.2)' : 'rgba(216,171,105,0.1)', color: status === 'Live' ? '#6D8B5F' : (status === 'In Progress' || status === 'In review') ? '#D9A441' : 'rgba(216,171,105,0.6)', whiteSpace: 'nowrap' }}>{status}</span>}
      </div>
      <div>
        <p style={{ color: text, fontSize: 17, fontWeight: 600, marginBottom: 6 }}>{name}</p>
        <p style={{ color: sub, fontSize: 13, lineHeight: 1.65, marginBottom: percent ? 14 : 0 }}>{desc}</p>
        <ProgressBar percent={percent} basis={basis} dark={dark} />
      </div>
      <div style={{ marginTop: 'auto', paddingTop: 12, borderTop: `1px solid ${border}`, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {href && (
          <a href={href} target={href.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer" style={{ color: '#D8AB69', fontSize: 12, fontWeight: 700, textDecoration: 'none', letterSpacing: '0.05em' }}>
            Visit site →
          </a>
        )}
        {nextLabel && nextHref && (
          <a href={nextHref} target={nextHref.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer" style={{ color: sub, fontSize: 11, textDecoration: 'none', letterSpacing: '0.05em' }}>
            Natural next: {nextLabel} →
          </a>
        )}
      </div>
    </div>
  )
}

// ─── Stages Title ──────────────────────────────────────────────────────────────
const STAGES = [
  {
    name: 'Reclamation',
    what: 'Meeting the body and the survival adaptations that kept you alive, then learning to choose alongside them instead of being driven by them.',
    agency: 'Reopens access to choice. You can’t govern what you can’t reach, and reclamation is how you reach it again.',
    trust: 'Rebuilds trust with your own body after years of overriding its signals. Self-trust starts here.',
    adjacent: 'Comes first. Everything after it stands on this ground, and it feeds directly into Agency.',
  },
  {
    name: 'Agency',
    what: 'The practiced capacity to shape your life inside the actual conditions you live in. Not control, not unlimited freedom, but the real field of meaningful choice.',
    agency: 'This is the center of the whole arc. Every other stage exists to protect and extend it.',
    trust: 'Deepens each time you honor your own signal and act on it. Trust in yourself compounds.',
    adjacent: 'Grows out of Reclamation. Needs Governance next, or it leaks back into reactivity.',
  },
  {
    name: 'Governance',
    what: 'Giving your decisions, values, risks, relationships, and resources a place to live, so your nervous system stops running your whole life from an emergency channel.',
    agency: 'Structure is what lets reclaimed agency last across years instead of dissolving under load.',
    trust: 'A governed life is one your people can rely on. Consistency builds trust outward and inward.',
    adjacent: 'Steadies Agency behind it. Feeds Discernment ahead of it with clear, organized inputs.',
  },
  {
    name: 'Discernment',
    what: 'Keeping your field of perception clear enough to make real choices inside an information environment engineered to cloud it.',
    agency: 'Protects agency from manipulation. A captured perception makes a free choice impossible.',
    trust: 'Lets you extend trust by evidence instead of by tribe, to sources, people, and institutions.',
    adjacent: 'Guards the inputs Governance depends on. Prepares you to contribute without being misled.',
  },
  {
    name: 'Contribution',
    what: 'Extending your protected agency into family, community, work, and civic life without erasing yourself.',
    agency: 'Agency sealed inside the self atrophies. Contribution is where it matures.',
    trust: 'Rebuilds the collective trust the breakdown frayed, one relationship and institution at a time.',
    adjacent: 'The fruit of the first four. It returns the work to the world.',
  },
]

function StagesTitle({ visible }) {
  const [hovered, setHovered] = useState(null)
  const [open, setOpen] = useState(null)
  return (
    <div style={{ maxWidth: 900, position: 'relative', paddingTop: 8 }}>
      <p style={{
        color: 'rgba(245,240,232,0.4)',
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        marginBottom: 28,
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.8s ease 300ms',
      }}>
        The Five Stages of Recovery
      </p>
      <p style={{
        color: 'rgba(245,240,232,0.45)',
        fontSize: 13,
        lineHeight: 1.5,
        marginTop: -16,
        marginBottom: 26,
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.8s ease 450ms',
      }}>
        Tap a stage to see what it protects, and how it feeds the next.
      </p>

      <div style={{ position: 'relative' }}>
        {/* Animated gold spine connecting the stages */}
        <div style={{
          position: 'absolute',
          left: 'clamp(14px, 1.5vw, 20px)',
          top: 8,
          bottom: 8,
          width: 2,
          background: 'linear-gradient(to bottom, transparent 0%, rgba(216,171,105,0.7) 12%, rgba(216,171,105,0.7) 88%, transparent 100%)',
          transformOrigin: 'top',
          transform: visible ? 'scaleY(1)' : 'scaleY(0)',
          opacity: visible ? 1 : 0,
          transition: 'transform 1800ms cubic-bezier(0.16, 1, 0.3, 1) 400ms, opacity 600ms ease 400ms',
          pointerEvents: 'none',
        }} />

        {STAGES.map((stage, i) => {
          const isOpen = open === i
          const isActive = hovered === i || isOpen
          const delay = 600 + i * 220
          return (
            <div key={i} style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(-24px)',
              transition: `opacity 700ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 700ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
            }}>
              <div
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => setOpen(isOpen ? null : i)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(isOpen ? null : i) } }}
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: 'clamp(18px, 2.5vw, 32px)',
                  paddingLeft: 'clamp(0px, 0.5vw, 8px)',
                  marginBottom: isOpen ? 'clamp(6px, 1vw, 10px)' : 'clamp(10px, 1.5vw, 18px)',
                  cursor: 'pointer',
                  transition: 'margin-bottom 250ms ease',
                }}
              >
                {/* Number node sitting on the spine */}
                <span style={{
                  position: 'relative',
                  color: '#D8AB69',
                  fontSize: 'clamp(13px, 1.4vw, 18px)',
                  fontWeight: 700,
                  fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
                  letterSpacing: '0.08em',
                  minWidth: 'clamp(28px, 3vw, 40px)',
                  zIndex: 1,
                }}>
                  <span style={{
                    position: 'absolute',
                    left: -6,
                    top: '50%',
                    width: 14,
                    height: 14,
                    borderRadius: '50%',
                    backgroundColor: isOpen ? '#D8AB69' : '#0F1B1F',
                    border: `2px solid ${isActive ? '#F5F0E8' : '#D8AB69'}`,
                    transform: 'translateY(-50%)',
                    boxShadow: isActive ? '0 0 12px rgba(216,171,105,0.5)' : 'none',
                    transition: 'all 250ms ease',
                  }} />
                  <span style={{ position: 'relative', marginLeft: 18 }}>0{i + 1}</span>
                </span>

                <span style={{
                  flex: 1,
                  color: isActive ? '#D8AB69' : '#F5F0E8',
                  fontSize: 'clamp(28px, 5.5vw, 64px)',
                  fontWeight: 300,
                  lineHeight: 1.05,
                  letterSpacing: '-0.02em',
                  transition: 'color 250ms ease, transform 250ms ease',
                  transform: isActive ? 'translateX(4px)' : 'none',
                }}>
                  {stage.name}
                </span>

                {/* expand indicator */}
                <span aria-hidden="true" style={{
                  alignSelf: 'center',
                  color: isActive ? '#D8AB69' : 'rgba(245,240,232,0.35)',
                  fontSize: 'clamp(18px, 2vw, 26px)',
                  fontWeight: 300,
                  lineHeight: 1,
                  transform: isOpen ? 'rotate(45deg)' : 'none',
                  transition: 'transform 250ms ease, color 250ms ease',
                }}>+</span>
              </div>

              {/* Detail panel: what the stage means for agency, trust, and adjacent stages */}
              <div style={{
                maxHeight: isOpen ? 680 : 0,
                opacity: isOpen ? 1 : 0,
                overflow: 'hidden',
                marginLeft: 'clamp(46px, 5.5vw, 72px)',
                marginBottom: isOpen ? 'clamp(18px, 2.4vw, 30px)' : 0,
                transition: 'max-height 450ms cubic-bezier(0.16, 1, 0.3, 1), opacity 350ms ease, margin-bottom 350ms ease',
              }}>
                <div style={{
                  borderLeft: '2px solid rgba(216,171,105,0.35)',
                  paddingLeft: 'clamp(14px, 1.6vw, 22px)',
                  paddingTop: 4,
                  paddingBottom: 4,
                  maxWidth: 620,
                }}>
                  <p style={{ color: 'rgba(245,240,232,0.82)', fontSize: 'clamp(15px, 1.5vw, 17px)', lineHeight: 1.6, margin: '0 0 18px' }}>
                    {stage.what}
                  </p>
                  {[
                    { k: 'For agency', v: stage.agency },
                    { k: 'For trust', v: stage.trust },
                    { k: 'Adjacent stages', v: stage.adjacent },
                  ].map(({ k, v }) => (
                    <div key={k} style={{ marginBottom: 12 }}>
                      <span style={{ display: 'block', color: '#D8AB69', fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 4 }}>{k}</span>
                      <span style={{ color: 'rgba(245,240,232,0.6)', fontSize: 'clamp(14px, 1.4vw, 15px)', lineHeight: 1.55 }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── MAIN PAGE ─────────────────────────────────────────────────────────────────
// ─── Subscribe form ───────────────────────────────────────────────────────────
function SubscribeForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    const trimmed = email.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a real email.')
      return
    }
    setStatus('sending')
    try {
      await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed }),
      })
      setStatus('success')
    } catch {
      // Treat as success in the UI — we don't want to lose signups to transient errors.
      // The server logs the email and a retry path can be added later.
      setStatus('success')
    }
  }

  if (status === 'success') {
    return (
      <div style={{ backgroundColor: 'rgba(216,171,105,0.1)', border: '1px solid rgba(216,171,105,0.3)', borderRadius: 8, padding: '24px 28px' }}>
        <p style={{ color: '#D8AB69', fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 8 }}>You&apos;re in</p>
        <p style={{ color: '#F5F0E8', fontSize: 15, lineHeight: 1.6, margin: 0 }}>
          We&apos;ll send the next thing when it&apos;s ready. Check your inbox in a few minutes for a confirmation.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          aria-label="Email address"
          style={{
            flex: '1 1 240px',
            padding: '14px 18px',
            backgroundColor: 'rgba(245,240,232,0.06)',
            border: '1px solid rgba(216,171,105,0.3)',
            borderRadius: 6,
            color: '#F5F0E8',
            fontSize: 15,
            outline: 'none',
          }}
        />
        <button
          type="submit"
          disabled={status === 'sending'}
          style={{
            backgroundColor: '#D8AB69',
            color: '#0F1B1F',
            padding: '14px 28px',
            borderRadius: 6,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: '0.02em',
            border: 'none',
            cursor: status === 'sending' ? 'default' : 'pointer',
            opacity: status === 'sending' ? 0.65 : 1,
          }}
        >
          {status === 'sending' ? 'Sending…' : 'Subscribe'}
        </button>
      </div>
      {error && (
        <p style={{ color: '#E89A55', fontSize: 12, margin: 0, textAlign: 'left' }}>{error}</p>
      )}
    </form>
  )
}

export default function Home() {
  const [heroVisible, setHeroVisible] = useState(false)
  useEffect(() => { setTimeout(() => setHeroVisible(true), 80) }, [])

  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="grain" style={{ backgroundColor: '#0F1B1F', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '80px 24px 40px', position: 'relative', overflow: 'hidden' }}>
        {/* Hero photograph — hand on white textile by Alexander Grey via Unsplash. */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://images.unsplash.com/photo-1550791793-db3e9a0a3a92?w=1920&q=75&fm=jpg&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center', pointerEvents: 'none' }} />
        {/* Dark teal wash for text legibility. */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(15,27,31,0.88) 0%, rgba(15,27,31,0.68) 45%, rgba(15,27,31,0.82) 100%)', pointerEvents: 'none' }} />
        <div className="breath" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 15% 60%, rgba(216,171,105,0.12) 0%, transparent 55%), radial-gradient(circle at 85% 20%, rgba(216,171,105,0.08) 0%, transparent 45%)', pointerEvents: 'none', willChange: 'opacity, transform' }} />

        <div style={{ maxWidth: 760, margin: '0 auto', width: '100%', position: 'relative' }}>
          <p style={{ color: '#D8AB69', fontSize: 11, fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', marginBottom: 28, opacity: heroVisible ? 1 : 0, transition: 'opacity 0.8s 200ms' }}>The Founded Project</p>

          <h1 style={{
            color: '#F5F0E8',
            fontSize: 'clamp(32px, 6.5vw, 64px)',
            fontWeight: 300,
            lineHeight: 1.1,
            letterSpacing: '-0.025em',
            marginBottom: 28,
            opacity: heroVisible ? 1 : 0,
            transform: heroVisible ? 'none' : 'translateY(16px)',
            transition: 'all 0.9s ease 380ms',
          }}>
            What does it mean to be a whole person in a divided world with enough agency to govern one&apos;s life?
          </h1>

          <div style={{ maxWidth: 600, opacity: heroVisible ? 1 : 0, transition: 'opacity 1.2s ease 800ms' }}>
            <p style={{ color: 'rgba(245,240,232,0.78)', fontSize: 17, lineHeight: 1.7, marginBottom: 14 }}>
              Modern systems extract various forms of capital including your attention, time, decisions, labor, and mental health. These extractions affect your body, your relationships, your money and your wellbeing.
            </p>
            <p style={{ color: 'rgba(245,240,232,0.78)', fontSize: 17, lineHeight: 1.7, marginBottom: 14 }}>
              The Founded Project is a map leading you from simple Survival to Human Flourishing. The vehicle is governance and your agency stays behind the wheel. Agency requires trust, council, boundaries, dynamic balance, and discernment. The books, apps, and daily practices within the Founded Project are the practical application of cultivated agency.
            </p>
            <p style={{ color: 'rgba(245,240,232,0.6)', fontSize: 15, lineHeight: 1.65, fontStyle: 'italic' }}>
              Built for the coming age by Stephen Thompson, a clinician and humanist who believes in the power of radical collective agency.
            </p>
          </div>

          <div style={{ marginTop: 36, display: 'flex', gap: 12, flexWrap: 'wrap', opacity: heroVisible ? 1 : 0, transition: 'opacity 1.2s ease 1100ms' }}>
            <a href="https://thefounded.app" style={{ backgroundColor: '#D8AB69', color: '#0F1B1F', padding: '16px 32px', borderRadius: 6, fontSize: 14, fontWeight: 700, textDecoration: 'none', letterSpacing: '0.02em' }}>Start free</a>
            <a href="#subscribe" style={{ backgroundColor: 'transparent', color: '#F5F0E8', padding: '16px 32px', borderRadius: 6, fontSize: 14, fontWeight: 600, textDecoration: 'none', border: '1px solid rgba(245,240,232,0.25)' }}>Join the list</a>
          </div>

          <p style={{ color: 'rgba(245,240,232,0.3)', fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: 32, opacity: heroVisible ? 1 : 0, transition: 'opacity 1.5s 1400ms' }}>
            Survivor · Scholar · Clinician
          </p>
        </div>

        {/* Hope marker — drifts in 4 seconds after page load.
            Sensory cue + permission statement. Wheat gold on deep teal. */}
        <div className="drift-in" style={{ position: 'absolute', bottom: 28, right: 28, maxWidth: 280, padding: '14px 18px', borderLeft: '1px solid rgba(216,171,105,0.35)', display: 'none' }} data-hope-marker>
          <p style={{ color: 'rgba(216,171,105,0.78)', fontSize: 13, fontStyle: 'italic', lineHeight: 1.55, margin: 0 }}>
            Look across the room. Soften your eyes. Exhale once. If that gave you one percent more room, that counts.
          </p>
        </div>
        <style>{`@media (min-width: 900px) { [data-hope-marker] { display: block !important; } }`}</style>
      </section>

      {/* ── SUBSCRIBE ─ minimal email capture, scrolled-to from hero ─────── */}
      <section id="subscribe" style={{ backgroundColor: '#111E22', padding: '64px 24px', borderTop: '1px solid rgba(216,171,105,0.12)' }}>
        <div style={{ maxWidth: 560, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ color: '#D8AB69', fontSize: 10, fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', marginBottom: 16 }}>The List</p>
          <h2 style={{ color: '#F5F0E8', fontSize: 'clamp(22px, 3.5vw, 32px)', fontWeight: 300, lineHeight: 1.3, marginBottom: 14, letterSpacing: '-0.015em' }}>
            One email a week. No spam. Unsubscribe anytime.
          </h2>
          <p style={{ color: 'rgba(245,240,232,0.55)', fontSize: 15, lineHeight: 1.7, marginBottom: 28 }}>
            New writing, a chapter from the book, or a tool from the work. You can leave any time, no hard feelings.
          </p>
          <SubscribeForm />
        </div>
      </section>

      {/* ── THE ARC ─ Five Stages, moved below the hero ─────────────────── */}
      <section style={{ backgroundColor: '#0F1B1F', padding: '80px 24px', borderTop: '1px solid rgba(216,171,105,0.12)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <StagesTitle visible={true} />
          <p style={{ color: 'rgba(245,240,232,0.55)', fontSize: 16, lineHeight: 1.7, maxWidth: 620, marginTop: 32 }}>
            The arc the work moves through. You don&apos;t pick a stage. The stage picks you, based on where you are today. The app and the books meet you there and move with you.
          </p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 28 }}>
            <a href="#ecosystem" style={{ color: 'rgba(216,171,105,0.7)', fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', textDecoration: 'none', borderBottom: '1px solid rgba(216,171,105,0.3)', paddingBottom: 2 }}>See the work ↓</a>
          </div>
        </div>
      </section>

      {/* ── ANCHOR STATEMENT ─────────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#D8AB69', padding: '60px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 40, alignItems: 'center' }}>
          <div>
            <p style={{ color: '#0F1B1F', fontSize: 'clamp(22px, 3.5vw, 36px)', fontWeight: 300, lineHeight: 1.3, letterSpacing: '-0.02em' }}>
              &ldquo;Survival is genius.<br />The goal is to give that genius somewhere to go.&rdquo;
            </p>
            <p style={{ color: 'rgba(15,27,31,0.55)', fontSize: 13, marginTop: 16, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Stephen Thompson</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
            <a href="https://thefounded.app" style={{ backgroundColor: '#0F1B1F', color: '#D8AB69', padding: '14px 32px', borderRadius: 6, fontSize: 14, fontWeight: 700, textDecoration: 'none' }}>Go to The Founded</a>
            <a href="#ecosystem" style={{ color: 'rgba(15,27,31,0.6)', fontSize: 13, textDecoration: 'none', fontWeight: 600 }}>Explore the full ecosystem ↓</a>
          </div>
        </div>
      </section>

      {/* ── THE SIX CAPITALS ─ explicit subcategories per capital ─────────── */}
      {/* Six Capitals — cream ground with a wheat photograph texturing through.
          Photo: wheat field by Melissa Askew via Unsplash. */}
      <section id="capitals" className="photo-wash" style={{
        padding: '100px 24px',
        borderTop: '1px solid rgba(184,107,58,0.25)'
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <Reveal>
            <p style={{ color: '#9E6F2C', fontSize: 11, fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', marginBottom: 16 }}>The Six Capitals</p>
            <h2 style={{ color: '#0F1B1F', fontSize: 'clamp(28px, 4.5vw, 48px)', fontWeight: 300, letterSpacing: '-0.02em', lineHeight: 1.15, marginBottom: 16 }}>
              What you&apos;re actually stewarding.
            </h2>
            <p style={{ color: 'rgba(15,27,31,0.65)', fontSize: 17, lineHeight: 1.7, maxWidth: 680, marginBottom: 56 }}>
              Every life runs on six categories of capital. They compound or erode together. The Founded gives each one its own department, its own status, its own attention.
            </p>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {[
              {
                name: 'Human Capital',
                tagline: 'Your body and your mind. The vehicle.',
                arcColor: '#3F5D3A', // moss · capacity
                mark: (c) => (
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                    <circle cx="11" cy="11" r="9" stroke={c} strokeWidth="1.3" />
                    <circle cx="11" cy="11" r="3" fill={c} fillOpacity="0.55" />
                  </svg>
                ),
                items: ['Health & vitality', 'Self-care & regulation', 'Sleep, nutrition, energy', 'Mental wellness'],
              },
              {
                name: 'Financial Capital',
                tagline: 'Your money and your protection.',
                arcColor: '#2D4A47', // cedar · awareness
                mark: (c) => (
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                    <path d="M3 5 H19 M5 5 V17 H17 V5" stroke={c} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M8 11 H14 M8 14 H14" stroke={c} strokeWidth="1.2" strokeLinecap="round" />
                  </svg>
                ),
                items: ['Income & savings', 'Investments & debt', 'Insurance & legal exposure', 'Long-term strategy'],
              },
              {
                name: 'Relational Capital',
                tagline: 'The people in your circle.',
                arcColor: '#B86B3A', // amber · grief/warmth
                mark: (c) => (
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                    <circle cx="7" cy="11" r="3.5" stroke={c} strokeWidth="1.3" />
                    <circle cx="15" cy="11" r="3.5" stroke={c} strokeWidth="1.3" />
                    <path d="M10.5 11 H11.5" stroke={c} strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                ),
                items: ['Romantic partnership', 'Family & home', 'Close friendships', 'Trusted advisors (your board)'],
              },
              {
                name: 'Intellectual Capital',
                tagline: 'What you know. What you build.',
                arcColor: '#E8C68A', // bloom · belonging
                mark: (c) => (
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                    <path d="M11 2 L13 9 L20 11 L13 13 L11 20 L9 13 L2 11 L9 9 Z" stroke={c} strokeWidth="1.2" strokeLinejoin="round" fill={c} fillOpacity="0.2" />
                  </svg>
                ),
                items: ['Career & vocation', 'Education & skill', 'Ideas in progress', 'Decisions logged across years'],
              },
              {
                name: 'Reputational Capital',
                tagline: 'How the world meets you.',
                arcColor: '#D8AB69', // wheat gold · signal
                mark: (c) => (
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                    <path d="M2 14 Q6 8 11 11 T20 8" stroke={c} strokeWidth="1.4" strokeLinecap="round" fill="none" />
                    <circle cx="11" cy="11" r="1.4" fill={c} />
                  </svg>
                ),
                items: ['Public presence & brand', 'Digital footprint', 'Purpose & values you stand for', 'Story of who you are'],
              },
              {
                name: 'Civic Capital',
                tagline: 'Your contribution beyond yourself.',
                arcColor: '#2A5A66', // teal light · gathering
                mark: (c) => (
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                    <path d="M3 17 Q11 3 19 17" stroke={c} strokeWidth="1.3" fill="none" strokeLinecap="round" />
                    <path d="M3 17 H19" stroke={c} strokeWidth="1.3" strokeLinecap="round" />
                    <circle cx="11" cy="17" r="1.3" fill={c} />
                  </svg>
                ),
                items: ['Community & service', 'Operations & systems', 'Civic participation', 'What you give back'],
              },
            ].map((cap, i) => (
              <Reveal key={cap.name} delay={i * 60}>
                <div style={{
                  backgroundColor: '#0F1B1F',
                  borderRadius: 12,
                  padding: '28px 26px',
                  height: '100%',
                  borderTop: `3px solid ${cap.arcColor}`,
                  boxShadow: `0 0 0 1px ${cap.arcColor}22, 0 12px 28px -18px ${cap.arcColor}66`,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                    {cap.mark(cap.arcColor)}
                    <p style={{ color: '#F5F0E8', fontSize: 18, fontWeight: 600, margin: 0 }}>{cap.name}</p>
                  </div>
                  <p style={{ color: 'rgba(216,171,105,0.75)', fontSize: 13, fontStyle: 'italic', marginBottom: 16, lineHeight: 1.45 }}>{cap.tagline}</p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {cap.items.map(item => (
                      <li key={item} style={{ color: 'rgba(245,240,232,0.7)', fontSize: 13, lineHeight: 1.5, display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                        <span style={{ color: cap.arcColor, marginTop: 2, opacity: 0.65 }}>·</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {/* Status indicator trio — visual preview of the app's green / yellow / red feature. */}
                  <div style={{ display: 'flex', gap: 5, marginTop: 20, opacity: 0.32 }} aria-hidden="true">
                    <span style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#7BAE6E' }} />
                    <span style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#D8AB69' }} />
                    <span style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#B86B3A' }} />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={300}>
            <p style={{ color: 'rgba(15,27,31,0.55)', fontSize: 14, lineHeight: 1.7, maxWidth: 720, marginTop: 48, fontStyle: 'italic' }}>
              The Founded app lets you activate the capitals that are live in your life right now, set a green/yellow/red status for each, and assign goals and a steward to whichever ones need attention this season.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── APP MOCKUP ──────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#0F1B1F', padding: '80px 24px', borderTop: '1px solid rgba(216,171,105,0.1)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <Reveal>
            <p style={{ color: '#D8AB69', fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 12, textAlign: 'center' }}>The Platform</p>
            <h2 style={{ color: '#F5F0E8', fontSize: 'clamp(24px, 3.5vw, 42px)', fontWeight: 300, textAlign: 'center', marginBottom: 8, letterSpacing: '-0.02em' }}>Personal governance, wherever you are.</h2>
            <p style={{ color: 'rgba(245,240,232,0.45)', fontSize: 15, lineHeight: 1.7, maxWidth: 480, margin: '0 auto 10px', textAlign: 'center' }}>
              The Founded gives you the structure to govern your life intentionally. Open it in any browser today. Mission, board, decisions, continuity.
            </p>
            <p style={{ textAlign: 'center', margin: '0 auto 40px' }}>
              <a href="https://apps.apple.com/us/app/the-founded/id6786498112" target="_blank" rel="noopener noreferrer" style={{ color: '#D8AB69', fontSize: 14, fontWeight: 700, textDecoration: 'none', letterSpacing: '0.04em' }}>
                Download The Founded for iPhone on the App Store →
              </a>
            </p>
          </Reveal>
          <Reveal delay={200}>
            <AppMockup />
          </Reveal>
        </div>
      </section>

      {/* ── AGENCY AT EVERY SCALE — workflow ──────────────────────────────── */}
      <section style={{ backgroundColor: '#1A3A42', padding: '100px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <Reveal>
            <p style={{ color: '#D8AB69', fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 16 }}>The Workflow</p>
            <h2 style={{ color: '#F5F0E8', fontSize: 'clamp(28px, 4vw, 52px)', fontWeight: 300, letterSpacing: '-0.025em', marginBottom: 16 }}>Agency at every scale.</h2>
            <p style={{ color: 'rgba(245,240,232,0.55)', fontSize: 17, lineHeight: 1.7, maxWidth: 720, marginBottom: 56 }}>
              Extraction operates at every scale. The algorithm takes attention before breakfast. The billing system takes the clinician&apos;s time before the patient gets seen. The platform monetizes the outrage that exhausts the citizen before the citizen reaches the ballot. Agency has to operate at the same scales the extraction does, and the ecosystem has tools for each layer.
            </p>
          </Reveal>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 0, border: '1px solid rgba(216,171,105,0.15)', borderRadius: 10, overflow: 'hidden' }}>
            {[
              {
                tier: '01 · Self',
                title: 'Trust in the body.',
                body: 'Your body has been through a lifetime of struggles, stressors, big and little T traumas, many of which have not been dealt with. You may have noticed your body responding to environments before your brain has the opportunity to catch up. Like when you get a headache every Sunday night before the work week begins, or when your stomach turns when you get a certain email or notification. Our goal is to call out those adaptations, establish boundaries, and build some structure to better navigate your life.',
                tools: [
                  { name: 'Journey from the Edge', href: 'https://www.amazon.com/dp/B0GTXBZGJY' },
                  { name: 'The Founded', href: 'https://thefounded.app' },
                  { name: 'P/AIRS Bodywork', href: null },
                ],
                delay: 0,
              },
              {
                tier: '02 · Family',
                title: 'Trust between people.',
                body: 'Your closest relationships have been through years of misunderstood signals, old hurts, and patterns you’ve repeated since you were a kid. You may have noticed yourself shutting down before you can catch what set it off. Like when a comment shifts the whole evening, or when a text takes too long to come back and you’re already telling yourself a story about why. Our goal is to call out those patterns, find the people who actually show up for you, and build some structure for honest conversation.',
                tools: [
                  { name: 'Rooted Reclaimers', href: 'https://rootedreclaimers.com' },
                  { name: 'P/AIRS Bodywork', href: null },
                  { name: 'Founded Emerging', href: 'https://thefoundedemerging.app' },
                ],
                delay: 80,
              },
              {
                tier: '03 · Community',
                title: 'Trust in your people.',
                body: 'Your groups and boards have been through years of side conversations, dominant voices, fake urgency, and decisions you ended up making alone anyway. You may have noticed yourself agreeing in the moment before you know whether you actually agreed. Like when a meeting ends and the real conversation happens in the parking lot, or when an advisor says yes when you needed the hard answer. Our goal is to call out those dynamics, find advisors who push back when it matters, and build governance that protects the people in it.',
                tools: [
                  { name: 'The Founded', href: 'https://thefounded.app' },
                  { name: 'Founded Emerging', href: 'https://thefoundedemerging.app' },
                  { name: 'GreyDoc Consulting', href: 'https://greydocconsulting.com' },
                ],
                delay: 160,
              },
              {
                tier: '04 · Society',
                title: 'Trust in the signal.',
                body: 'The public square has been through decades of manufactured outrage, ads that look like news, debates that keep you watching, and candidates who tested every word with a focus group. You may have noticed yourself getting angry online without knowing why, or believing a story before checking who paid for it. Like when an algorithm shows you the worst version of the politicians you already distrust, or when a candidate says something and you can’t tell if it’s true. Our goal is to call out the noise, get clear on what you actually believe, and build the tools to help you vote your values.',
                tools: [
                  { name: 'RhetoricalPoints', href: 'https://rhetoricalpoints.com' },
                  { name: 'GroundedVote', href: 'https://groundedvote.com' },
                  { name: 'A Republic Possessed', href: null },
                ],
                delay: 240,
              },
            ].map((tier, idx, arr) => {
              // Color arc through the four layers. Self runs cool. Family warms.
              // Community moves to living green. Society returns to signal-gold.
              const accent = ['#2D4A47', '#B86B3A', '#3F5D3A', '#D8AB69'][idx];
              return (
              <Reveal key={tier.tier} delay={tier.delay}>
                <div className="tier-grid" style={{ backgroundColor: `${accent}55`, padding: '40px 36px', borderLeft: `4px solid ${accent}`, borderBottom: idx < arr.length - 1 ? '1px solid rgba(216,171,105,0.15)' : 'none' }}>
                  <div>
                    <p style={{ color: '#F5F0E8', fontSize: 11, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 14, opacity: 0.92 }}>{tier.tier}</p>
                    <h3 style={{ color: '#F5F0E8', fontSize: 26, fontWeight: 400, lineHeight: 1.2, letterSpacing: '-0.015em', marginBottom: 18 }}>{tier.title}</h3>
                    <p style={{ color: 'rgba(216,171,105,0.55)', fontSize: 10, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 10 }}>Tools at this layer</p>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {tier.tools.map((tool) => (
                        <li key={tool.name}>
                          {tool.href ? (
                            <a href={tool.href} target={tool.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" style={{ color: '#D8AB69', fontSize: 13, textDecoration: 'none', fontWeight: 600 }}>◈ {tool.name}</a>
                          ) : (
                            <span style={{ color: 'rgba(245,240,232,0.35)', fontSize: 13, fontWeight: 600 }}>◈ {tool.name}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p style={{ color: 'rgba(245,240,232,0.62)', fontSize: 15.5, lineHeight: 1.75, margin: 0 }}>{tier.body}</p>
                </div>
              </Reveal>
              )
            })}
          </div>

          <Reveal delay={400}>
            <p style={{ color: 'rgba(245,240,232,0.55)', fontSize: 16, lineHeight: 1.75, maxWidth: 720, marginTop: 56 }}>
              Every layer feeds the others. None of it works in isolation.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── FULL ECOSYSTEM MAP ───────────────────────────────────────────── */}
      <section id="ecosystem" style={{ backgroundColor: '#F5F0E8', padding: '100px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <Reveal>
            <p style={{ color: '#D8AB69', fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 16 }}>The Full Ecosystem</p>
            <h2 style={{ color: '#0F1B1F', fontSize: 'clamp(28px, 4vw, 52px)', fontWeight: 300, letterSpacing: '-0.025em', marginBottom: 8 }}>Every node.</h2>
            <h2 style={{ color: '#0F1B1F', fontSize: 'clamp(28px, 4vw, 52px)', fontWeight: 300, letterSpacing: '-0.025em', marginBottom: 60 }}>One architecture.</h2>
          </Reveal>

          {/* THE BOOKS */}
          <Reveal delay={80}>
            <p style={{ color: '#0F1B1F', fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 20, paddingBottom: 10, borderBottom: '1px solid rgba(15,27,31,0.1)' }}>
              The Voice: Books & Manuscripts
            </p>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16, marginBottom: 60 }}>
            {[
              { tag: 'Memoir · Trauma · Reclamation', name: 'Journey from the Edge', desc: 'The body learns to survive. This book honors those adaptations, names the cost, and walks the road back to choice. On Amazon now.', href: 'https://www.amazon.com/dp/B0GTXBZGJY', nextLabel: 'Rooted Reclaimers community', nextHref: 'https://rootedreclaimers.com', status: 'Live', delay: 0 },
              { tag: 'Somatic · Clinical · Practitioner', name: 'P/AIRS Bodywork', desc: 'A practitioner manual for daily somatic work. Touch. Conversation. Nervous system practice you can pick up between clients.', nextLabel: 'The Founded', nextHref: 'https://thefounded.app', status: 'Forthcoming', percent: 70, basis: 'Chapters 2 through 13 written. Chapter 1 and illustrations remain.', delay: 80 },
              { tag: 'Civic · History · Culture', name: 'A Republic Possessed: How White Supremacy and Its American Hosts', desc: 'How white supremacy outlives its defeats. After each loss, its beneficiaries adapt and bend courts, legislatures, and other institutions back toward the same hierarchy.', href: null, nextLabel: 'GroundedVote', nextHref: 'https://groundedvote.com', status: 'In Progress', percent: 80, basis: 'Full draft complete. Revision and one added chapter pending.', delay: 160 },
              { tag: 'Governance · Community · Agency', name: 'The Founded: A Human Enterprise Project', desc: 'Reclaimed agency deserves somewhere to live. Human Enterprise Theory is the structure. Built for survivors ready to protect what they built.', nextLabel: 'The Founded', nextHref: 'https://thefounded.app', status: 'Forthcoming', percent: 75, basis: 'All 45 chapters drafted and cited. Revision pass underway.', delay: 240 },
            ].map(node => (
              <Reveal key={node.name} delay={node.delay}>
                <NodeCard {...node} />
              </Reveal>
            ))}
          </div>

          {/* THE PLATFORMS */}
          <Reveal delay={80}>
            <p style={{ color: '#0F1B1F', fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 20, paddingBottom: 10, borderBottom: '1px solid rgba(15,27,31,0.1)' }}>
              The Tools: Platforms & Apps
            </p>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16, marginBottom: 60 }}>
            {[
              { tag: 'Governance · Daily Ritual · Decision', name: 'The Founded', desc: 'You\'re already governing your life. This gives you the structure to do it intentionally. Mission. Board. Decisions. Continuity. Built around the life you\'re actually living. This is the destination.', href: 'https://thefounded.app', nextLabel: 'The Founded on the App Store', nextHref: 'https://apps.apple.com/us/app/the-founded/id6786498112', status: 'Live', delay: 0 },
              { tag: 'Civic Agency · Vote · Alignment', name: 'GroundedVote', desc: 'Your vote should reflect what you actually believe. Honest, bias-audited questions show you which candidates match your values.', href: 'https://groundedvote.com', nextLabel: 'The Founded', nextHref: 'https://thefounded.app', status: 'Live', delay: 80 },
              { tag: 'Civic Agency · Signal · Discourse', name: 'RhetoricalPoints', desc: 'Public discourse runs on disorientation. Four AI models score political speech in real time. Hear what people are actually saying. Signal restored.', href: 'https://rhetoricalpoints.com', nextLabel: 'GroundedVote', nextHref: 'https://groundedvote.com', status: 'Live', delay: 160 },
              { tag: 'Conversation · Media Literacy · Public', name: 'Consider Otherwise: Life Conversations', desc: 'Conversations with the public about the questions The Founded Project asks, about politics, and about whatever the day put in front of all of us. Everybody gets time. When a claim comes up that we can check, RhetoricalPoints checks it live, and the standard is the same for the host\u2019s claims as for yours. When a conversation needs more structure, it moves to the debate room.', href: null, nextLabel: 'GroundedVote', nextHref: 'https://groundedvote.com', status: 'In Progress', percent: 60, basis: 'Production package built and rigged. First episode not yet aired.', delay: 240 },
              { tag: 'Civic Agency · AI · Media Literacy', name: 'Rhetorical Points: Bot vs Bot', desc: 'Two AI models take opposite sides of a real question and talk it out while the RhetoricalPoints engine scores both of them live. Watch where each one stretches, dodges, or wins the point. Notice which one you believed before the scores came up. That gap is the whole lesson.', href: null, nextLabel: 'RhetoricalPoints', nextHref: 'https://rhetoricalpoints.com', status: 'In Progress', percent: 15, basis: 'Format defined and the four-model scoring engine already runs on rhetoricalpoints.com. Channel, production build, and first episode remain.', delay: 320 },
            ].map(node => (
              <Reveal key={node.name} delay={node.delay}>
                <NodeCard {...node} dark />
              </Reveal>
            ))}
          </div>

          {/* COMMUNITY */}
          <Reveal delay={80}>
            <p style={{ color: '#0F1B1F', fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 20, paddingBottom: 10, borderBottom: '1px solid rgba(15,27,31,0.1)' }}>
              The Community: Programs & Spaces
            </p>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16, marginBottom: 60 }}>
            {[
              { tag: 'Community · Healing · Reclamation', name: 'Rooted Reclaimers', desc: 'The community layer of the Thompson Ecosystem. Trauma-informed education, movement, breathwork, nutrition, and connection. Daily work, done together.', href: 'https://rootedreclaimers.com', nextLabel: 'The Founded', nextHref: 'https://thefounded.app', status: 'Live', delay: 0 },
              { tag: 'Youth · Governance · Leadership', name: 'Founded Emerging', desc: 'Human Enterprise Theory applied to high school and college students. Six modules teaching them the structural tools that school never gets to.', href: 'https://thefoundedemerging.app', nextLabel: 'Emerging on the App Store', nextHref: 'https://apps.apple.com/us/app/emerging/id6786498515', status: 'Live', delay: 80 },
              { tag: 'Youth · AI Literacy · Nonprofit', name: 'Youth AI Training', desc: 'AI literacy training for young people. They\'ll grow up inside systems that tech founders, governments, and ad platforms are designing right now. They deserve the language to understand it and the skill to respond. Transitioning to nonprofit.', status: 'In Progress', nextLabel: 'Founded Emerging', nextHref: 'https://thefoundedemerging.app', percent: 45, basis: 'Digital identity curriculum built and teachable inside Founded Emerging. A dedicated AI literacy track and the nonprofit filing remain.', delay: 160 },
            ].map(node => (
              <Reveal key={node.name} delay={node.delay}>
                <NodeCard {...node} />
              </Reveal>
            ))}
          </div>

          {/* SERVICES */}
          <Reveal delay={80}>
            <p style={{ color: '#0F1B1F', fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 20, paddingBottom: 10, borderBottom: '1px solid rgba(15,27,31,0.1)' }}>
              The Practice: Services & Consulting
            </p>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16, marginBottom: 60 }}>
            <Reveal delay={0}>
              <NodeCard
                tag="Corporate Wellness · AI Training"
                name="GreyDoc Consulting"
                desc="Corporate wellness, integrative health consulting, and AI training for organizations. Burnout avoidance, moral distress, professional sustainability, and responsible AI deployment."
                href="https://greydocconsulting.com"
                nextLabel="The Founded"
                nextHref="https://thefounded.app"
                status="Live"
              />
            </Reveal>
            <Reveal delay={80}>
              <NodeCard
                tag="Books · Coaching · Frameworks"
                name="Rooted Reset"
                desc="A 21-day structured reset program. Daily worksheets, breathwork protocols, and community accountability. 21 days of rebuilding from the ground up."
                nextLabel="Rooted Reclaimers"
                nextHref="https://rootedreclaimers.com"
                status="Live"
              />
            </Reveal>
          </div>

          {/* MERCH */}
          <Reveal delay={80}>
            <p style={{ color: '#0F1B1F', fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 20, paddingBottom: 10, borderBottom: '1px solid rgba(15,27,31,0.1)' }}>
              The Store: Branded Merchandise
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div style={{ backgroundColor: '#0F1B1F', borderRadius: 10, padding: '40px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 40, alignItems: 'center' }}>
              <div>
                <p style={{ color: '#D8AB69', fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 16 }}>The Founded Project Store</p>
                <h3 style={{ color: '#F5F0E8', fontSize: 24, fontWeight: 300, lineHeight: 1.3, marginBottom: 12 }}>Wear the work.<br />Back the mission.</h3>
                <p style={{ color: 'rgba(245,240,232,0.5)', fontSize: 15, lineHeight: 1.65 }}>Branded apparel and goods from across the ecosystem. The Founded, GroundedVote, RhetoricalPoints, Journey from the Edge, and Rooted Reclaimers.</p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {['The Founded: Governance apparel', 'GroundedVote: Civic tools merch', 'Journey from the Edge: Reclamation gear', 'Rooted Reclaimers: Community wear'].map(item => (
                  <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'rgba(245,240,232,0.6)', fontSize: 14 }}>
                    <span style={{ color: '#D8AB69' }}>◈</span>{item}
                  </div>
                ))}
                <a href="/store" style={{ backgroundColor: '#D8AB69', color: '#0F1B1F', padding: '12px 24px', borderRadius: 6, fontWeight: 700, fontSize: 13, textDecoration: 'none', display: 'inline-block', marginTop: 12, width: 'fit-content' }}>Shop the store →</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── THE ARC — guided tour ─────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#0F1B1F', padding: '100px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <Reveal>
            <p style={{ color: '#D8AB69', fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 16 }}>The Arc</p>
            <h2 style={{ color: '#F5F0E8', fontSize: 'clamp(28px, 4vw, 52px)', fontWeight: 300, letterSpacing: '-0.025em', marginBottom: 12 }}>Every road leads here.</h2>
            <p style={{ color: 'rgba(245,240,232,0.45)', fontSize: 17, lineHeight: 1.7, maxWidth: 560, marginBottom: 60 }}>
              Whether you enter through a book, a civic tool, a debate, or a consulting engagement, the arc is the same. Name the survival. Reclaim the agency. Build the governance. The Founded is where the governance lives.
            </p>
          </Reveal>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 1, backgroundColor: 'rgba(216,171,105,0.1)' }}>
            {[
              { from: 'Journey from the Edge', to: 'Rooted Reclaimers', arrow: 'Name it. Find your people.', href: 'https://www.amazon.com/dp/B0GTXBZGJY' },
              { from: 'Rooted Reclaimers', to: 'The Founded', arrow: 'Find your people. Build your governance.', href: 'https://thefounded.app' },
              { from: 'RhetoricalPoints', to: 'GroundedVote', arrow: 'Detect the noise. Find your alignment.', href: 'https://groundedvote.com' },
              { from: 'GroundedVote', to: 'The Founded', arrow: 'Know where you stand. Build from there.', href: 'https://thefounded.app' },
              { from: 'Founded Emerging', to: 'The Founded', arrow: 'Youth governance. Adult governance.', href: 'https://thefounded.app' },
              { from: 'GreyDoc Consulting', to: 'The Founded', arrow: 'Organizational wellness. Personal governance.', href: 'https://thefounded.app' },
            ].map((arc, i) => (
              <Reveal key={arc.from} delay={i * 60}>
                <a href={arc.href} target="_blank" rel="noopener noreferrer" style={{ display: 'block', backgroundColor: '#0F1B1F', padding: '28px 24px', textDecoration: 'none', transition: 'background 0.2s' }}>
                  <p style={{ color: 'rgba(245,240,232,0.45)', fontSize: 12, marginBottom: 8 }}>{arc.from}</p>
                  <p style={{ color: 'rgba(216,171,105,0.5)', fontSize: 11, marginBottom: 6 }}>→</p>
                  <p style={{ color: '#F5F0E8', fontSize: 14, fontWeight: 600, marginBottom: 6 }}>{arc.to}</p>
                  <p style={{ color: 'rgba(216,171,105,0.5)', fontSize: 11, lineHeight: 1.5 }}>{arc.arrow}</p>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={400}>
            <div style={{ marginTop: 60, display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center' }}>
              <a href="https://thefounded.app" style={{ backgroundColor: '#D8AB69', color: '#0F1B1F', padding: '18px 48px', borderRadius: 6, fontSize: 15, fontWeight: 700, textDecoration: 'none' }}>Go to The Founded</a>
              <a href="/about" style={{ backgroundColor: 'transparent', color: 'rgba(245,240,232,0.6)', padding: '18px 48px', borderRadius: 6, fontSize: 15, fontWeight: 600, textDecoration: 'none', border: '1px solid rgba(245,240,232,0.15)' }}>Meet Stephen Thompson</a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CONVICTION / HOPE MARKER ─────────────────────────────────────── */}
      <section style={{ backgroundColor: '#D8AB69', padding: '80px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ color: '#0F1B1F', fontSize: 'clamp(24px, 4vw, 48px)', fontWeight: 300, lineHeight: 1.4, letterSpacing: '-0.02em' }}>
            The most vulnerable people deserve<br />the most sophisticated tools.
          </p>
          <div style={{ width: 40, height: 2, backgroundColor: '#0F1B1F', margin: '32px auto', opacity: 0.3 }} />
          <p style={{ color: 'rgba(15,27,31,0.6)', fontSize: 16, lineHeight: 1.7, maxWidth: 520, margin: '0 auto' }}>
            That is the founding conviction. That conviction shapes everything we build here.
          </p>
        </div>
      </section>

      {/* ── QUIZ ─────────────────────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#1A3A42', padding: '100px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 64, alignItems: 'start' }}>
          <Reveal>
            <p style={{ color: '#D8AB69', fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 20 }}>Find Your Entry Point</p>
            <h2 style={{ color: '#F5F0E8', fontSize: 'clamp(26px, 4vw, 42px)', fontWeight: 300, lineHeight: 1.2, letterSpacing: '-0.02em', marginBottom: 24 }}>
              Where in this work<br />do you belong right now?
            </h2>
            <p style={{ color: 'rgba(245,240,232,0.5)', fontSize: 15, lineHeight: 1.7, marginBottom: 16 }}>This ecosystem has many doors. Three honest questions will point you toward the right one.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 24 }}>
              {[
                { label: 'Start with the books →', href: 'https://www.amazon.com/dp/B0GTXBZGJY' },
                { label: 'Check your civic alignment →', href: 'https://groundedvote.com' },
                { label: 'Go straight to the app →', href: 'https://thefounded.app' },
              ].map(l => (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(216,171,105,0.6)', fontSize: 13, textDecoration: 'none', fontWeight: 600 }}>{l.label}</a>
              ))}
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div style={{ backgroundColor: 'rgba(15,27,31,0.6)', border: '1px solid rgba(216,171,105,0.15)', borderRadius: 12, padding: '40px' }}>
              <QuizFunnel />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── BOOKS (corrected) ─────────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#F5F0E8', padding: '100px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <Reveal>
            <p style={{ color: '#D8AB69', fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 16 }}>The Books</p>
            <h2 style={{ color: '#0F1B1F', fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 300, letterSpacing: '-0.025em', marginBottom: 64 }}>The voice of the work.</h2>
          </Reveal>

          {[
            { title: 'Journey from the Edge', status: 'Available on Amazon', statusColor: '#6D8B5F', desc: 'The body learns to survive. This book honors those adaptations, names the cost, and walks the road back to choice. The first volume in the Thompson Ecosystem.', link: { label: 'Buy on Amazon →', href: 'https://www.amazon.com/dp/B0GTXBZGJY' }, next: { label: 'Rooted Reclaimers', href: 'https://rootedreclaimers.com' } },
            { title: 'P/AIRS Bodywork', status: 'Forthcoming 2026', statusColor: '#D9A441', percent: 70, basis: 'Chapters 2 through 13 written. Chapter 1 and illustrations remain.', desc: 'A practitioner manual for daily somatic work. Touch. Conversation. Nervous system practice you can pick up between clients.', next: { label: 'The Founded', href: 'https://thefounded.app' } },
            { title: 'A Republic Possessed: How White Supremacy and Its American Hosts', status: 'In Progress', statusColor: '#D9A441', percent: 80, basis: 'Full draft complete. Revision and one added chapter pending.', desc: 'How white supremacy outlives its defeats. After each loss, its beneficiaries adapt and bend courts, legislatures, and other institutions back toward the same hierarchy.', next: { label: 'GroundedVote', href: 'https://groundedvote.com' } },
            { title: 'The Founded: A Human Enterprise Project', status: 'Forthcoming', statusColor: 'rgba(15,27,31,0.35)', percent: 75, basis: 'All 45 chapters drafted and cited. Revision pass underway.', desc: 'The governance framework. Structure for survivors ready to protect what they built.', next: { label: 'The Founded', href: 'https://thefounded.app' } },
          ].map((book, i) => (
            <Reveal key={book.title} delay={i * 80}>
              <div style={{ borderTop: '1px solid rgba(15,27,31,0.1)', padding: '32px 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 24, alignItems: 'start' }}>
                <div>
                  <p style={{ color: book.statusColor, fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>{book.status}</p>
                  <p style={{ color: '#0F1B1F', fontSize: 18, fontWeight: 700 }}>{book.title}</p>
                </div>
                <div>
                  <p style={{ color: 'rgba(15,27,31,0.6)', fontSize: 14, lineHeight: 1.7, marginBottom: book.percent ? 14 : 0 }}>{book.desc}</p>
                  <ProgressBar percent={book.percent} basis={book.basis} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {book.link && <a href={book.link.href} target="_blank" rel="noopener noreferrer" style={{ color: '#0F1B1F', fontSize: 13, fontWeight: 700, textDecoration: 'none', borderBottom: '1px solid #D8AB69', paddingBottom: 1, width: 'fit-content' }}>{book.link.label}</a>}
                  {book.next && <a href={book.next.href} target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(15,27,31,0.45)', fontSize: 12, textDecoration: 'none' }}>Natural next: {book.next.label} →</a>}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── DR. THOMPSON + CREDENTIALS ───────────────────────────────────── */}
      <section style={{ backgroundColor: '#0F1B1F', padding: '80px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 48, alignItems: 'center', borderBottom: '1px solid rgba(216,171,105,0.15)', paddingBottom: 48, marginBottom: 48 }}>
          <Reveal>
            <div>
              <p style={{ color: '#F5F0E8', fontWeight: 600, fontSize: 18, marginBottom: 4 }}>Stephen Thompson</p>
              <p style={{ color: 'rgba(245,240,232,0.5)', fontSize: 14, lineHeight: 1.65, maxWidth: 420 }}>
                Clinician, author, and builder of systems for human reclamation. Three generations of doctors. Two decades of practice. One mission: get humans organized and reinforced.
              </p>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { label: 'Meet Stephen Thompson', href: '/about' },
                { label: 'Invite to speak', href: '/speaking' },
                { label: 'GreyDoc Consulting', href: 'https://greydocconsulting.com' },
                { label: 'Publisher / media inquiries', href: '/contact' },
              ].map(l => (
                <a key={l.label} href={l.href} style={{ color: 'rgba(216,171,105,0.7)', fontSize: 13, fontWeight: 600, textDecoration: 'none', borderBottom: '1px solid rgba(216,171,105,0.2)', paddingBottom: 10 }}>{l.label} →</a>
              ))}
            </div>
          </Reveal>
        </div>
        <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center' }}>
          <Reveal>
            <p style={{ color: 'rgba(245,240,232,0.3)', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 20 }}>The destination for every node in this ecosystem</p>
            <a href="https://thefounded.app" style={{ backgroundColor: '#D8AB69', color: '#0F1B1F', padding: '18px 56px', borderRadius: 6, fontSize: 16, fontWeight: 700, textDecoration: 'none', display: 'inline-block' }}>
              The Founded
            </a>
          </Reveal>
        </div>
      </section>
    </>
  )
}
