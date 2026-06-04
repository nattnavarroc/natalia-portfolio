import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const stats = [
  { number: '6+', label: 'Brands Built' },
  { number: '3+', label: 'Years Designing' },
  { number: '100%', label: 'Dedication' },
  { number: '∞', label: 'Ideas' },
]

export default function About() {
  const [ref, inView] = useInView(0.1)

  return (
    <section id="about" className="bg-ink text-chalk py-24 md:py-36 px-6 md:px-12" ref={ref}>
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left: Text */}
          <div>
            <motion.p
              className="label text-accent mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              About Me
            </motion.p>

            <motion.h2
              className="display-lg text-chalk mb-10"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              Design is how{' '}
              <em className="text-accent">strategy</em>{' '}
              becomes visible.
            </motion.h2>

            <motion.div
              className="space-y-5 text-chalk/60"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.25 }}
            >
              <p className="body-lg">
                I'm Natalia Navarro, a graphic designer and brand strategist based in Ciudad Obregón, Sonora. My work lives at the intersection of visual craft and strategic thinking — where beautiful things happen to also make sense.
              </p>
              <p className="text-base leading-relaxed">
                My passion for branding started with a simple realization: most brands don't fail because of bad design — they fail because of unclear identity. Before a single pixel is placed, I ask the uncomfortable questions. Who are you, really? What do you refuse to be? Why should anyone care?
              </p>
              <p className="text-base leading-relaxed">
                I've had the privilege of building brands across industries — from specialty coffee to sustainable fashion, from boxing gyms to creative studios. Each project has sharpened my belief that design without direction is decoration.
              </p>
            </motion.div>

            <motion.div
              className="mt-10 flex flex-wrap gap-3"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
            >
              {['Branding', 'Adobe Suite', 'Figma', 'Meta Ads', 'Brand Strategy', 'Content Design'].map(tag => (
                <span key={tag} className="label text-chalk/50 px-3 py-2 rounded-full border border-chalk/10 text-xs hover:border-accent hover:text-accent transition-colors">
                  {tag}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right: Stats + portrait area */}
          <div>
            {/* Decorative portrait block */}
            <motion.div
              className="relative mb-12 aspect-[4/5] max-w-sm rounded-2xl overflow-hidden bg-warm/10"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Placeholder portrait — a design composition */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full h-full">
                  {/* Background circle */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full bg-accent/15" />
                  {/* Decorative lines */}
                  <div className="absolute bottom-8 left-8 right-8">
                    <div className="h-px bg-chalk/20 mb-3" />
                    <div className="h-px bg-chalk/10 mb-3 ml-8" />
                    <div className="h-px bg-chalk/20 mb-3 mr-16" />
                  </div>
                  {/* Initial monogram */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-8xl text-chalk/10 font-light select-none" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '10rem', lineHeight: 1 }}>N</span>
                  </div>
                  {/* Corner accent */}
                  <div className="absolute top-6 right-6 w-12 h-12 rounded-full border border-accent/30 flex items-center justify-center">
                    <span className="label text-accent text-xs">NN</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="border border-chalk/10 rounded-xl p-6 hover:border-accent/40 transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
                >
                  <p className="font-display text-4xl text-chalk font-light" style={{ fontFamily: 'Cormorant Garamond, serif' }}>{stat.number}</p>
                  <p className="label text-chalk/40 mt-2">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
