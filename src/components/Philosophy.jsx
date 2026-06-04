import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

export default function Philosophy() {
  const [ref, inView] = useInView(0.2)

  return (
    <section className="py-24 md:py-40 px-6 md:px-12 overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="label text-accent mb-4">My Philosophy</p>
            <div className="w-12 h-px bg-accent mb-6" />
            <p className="label text-muted leading-loose">
              The belief that drives every<br />
              creative decision I make.
            </p>
          </motion.div>

          <div className="relative">
            <motion.div
              className="absolute -top-4 -left-4 font-display text-[12rem] text-border/40 leading-none select-none pointer-events-none"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              "
            </motion.div>

            <motion.blockquote
              className="relative z-10 pt-8"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <p
                className="text-ink leading-tight"
                style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                  fontWeight: 300,
                  fontStyle: 'italic',
                }}
              >
                A brand is not just how it looks — it's how it makes people{' '}
                <span className="text-accent not-italic">feel.</span>
              </p>

              <div className="mt-10 flex items-center gap-4">
                <div className="w-12 h-px bg-border" />
                <p className="label text-muted">Design with intention, always.</p>
              </div>
            </motion.blockquote>
          </div>
        </div>

        {/* Values row */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 pt-16 border-t border-border"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          {[
            { title: 'Intentional', desc: 'Every element earns its place. Nothing is arbitrary.' },
            { title: 'Strategic', desc: 'Design that solves problems, not just decoration.' },
            { title: 'Honest', desc: 'Brands built on truth, not trends.' },
            { title: 'Memorable', desc: 'Work that stays with you long after you\'ve seen it.' },
          ].map((v) => (
            <div key={v.title} className="space-y-2">
              <h4 className="font-display text-2xl text-ink" style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic' }}>{v.title}</h4>
              <p className="text-sm text-muted leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
