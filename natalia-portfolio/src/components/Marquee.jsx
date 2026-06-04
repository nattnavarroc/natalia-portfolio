export default function Marquee() {
  const items = [
    'Brand Identity', '✦', 'Visual Strategy', '✦',
    'Digital Marketing', '✦', 'Social Media', '✦',
    'Content Design', '✦', 'Art Direction', '✦',
    'Brand Identity', '✦', 'Visual Strategy', '✦',
    'Digital Marketing', '✦', 'Social Media', '✦',
    'Content Design', '✦', 'Art Direction', '✦',
  ]

  return (
    <div className="py-5 border-y border-border overflow-hidden bg-ink">
      <div className="flex gap-12 animate-marquee whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className={`label flex-shrink-0 ${item === '✦' ? 'text-accent text-base' : 'text-chalk/50'}`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
