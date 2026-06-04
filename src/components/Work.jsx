import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const projects = [
  {
    id: 1,
    index: '01',
    name: 'Break Coffee',
    category: 'Brand Identity · Social Media',
    year: '2024',
    color: '#1A1AFF',
    textColor: '#F5F4F0',
    accentColor: '#F5F4F0',
    summary: 'A bold, energetic brand identity for a coffee shop positioned around padel culture.',
    problem: 'Break Coffee needed a brand that could stand out in a saturated coffee market while building a genuine connection with the padel and sports community.',
    objective: 'Create a bold, unforgettable visual identity that positions Break Coffee as the go-to premium café for active, urban people who take their breaks seriously.',
    strategy: 'We anchored the brand in the energy of sport — bold typography, electric blue palette, and playful copy like "Take a Break" as both a command and a rally cry. Leveraging the padel court aesthetic for visual tension.',
    solution: 'A high-contrast blue-and-white system with a custom serif logotype, irreverent social content mixing humor and lifestyle photography, and a grid that feels like a curated editorial feed.',
    result: 'A cohesive Instagram presence with consistent visual language, viral-worthy posts mixing memes with product photography, and a distinct brand voice in a competitive market.',
    tags: ['Branding', 'Social Media', 'Photography Direction', 'Copywriting'],
  },
  {
    id: 2,
    index: '02',
    name: 'Chaos Studio',
    category: 'Brand Strategy · Visual Identity',
    year: '2024',
    color: '#0A0A0A',
    textColor: '#F5F4F0',
    accentColor: '#C8A96E',
    summary: 'Brand Bible and complete identity system for a creative strategy studio.',
    problem: 'CHAOS needed a brand system that could practice what it preached — turning the concept of creative chaos into a coherent, powerful identity without sanitizing its edge.',
    objective: 'Build a brand architecture that feels like an authoritative creative studio: confident, provocative, and impossible to confuse with anyone else.',
    strategy: 'The name became the concept. We used typographic experimentation — letters that literally misbehave — as the visual metaphor for "creative chaos with intention." Each letter of CHAOS maps to a brand pillar.',
    solution: 'A black-and-cream palette with a custom logo where letterforms break apart and reassemble, bold statements as design elements, and a voice that asks uncomfortable questions by design.',
    result: 'A complete Brand Bible establishing philosophy, voice, values, color system, typography, and usage guidelines — a studio that now looks as sharp as the work it produces.',
    tags: ['Brand Strategy', 'Identity System', 'Brand Bible', 'Art Direction'],
  },
  {
    id: 3,
    index: '03',
    name: 'Zaia Marketing',
    category: 'Visual Identity · Manual de Marca',
    year: '2024',
    color: '#C86733',
    textColor: '#F5F4F0',
    accentColor: '#EDE9E1',
    summary: 'A warm, distinctive identity for a marketing agency with a retro-modern personality.',
    problem: 'Zaia needed a visual identity that felt warm, human, and memorable — not another cold blue tech-agency brand.',
    objective: 'Design an identity that communicates approachability and creativity, positioning Zaia as a strategic partner that brings personality to every project.',
    strategy: 'A burnt orange palette with organic, fluid letterforms communicates warmth and movement. The Z mark — abstracted into a flowing symbol — becomes instantly recognizable across touchpoints.',
    solution: 'Custom logotype with a hand-crafted Z mark, terracotta color system, brand manual covering logo usage across notebooks, mugs, bags, and business cards. Every touchpoint feels intentional and cohesive.',
    result: 'A complete brand manual with primary and alternate logo versions, full color system, and product mockups that show the identity working beautifully in the real world.',
    tags: ['Logo Design', 'Brand Manual', 'Mockup Design', 'Color System'],
  },
  {
    id: 4,
    index: '04',
    name: 'Wooz Wear',
    category: 'Brand Identity · Strategy',
    year: '2024',
    color: '#FF6B9D',
    textColor: '#F5F4F0',
    accentColor: '#FFD93D',
    summary: 'Brand identity for Ciudad Obregón\'s first sustainable clothing rental platform.',
    problem: 'Wooz needed to communicate a dual value proposition: fashion-forward styling for creatives AND sustainable, conscious consumption — without the brand feeling preachy or dull.',
    objective: 'Create a vibrant, editorial identity that makes sustainability feel desirable, not obligatory, targeting stylists, photographers, and fashion-forward young women.',
    strategy: 'Lean into maximalist energy as the visual antithesis of fast fashion. The brand should feel abundant, joyful, and exciting — because renting more means wasting less.',
    solution: 'A bold pink-orange-yellow palette, a flowing script logo that feels luxurious, and a social strategy with real inventory photography and content like "1 prenda, 3 looks" to demonstrate versatility.',
    result: 'A distinctive Instagram presence with 9,751 followers and a cohesive feed aesthetic that consistently communicates the brand\'s circular fashion mission.',
    tags: ['Brand Identity', 'Social Strategy', 'Content Design', 'Sustainability'],
  },
  {
    id: 5,
    index: '05',
    name: 'Bond by Graham',
    category: 'Brand Design · Marketing',
    year: '2025',
    color: '#7C3AED',
    textColor: '#F5F4F0',
    accentColor: '#D8B4FE',
    summary: 'Complete brand and marketing strategy for a premium boxing and personal training gym.',
    problem: 'The fitness market is saturated with generic gym brands. Bond needed to stand apart by positioning training as a transformative experience, not just a workout.',
    objective: 'Build a brand that communicates exclusivity, results, and community — attracting both young athletes and corporate wellness clients in Ciudad Obregón.',
    strategy: 'The "Bond" concept centers on connection — to your best self, your community, and your goals. A premium purple palette signals exclusivity while remaining approachable. The brand system supports multiple membership tiers.',
    solution: 'Mission/vision/values framework, social media strategy with clear KPIs, business canvas, audience research data, and a content calendar targeting 100K follower growth.',
    result: 'A strategic foundation for market entry — from brand architecture to social channel strategy — with projected reach metrics and engagement benchmarks.',
    tags: ['Brand Strategy', 'Social Media', 'Market Research', 'Business Strategy'],
  },
  {
    id: 6,
    index: '06',
    name: 'Sh*t Happens',
    category: 'Campaign Design · Social Media',
    year: '2024',
    color: '#1A1A2E',
    textColor: '#F5F4F0',
    accentColor: '#FF6B6B',
    summary: 'A multi-phase social media campaign for a self-help journal brand targeting gen Z.',
    problem: 'A journaling product needed to build awareness from zero without a traditional launch budget — using only organic social content and the founder\'s authentic voice.',
    objective: 'Design a content campaign that builds trust gradually: first establishing the founder\'s voice, then teasing the product, then driving purchases.',
    strategy: 'A three-stage approach: Pioneer Phase (voice building with raw, honest content), Competitive Phase (product reveals with strategic mockups), and Launch Phase (conversion-focused posts). Every post analyzed for engagement.',
    solution: 'Colorful, playful typography system with a brand voice that says "sh*t happens and that\'s okay." Content mix of vlogs, motivational posts, "sabías que" facts, and product reveals across Instagram and TikTok.',
    result: 'Organic reach of 8,530 views on top reel, 4,560 accounts reached on best-performing content, and a content calendar delivering 8 pieces per week across platforms.',
    tags: ['Campaign Design', 'Content Strategy', 'Instagram', 'TikTok'],
  },
]

function ProjectCard({ project, isActive, onClick }) {
  return (
    <motion.div
      className="border-b border-border cursor-pointer group"
      data-cursor="hover"
      onClick={onClick}
    >
      <div className="flex items-center justify-between py-6 md:py-8">
        <div className="flex items-baseline gap-6 md:gap-12">
          <span className="label text-border group-hover:text-accent transition-colors">{project.index}</span>
          <div>
            <h3 className="display-md text-ink group-hover:text-accent transition-colors" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
              {project.name}
            </h3>
            <p className="label text-muted mt-1 hidden md:block">{project.category}</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <span className="label text-muted hidden lg:block">{project.year}</span>
          <motion.div
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted group-hover:border-accent group-hover:text-accent group-hover:bg-accent group-hover:text-chalk transition-all duration-300"
            animate={{ rotate: isActive ? 45 : 0 }}
          >
            +
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-10">
              {/* Color swatch header */}
              <div
                className="w-full h-40 md:h-64 rounded-2xl mb-8 flex items-end p-8 relative overflow-hidden"
                style={{ backgroundColor: project.color }}
              >
                <div className="absolute inset-0 opacity-10"
                     style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 11px)' }} />
                <div className="relative z-10">
                  <p className="label mb-2" style={{ color: project.accentColor, opacity: 0.7 }}>{project.category}</p>
                  <h4 className="display-md" style={{ color: project.textColor }}>{project.name}</h4>
                </div>
                <div className="ml-auto flex gap-2 relative z-10">
                  {project.tags.slice(0, 2).map(tag => (
                    <span key={tag} className="label px-3 py-1.5 rounded-full border text-xs" style={{ borderColor: `${project.textColor}30`, color: project.textColor, opacity: 0.7 }}>{tag}</span>
                  ))}
                </div>
              </div>

              {/* Case study grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: 'Problem', text: project.problem },
                  { label: 'Objective', text: project.objective },
                  { label: 'Strategy', text: project.strategy },
                  { label: 'Result', text: project.result },
                ].map(({ label, text }) => (
                  <div key={label} className="space-y-3">
                    <p className="label text-accent">{label}</p>
                    <p className="text-sm text-muted leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-8">
                {project.tags.map(tag => (
                  <span key={tag} className="label text-muted px-3 py-1.5 rounded-full border border-border text-xs">{tag}</span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Work() {
  const [activeId, setActiveId] = useState(null)
  const [ref, inView] = useInView()

  const toggle = (id) => setActiveId(prev => prev === id ? null : id)

  return (
    <section id="work" className="py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto" ref={ref}>

      {/* Section header */}
      <motion.div
        className="flex items-end justify-between mb-16"
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div>
          <p className="label text-accent mb-3">Selected Work</p>
          <h2 className="display-lg text-ink">Featured <em>Projects</em></h2>
        </div>
        <p className="label text-muted hidden md:block">{projects.length} Case Studies</p>
      </motion.div>

      {/* Projects list */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.3 }}
      >
        <div className="border-t border-border">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isActive={activeId === project.id}
              onClick={() => toggle(project.id)}
            />
          ))}
        </div>
      </motion.div>
    </section>
  )
}
