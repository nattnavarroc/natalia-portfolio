import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

export default function Contact() {
  const [ref, inView] = useInView(0.1)
  const [hoveredLink, setHoveredLink] = useState(null)

  const links = [
    { label: 'Email', value: 'natalia@natalia-navarro.com', href: 'mailto:natalia@natalia-navarro.com' },
    { label: 'Instagram', value: '@natalianavarro.design', href: '#' },
    { label: 'LinkedIn', value: 'Natalia Navarro', href: '#' },
    { label: 'Behance', value: 'natalianavarro', href: '#' },
  ]

  return (
    <section id="contact" className="bg-ink py-24 md:py-40 px-6 md:px-12 overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">

          {/* Left */}
          <div>
            <motion.p
              className="label text-accent mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              Let's Work Together
            </motion.p>

            <motion.h2
              className="display-lg text-chalk mb-8"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              Ready to build something{' '}
              <em className="text-accent">unforgettable?</em>
            </motion.h2>

            <motion.p
              className="body-lg text-chalk/50 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              Whether you're launching a new brand, refreshing an existing identity, or need a strategic partner for your marketing — I'd love to hear about your project.
            </motion.p>

            <motion.a
              href="mailto:natalia@natalia-navarro.com"
              className="inline-flex items-center gap-4 group"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
            >
              <span
                className="text-chalk transition-colors group-hover:text-accent"
                style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontStyle: 'italic' }}
              >
                natalia@natalia-navarro.com
              </span>
              <span className="w-10 h-10 rounded-full border border-chalk/20 flex items-center justify-center text-chalk group-hover:border-accent group-hover:bg-accent transition-all duration-300">
                →
              </span>
            </motion.a>
          </div>

          {/* Right: Links */}
          <motion.div
            className="flex flex-col justify-end"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="space-y-0 border-t border-chalk/10">
              {links.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="group flex items-center justify-between py-5 border-b border-chalk/10 hover:border-accent/30 transition-colors"
                  onMouseEnter={() => setHoveredLink(i)}
                  onMouseLeave={() => setHoveredLink(null)}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                >
                  <div>
                    <p className="label text-chalk/30 mb-1">{link.label}</p>
                    <p className="text-chalk group-hover:text-accent transition-colors">{link.value}</p>
                  </div>
                  <span className={`label transition-all duration-300 ${hoveredLink === i ? 'text-accent translate-x-0 opacity-100' : 'text-chalk/20 -translate-x-2 opacity-0'}`}>
                    ↗
                  </span>
                </motion.a>
              ))}
            </div>

            <div className="mt-10 pt-10 border-t border-chalk/10">
              <p className="label text-chalk/30 mb-2">Currently based in</p>
              <p className="text-chalk/70">Ciudad Obregón, Sonora, México</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <p className="label text-green-400/70">Available for new projects</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
