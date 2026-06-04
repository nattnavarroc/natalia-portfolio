export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink border-t border-chalk/5 px-6 md:px-12 py-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">

        <p className="label text-chalk/20">© {year} Natalia Navarro. All rights reserved.</p>

        <div className="flex items-center gap-2">
          <div className="w-1 h-1 rounded-full bg-accent" />
          <p className="label text-chalk/20">Designed & built with intention.</p>
        </div>

        <p className="label text-chalk/20">Ciudad Obregón, MX</p>
      </div>
    </footer>
  )
}
