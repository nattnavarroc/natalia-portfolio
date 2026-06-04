import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const services = [
  {
    number: '01',
    title: 'Branding',
    description: 'Complete brand identity systems built from strategy first. Logo, color, typography, voice — every element designed to work as a coherent whole.',
    deliverables: ['Logo & Symbol System', 'Color Palette', 'Typography System', 'Brand Guidelines'],
  },
  {
    number: '02',
    title: 'Visual Identity',
    description: 'Translating brand strategy into a distinctive visual language. From stationary to signage, every touchpoint communicates your brand.',
    deliverables: ['Brand Manual', 'Stationery Design', 'Packaging', 'Mockup Library'],
  },
  {
    number: '03',
    title: 'Social Media Design',
    description: 'Feed strategies, content templates, and graphic systems that make your Instagram, TikTok, and LinkedIn feel cohesive and compelling.',
    deliverables: ['Content Templates', 'Feed Aesthetic', 'Story Formats', 'Reel Graphics'],
  },
  {
    number: '04',
    title: 'Marketing Strategy',
    description: 'Data-driven digital marketing plans with clear objectives, target audiences, and KPIs. Strategy that connects design to business results.',
    deliverables: ['Campaign Planning', 'Meta Ads Strategy', 'Audience Research', 'Performance Metrics'],
  },
  {
    number: '05',
    title: 'Content Creation',
    description: 'Editorial content design for brands that want to say something worth reading. Photography direction, copywriting, and visual storytelling.',
    deliverables: ['Art Direction', 'Copywriting', 'Carousel Design', 'Campaign Assets'],
  },
]

export default function Services() {
  const [ref, inView] = useInView(0.1)

  return (
    <section id="services" className="py-24 md:py-36 px-6 md:px-12" ref={ref}>
      <div className="max-w-7xl mx-auto">

        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="label text-accent mb-3">What I Do</p>
          <h2 className="display-lg text-ink">Services &amp; <em>Expertise</em></h2>
        </motion.div>

        <div className="space-y-0">
          {services.map((service, i) => (
            <motion.div
              key={service.number}
              className="group border-b border-border py-10 grid grid-cols-1 md:grid-cols-[80px_1fr_1fr] gap-6 hover:bg-warm/40 transition-colors duration-300 px-4 -mx-4 rounded-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.1, duration: 0.6 }}
            >
              <span className="label text-border group-hover:text-accent transition-colors pt-1">{service.number}</span>

              <div>
                <h3 className="display-md mb-3 group-hover:text-accent transition-colors" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)' }}>
                  {service.title}
                </h3>
                <p className="text-muted leading-relaxed">{service.description}</p>
              </div>

              <div className="md:pl-8">
                <p className="label text-muted mb-3">Deliverables</p>
                <ul className="space-y-2">
                  {service.deliverables.map(d => (
                    <li key={d} className="flex items-center gap-3 text-sm text-muted">
                      <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
