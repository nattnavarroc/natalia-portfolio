import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function Loader({ onComplete }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const duration = 1800
    const start = Date.now()
    const tick = () => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      setCount(Math.round(progress * 100))
      if (progress < 1) requestAnimationFrame(tick)
      else setTimeout(onComplete, 300)
    }
    requestAnimationFrame(tick)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[9000] bg-ink flex flex-col items-end justify-end p-8 md:p-16"
      exit={{ 
        clipPath: ['inset(0 0 0 0)', 'inset(0 0 100% 0)'],
        transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] }
      }}
    >
      <div className="flex items-end gap-8">
        <div className="w-64 h-px bg-chalk/20 relative overflow-hidden mb-3">
          <motion.div
            className="absolute inset-y-0 left-0 bg-accent"
            style={{ width: `${count}%` }}
          />
        </div>
        <span className="font-mono text-chalk/30 text-sm mb-1">{String(count).padStart(3, '0')}</span>
      </div>
      <div className="mt-4">
        <p className="label text-chalk/30">Loading portfolio</p>
      </div>
    </motion.div>
  )
}

const heroWords = ['Strategy.', 'Identity.', 'Direction.']

export default function Hero() {
  const [loaded, setLoaded] = useState(false)
  const [wordIndex, setWordIndex] = useState(0)

  useEffect(() => {
    if (!loaded) return
    const interval = setInterval(() => {
      setWordIndex(i => (i + 1) % heroWords.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [loaded])

  return (
    <>
      <AnimatePresence>
        {!loaded && <Loader onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      <section className="relative min-h-screen flex flex-col justify-between px-6 md:px-12 pt-32 pb-12 overflow-hidden">

        {/* Background texture */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-warm opacity-30" 
               style={{ clipPath: 'polygon(100% 0, 100% 100%, 30% 100%, 60% 0)' }} />
          <div className="absolute bottom-32 left-0 w-72 h-72 rounded-full bg-accent/5 blur-3xl" />
        </div>

        {/* Main headline */}
        <div className="flex-1 flex flex-col justify-center max-w-7xl mx-auto w-full">

          <motion.div
            className="overflow-hidden mb-2"
            initial={false}
          >
            <motion.p
              className="label text-muted"
              initial={{ y: 20, opacity: 0 }}
              animate={loaded ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              Graphic Designer & Brand Strategist
            </motion.p>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h1
              className="display-xl text-ink"
              initial={{ y: 120, opacity: 0 }}
              animate={loaded ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              Natalia
            </motion.h1>
          </div>

          <div className="overflow-hidden">
            <motion.h1
              className="display-xl text-ink italic"
              initial={{ y: 120, opacity: 0 }}
              animate={loaded ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              Navarro
            </motion.h1>
          </div>

          {/* Rotating word */}
          <motion.div
            className="flex items-center gap-4 mt-8"
            initial={{ opacity: 0 }}
            animate={loaded ? { opacity: 1 } : {}}
            transition={{ delay: 0.8 }}
          >
            <div className="h-px w-12 bg-accent" />
            <div className="overflow-hidden h-8">
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordIndex}
                  className="display-md text-accent block"
                  style={{ fontSize: 'clamp(1.2rem, 2vw, 2rem)' }}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -30, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  {heroWords[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Description + CTA */}
          <motion.div
            className="flex flex-col md:flex-row items-start md:items-end gap-8 mt-16 md:mt-20"
            initial={{ opacity: 0, y: 30 }}
            animate={loaded ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="body-lg text-muted max-w-md">
              I craft brand identities that don't just look beautiful — they say something true. Design is how strategy becomes visible.
            </p>
            <div className="flex items-center gap-6 md:ml-auto">
              <a
                href="#work"
                onClick={(e) => { e.preventDefault(); document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="group flex items-center gap-3 label text-ink hover:text-accent transition-colors"
              >
                View Work
                <span className="w-8 h-8 rounded-full border border-border flex items-center justify-center group-hover:border-accent group-hover:bg-accent group-hover:text-chalk transition-all duration-300">
                  →
                </span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom info bar */}
        <motion.div
          className="flex items-center justify-between border-t border-border pt-6 max-w-7xl mx-auto w-full"
          initial={{ opacity: 0 }}
          animate={loaded ? { opacity: 1 } : {}}
          transition={{ delay: 1.3, duration: 0.6 }}
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="label text-muted">Available for projects</span>
          </div>
          <span className="label text-muted hidden md:block">Ciudad Obregón, MX</span>
          <div className="flex gap-5">
            {['Instagram', 'LinkedIn', 'Behance'].map(s => (
              <a key={s} href="#" className="label text-muted hover:text-ink transition-colors">{s}</a>
            ))}
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute right-6 md:right-12 bottom-32 flex flex-col items-center gap-3"
          initial={{ opacity: 0 }}
          animate={loaded ? { opacity: 1 } : {}}
          transition={{ delay: 1.5 }}
        >
          <span className="label text-muted" style={{ writingMode: 'vertical-rl' }}>Scroll</span>
          <motion.div
            className="w-px h-16 bg-border overflow-hidden"
          >
            <motion.div
              className="w-full bg-accent"
              animate={{ height: ['0%', '100%', '0%'], y: ['0%', '0%', '100%'] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            />
          </motion.div>
        </motion.div>
      </section>
    </>
  )
}
