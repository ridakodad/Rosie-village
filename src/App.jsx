import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import './App.css'

// --- Animation Variants ---
const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
}

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1.2, ease: 'easeOut' } },
}

const slideLeft = {
  hidden: { opacity: 0, x: -80 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
}

const slideRight = {
  hidden: { opacity: 0, x: 80 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
}

const stagger = {
  visible: { transition: { staggerChildren: 0.18 } },
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
}

// --- Scroll Reveal Wrapper ---
function Reveal({ children, variants = fadeUp, className = '', delay = 0, style = {} }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      transition={{ delay }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}

// --- Chapter Divider ---
function ChapterDivider({ number, title }) {
  return (
    <Reveal>
      <div className="chapter-divider">
        <span className="chapter-number">Chapter {number}</span>
        <h3 className="chapter-title">{title}</h3>
        <div className="chapter-line" />
      </div>
    </Reveal>
  )
}

// --- Stat Block ---
function StatBlock({ number, label }) {
  return (
    <motion.div variants={fadeUp} className="stat-block">
      <span className="stat-number">{number}</span>
      <span className="stat-label">{label}</span>
    </motion.div>
  )
}

// =============================================================
// MAIN APP
// =============================================================
function App() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const leads = JSON.parse(localStorage.getItem('rosie_leads') || '[]')
    leads.push({ name, email, date: new Date().toISOString() })
    localStorage.setItem('rosie_leads', JSON.stringify(leads))
    setSubmitted(true)
  }

  return (
    <div className="app">

      {/* ===================== NAVBAR ===================== */}
      <motion.nav
        className="navbar"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="logo script">Rosie Village</div>
        <ul className="nav-links">
          <li><a href="#legacy">The Story</a></li>
          <li><a href="#experience">The Place</a></li>
          <li><a href="#taste">The Table</a></li>
          <li><a href="#community">Join the Village</a></li>
        </ul>
        <motion.a
          href="#community"
          className="btn btn-primary"
          whileHover={{ scale: 1.05, rotate: -1 }}
          whileTap={{ scale: 0.97 }}
        >
          Become a Founder
        </motion.a>
      </motion.nav>

      {/* ===================== HERO ===================== */}
      <header className="hero">
        <motion.div
          className="hero-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
        />
        <div className="hero-content">
          <motion.span
            className="tagline"
            style={{ color: 'var(--sun-kissed-yellow)' }}
            initial={{ opacity: 0, letterSpacing: '10px' }}
            animate={{ opacity: 1, letterSpacing: '4px' }}
            transition={{ duration: 1.2, delay: 0.3 }}
          >
            Harhoura, Atlantic Coast of Morocco
          </motion.span>

          <motion.h1
            className="hero-headline script"
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            Sun, Stay,<br />Striped.
          </motion.h1>

          <motion.p
            className="hero-sub"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.1 }}
          >
            Where the Atlantic meets its golden era.
          </motion.p>

          <motion.div
            className="hero-btns"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.4 }}
          >
            <motion.a href="#legacy" className="btn btn-primary" whileHover={{ scale: 1.05, rotate: -1 }} whileTap={{ scale: 0.97 }}>
              Discover the Story
            </motion.a>
            <motion.a href="#community" className="btn btn-ghost" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              Join the Village →
            </motion.a>
          </motion.div>

          <motion.div
            className="hero-scroll-hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2, duration: 1 }}
          >
            <motion.div
              className="scroll-dot"
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            />
            <span>Scroll to begin</span>
          </motion.div>
        </div>
      </header>

      {/* ===================== OPENING STATEMENT ===================== */}
      <section className="section opening-statement">
        <div className="container text-center">
          <Reveal variants={fadeUp}>
            <p className="editorial-lede">
              There is a place on the Moroccan Atlantic coast where the light falls a certain way in the afternoon — thick and gold, like honey on stone. Where old villas with sun-bleached facades lean toward the ocean,
              and the smell of salt mingles with the smoke of grilled sardines. That place is <strong>Harhoura</strong>. And this is its story.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ===================== CHAPTER 1: LEGACY ===================== */}
      <ChapterDivider number="01" title="The Coast That Dreamed in Yellow & White" />

      <section id="legacy" className="section heritage-section">
        <div className="container">
          <div className="two-col-layout">
            <Reveal variants={slideLeft} style={{ flex: 1, minWidth: '300px' }}>
              <span className="tagline">Our Heritage — Circa 1960</span>
              <h2 className="script" style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', color: 'var(--retro-palm-green)', marginBottom: '30px', lineHeight: 1 }}>
                Harhoura:<br />The California<br />of Morocco
              </h2>
              <p className="body-copy">
                Long before Instagram discovered coastal living, Harhoura was Morocco's open secret. In the early 1960s, as Malibu got the Beach Boys and Palm Springs got Frank Sinatra, this rocky strip of Atlantic coast got something equally magical: it got <em>itself.</em>
              </p>
              <p className="body-copy">
                Villas with striped awnings and terracotta floors. Coffee in wide ceramic cups at tables overlooking the sea. Fishermen hauling blue-painted boats back at dawn while families not yet awake dreamed through the ocean breeze. It was a different kind of California coastal dream — rawer, more honest, and deeply its own.
              </p>
              <div className="pullquote">
                <p>"Harhoura didn't imitate anyone. It built its own mythology — one afternoon, one tide, one meal at a time."</p>
              </div>
            </Reveal>

            <Reveal variants={slideRight} style={{ flex: 0.9, minWidth: '300px' }}>
              <div className="heritage-img-wrapper">
                <img
                  src="/lifestyle-shot.png"
                  alt="Harhoura Heritage"
                  style={{ filter: 'sepia(0.25) contrast(1.1) saturate(1.15)' }}
                />
                <div className="heritage-stamp">
                  <span>EST. 2026</span>
                  <span className="stamp-sub">VIBE 1966</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Stats Bar */}
        <motion.div
          className="stats-bar"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <StatBlock number="30km" label="From Rabat" />
          <StatBlock number="60s" label="Decade of Origin" />
          <StatBlock number="Atlantic" label="Ocean Facing" />
          <StatBlock number="1" label="Place Like This" />
        </motion.div>
      </section>

      {/* ===================== CHAPTER 2: THE PLACE ===================== */}
      <ChapterDivider number="02" title="A Rooftop, But Not Just a Rooftop" />

      <section id="experience" className="section text-center striped-bg">
        <div className="container" style={{ backgroundColor: 'var(--crisp-white)', padding: '70px 60px', borderRadius: '4px', boxShadow: '20px 20px 0px var(--retro-palm-green)' }}>
          <Reveal>
            <span className="tagline">The Waypoint on the 6-Way Road</span>
            <h2 className="script mb-30" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--retro-palm-green)' }}>
              The Pool House in the Sky
            </h2>
            <p className="body-copy" style={{ maxWidth: '680px', margin: '0 auto 60px' }}>
              Rosie Village sits at the crossroads of everything. Perched above Harhoura's legendary 6-way junction — where every road on the coast eventually passes — it's a destination you can see before you decide to stop. And once you stop, you stay.
            </p>
          </Reveal>

          <motion.div
            className="features-grid"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            {[
              {
                img: '/lifestyle-shot.png',
                border: 'var(--sun-kissed-yellow)',
                title: 'The Golden Lounge',
                body: `Sun-beds and slow mornings. Yellow-striped umbrellas casting perfect afternoon shadows. The kind of place where you sit down for a coffee and surface two hours later, calmer and completely unsure of the time. That's the lounge.`,
              },
              {
                img: '/hero-bg.png',
                border: 'var(--poolside-blue)',
                title: 'The Nomad Hub',
                body: 'For travelers, surfers, and people who work from laptops in the shade. Rosie Village is your base of operations — a community roof with fast wifi, good music, and the Atlantic horizon as a screensaver.',
              },
            ].map((card, i) => (
              <motion.div key={i} variants={fadeUp} className="feature-card">
                <motion.img
                  src={card.img}
                  alt={card.title}
                  className="feature-img"
                  style={{ border: `8px solid ${card.border}` }}
                  whileHover={{ scale: 1.02, transition: { duration: 0.4 } }}
                />
                <h3 className="script">{card.title}</h3>
                <p>{card.body}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===================== CHAPTER 3: THE CULTURE ===================== */}
      <ChapterDivider number="03" title="The People, The Boats, The Bread" />

      <section className="section culture-section">
        <div className="container">
          <Reveal>
            <div className="culture-intro text-center">
              <span className="tagline">The Living Heritage</span>
              <h2 className="script" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--retro-palm-green)' }}>
                A Coast Built by Hand
              </h2>
            </div>
          </Reveal>

          <div className="culture-grid">
            <Reveal variants={scaleIn} className="culture-img-block" delay={0.1}>
              <img src="/lifestyle-shot.png" alt="The Harhoura Fishermen" />
              <div className="culture-caption">
                <strong>The Boats of Dawn</strong>
                <p>Every morning before 5am, Harhoura's fishermen push their blue wooden boats into the Atlantic. By the time the village wakes up, the catch is already back on the dock — sardines, sea bass, and whatever the ocean gave.</p>
              </div>
            </Reveal>

            <Reveal variants={fadeUp} className="culture-text-block" delay={0.2}>
              <h3 className="script" style={{ fontSize: '2.8rem', color: 'var(--sunset-pink)', marginBottom: '20px' }}>
                The rhythm of this coast is ancient.
              </h3>
              <p className="body-copy">
                Harhoura's culture is not separate from its sea — it's made of it. The fishermen who leave before sunrise. The women who sell argan oil and homemade khobz at the market before the heat arrives. The kids on mopeds cutting through the 6-way intersection in ways that still make visitors nervous.
              </p>
              <p className="body-copy">
                This is not a postcard coast. It's a living one. And Rosie Village exists exactly here — not above it, but <em>of it</em>. Our rooftop is the best seat in the house. But the show is what's happening at street level.
              </p>
            </Reveal>
          </div>

          {/* Timeline */}
          <Reveal className="timeline">
            <span className="tagline text-center" style={{ display: 'block', marginBottom: '50px' }}>A Timeline of the Coast</span>
            <div className="timeline-track">
              {[
                { year: '1900s', event: `Harhoura is a quiet fishing hamlet, known only to the Atlantic.` },
                { year: '1940s', event: `Rabat's elite begin building summer villas. The coast becomes an escape.` },
                { year: '1960s', event: `Golden era. Striped awnings, pool parties, and a cosmopolitan crowd discovers the Atlantic.` },
                { year: '1990s', event: `Urbanization. The coast grows but the soul of the village persists in fishing culture and family homes.` },
                { year: '2026', event: `Rosie Village opens. The revival begins. The stripes come back.` },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="timeline-item"
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="timeline-year">{item.year}</div>
                  <div className="timeline-dot" />
                  <div className="timeline-event">{item.event}</div>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===================== CHAPTER 4: THE TABLE ===================== */}
      <ChapterDivider number="04" title="The Philosophy of the Village Table" />

      <section id="taste" className="section taste-section">
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '70px', flexWrap: 'wrap' }}>
          <Reveal variants={slideLeft} style={{ flex: 1, minWidth: '300px' }}>
            <motion.div className="taste-img-wrapper" whileHover={{ scale: 1.02, transition: { duration: 0.5 } }}>
              <img src="/food-shot.png" alt="The Rosie Village Table" style={{ border: '10px solid var(--sun-kissed-yellow)', borderRadius: '4px' }} />
            </motion.div>
          </Reveal>

          <Reveal variants={slideRight} style={{ flex: 1, minWidth: '300px' }}>
            <span className="tagline">The Village Table — Simple, Honest, Coastal</span>
            <h2 className="script" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', color: 'var(--retro-palm-green)', marginBottom: '20px' }}>
              Sun-Drenched Flavors
            </h2>
            <p className="body-copy">
              At Rosie Village, we don't believe in menus that need translating. We believe in the philosophy of the Harhoura table: the freshest ingredients, the simplest preparations, and the long afternoon to enjoy them properly.
            </p>
            <p className="body-copy">
              Sardines from the boats below. Tomatoes from the interior. Ice-cold drinks condensating on your wrist. This is not fusion — it's Moroccan coastal food, done with love and a little bit of 60s flair.
            </p>

            <div className="taste-features">
              <motion.div className="taste-item" whileHover={{ x: 8, transition: { duration: 0.3 } }}>
                <h4 className="geometric" style={{ color: 'var(--sunset-pink)' }}>01 / THE DAWN CATCH</h4>
                <p>Grilled and served before noon — whatever the fishermen brought in. No menu. Just the story of the morning's sea.</p>
              </motion.div>
              <motion.div className="taste-item" whileHover={{ x: 8, transition: { duration: 0.3 } }}>
                <h4 className="geometric" style={{ color: 'var(--poolside-blue)' }}>02 / FROZEN RITUALS</h4>
                <p>Cold drinks with good names. The kind of thing you hold with both hands and watch the horizon with. Inspired by the Atlantic, mixed for the afternoon.</p>
              </motion.div>
              <motion.div className="taste-item" whileHover={{ x: 8, transition: { duration: 0.3 } }}>
                <h4 className="geometric" style={{ color: 'var(--retro-palm-green)' }}>03 / THE LATE PLATE</h4>
                <p>As the sun goes down and the road below hums, we bring out the small plates. Sharing food. Long conversations. No rush.</p>
              </motion.div>
            </div>

            <motion.a href="#community" className="btn btn-primary mt-20" style={{ display: 'inline-block' }} whileHover={{ scale: 1.05, rotate: -1 }} whileTap={{ scale: 0.97 }}>
              Taste the Story
            </motion.a>
          </Reveal>
        </div>
      </section>

      {/* ===================== MANIFESTO BAND ===================== */}
      <Reveal>
        <section className="manifesto-band">
          <div className="manifesto-inner">
            <p className="manifesto-text script">
              "We are not a restaurant with a view. We are not a café with nice chairs. We are the story of a coast — served hot, poured cold, and lived out loud."
            </p>
            <span className="manifesto-attribution">— The Founders, Harhoura 2026</span>
          </div>
        </section>
      </Reveal>

      {/* ===================== CHAPTER 5: ACTIVITIES ===================== */}
      <ChapterDivider number="05" title="What the Village Does When the Sun Moves" />

      <section className="section activities-section">
        <div className="container">
          <Reveal>
            <div className="text-center" style={{ marginBottom: '70px' }}>
              <span className="tagline">Beyond the Rooftop</span>
              <h2 className="script" style={{ fontSize: 'clamp(2.5rem, 4vw, 4rem)', color: 'var(--retro-palm-green)' }}>
                The Village Has Plans for You
              </h2>
              <p className="body-copy" style={{ maxWidth: '600px', margin: '20px auto 0' }}>
                Rosie Village is just the anchor. The coast is the playground. Here is what happens between coffee and sunset.
              </p>
            </div>
          </Reveal>

          <motion.div
            className="activities-grid"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            {[
              { emoji: '🏄', title: 'Atlantic Surf Sessions', body: `Harhoura's breaks are consistent and beautiful. We partner with local surf guides who know every rock and wave on this coast. Morning sessions before the wind picks up.` },
              { emoji: '🎣', title: `The Fishermen's Boat`, body: `Go out before sunrise with one of the harbor's veteran fishermen. See the coast from the water. Pull in your own breakfast. It changes how you understand a place.` },
              { emoji: '🚴', title: 'Coastal Bike Routes', body: `The road north along the Atlantic is one of the most beautiful cycling routes in Morocco. We have bikes. We have maps. The ocean does the rest.` },
              { emoji: '🌅', title: 'Sunset Rooftop Hours', body: `Between 6pm and 8pm, the light on the 6-way road is extraordinary. We set up the good chairs, play the right music, and let the sky do what it does.` },
              { emoji: '🎵', title: 'Village Nights', body: `Events, live music, and film screenings on the rooftop. We curate nights that feel like the 60s lived them — unhurried, generous, and slightly unforgettable.` },
              { emoji: '📖', title: 'The Harhoura Library', body: `A curated collection of coastal literature, Moroccan history, and travel journals. Use the co-working space. Bring your notebook. Overstay your welcome.` },
            ].map((act, i) => (
              <motion.div key={i} variants={fadeUp} className="activity-card" whileHover={{ y: -8, transition: { duration: 0.3 } }}>
                <div className="activity-emoji">{act.emoji}</div>
                <h3 className="geometric" style={{ color: 'var(--retro-palm-green)', marginBottom: '12px' }}>{act.title}</h3>
                <p>{act.body}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===================== CHAPTER 6: FOUNDER WAITLIST ===================== */}
      <ChapterDivider number="06" title="Be Here Before Anyone Else" />

      <section id="community" className="waitlist-section text-center">
        <Reveal className="waitlist-card">
          <span className="tagline" style={{ color: 'var(--retro-palm-green)' }}>Join the Village — Opening July 1st, 2026</span>
          <h2 className="script" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', margin: '20px 0', color: 'var(--retro-palm-green)' }}>
            Become a Founder Member
          </h2>
          <p className="body-copy" style={{ maxWidth: '550px', margin: '0 auto 40px' }}>
            Before the stripes go up and the first coffee is poured, there's an inner circle. The people who were here before July 1st, before the world found out. Founder Members get first access to reservations, exclusive events, and the kind of updates that feel like a letter from a good friend on the coast.
          </p>

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                className="waitlist-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <div className="form-row">
                  <div className="form-group">
                    <label>Your Name</label>
                    <input type="text" placeholder="e.g. Sofia Harhoura" required value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" placeholder="hello@yourcoast.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
                  </div>
                </div>
                <motion.button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: '100%', marginTop: '10px', padding: '20px', fontSize: '1rem' }}
                  whileHover={{ scale: 1.02, rotate: -0.5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Claim My Spot in the Village →
                </motion.button>
                <p style={{ marginTop: '15px', fontSize: '0.8rem', color: 'var(--text-muted)', opacity: 0.7 }}>
                  No spam. Just the Harhoura story, when it's ready.
                </p>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                className="success-message"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <h3 className="script" style={{ fontSize: '2.5rem', color: 'var(--retro-palm-green)' }}>You're in the Village. 🌊</h3>
                <p>We'll be in touch before July 1st with something worth waiting for.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </Reveal>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer id="contact">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col footer-brand">
              <h2 className="script" style={{ fontSize: '2.8rem', color: 'var(--sun-kissed-yellow)', marginBottom: '15px' }}>Rosie Village</h2>
              <p style={{ opacity: 0.75, lineHeight: 1.8, maxWidth: '280px' }}>
                The revival of Harhoura's golden era. Coffee, culture, coast, and community — perched above the 6-way road.
              </p>
              <p style={{ marginTop: '20px', opacity: 0.5, fontSize: '0.75rem', letterSpacing: '2px', textTransform: 'uppercase' }}>
                Opening July 1st, 2026
              </p>
            </div>
            <div className="footer-col">
              <h4>Explore</h4>
              <ul>
                <li><a href="#legacy">The Story</a></li>
                <li><a href="#experience">The Place</a></li>
                <li><a href="#taste">The Table</a></li>
                <li><a href="#community">Join the Village</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Connect</h4>
              <ul>
                <li><a href="#">Instagram</a></li>
                <li><a href="#">WhatsApp</a></li>
                <li><a href="#">TikTok</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Visit</h4>
              <p style={{ opacity: 0.75 }}>Main 6-Way Road<br />Harhoura, Rabat Region<br />Morocco</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 Rosie Village. A Harhoura Story.</p>
            <p>Made with love in Morocco. 🇲🇦</p>
          </div>
        </div>
      </footer>

    </div>
  )
}

export default App
