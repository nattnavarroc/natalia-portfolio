import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const skillGroups = [
  {
    category: 'Design Tools',
    skills: [
      { name: 'Adobe Illustrator', level: 95 },
      { name: 'Adobe Photoshop', level: 90 },
      { name: 'Adobe Premiere', level: 82 },
      { name: 'Adobe InDesign', level: 88 },
      { name: 'Figma', level: 85 },
      { name: 'Canva', level: 98 },
    ],
  },
  {
    category: 'Strategy & Marketing',
    skills: [
      { name: 'Brand Strategy', level: 92 },
      { name: 'Meta Ads', level: 80 },
      { name: 'Content Marketing', level: 90 },
      { name: 'Social Media Strategy', level: 93 },
      { name: 'Art Direction', level: 88 },
      { name: 'Copywriting', level: 78 },
    ],
  },
]

function SkillBar({ name, level, delay }) {
  const [ref, inView] = useInView(0.1)

  return (
    <div ref={ref} className="group">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-muted group-hover:text-ink transition-colors">{name}</span>
        <span className="label text-accent">{level}%</span>
      </div>
      <div className="h-px bg-border relative overflow-visible">
        <motion.div
          className="absolute inset-y-0 left-0 bg-ink"
          style={{ height: 2, top: -0.5 }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-accent border-2 border-chalk"
          initial={{ left: 0, opacity: 0 }}
          animate={inView ? { left: `${level}%`, opacity: 1 } : { left: 0, opacity: 0 }}
          transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginLeft: -5 }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const [ref, inView] = useInView(0.1)

  return (
    <section className="bg-warm py-24 md:py-36 px-6 md:px-12" ref={ref}>
      <div className="max-w-7xl mx-auto">

        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="label text-accent mb-3">Capabilities</p>
          <h2 className="display-lg text-ink">Tools &amp; <em>Skills</em></h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, x: gi === 0 ? -30 : 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: gi * 0.2 }}
            >
              <p className="label text-muted mb-8 border-b border-border pb-4">{group.category}</p>
              <div className="space-y-7">
                {group.skills.map((skill, si) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={0.1 + si * 0.08 + gi * 0.2}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
