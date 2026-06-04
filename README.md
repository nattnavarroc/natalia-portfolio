# Natalia Navarro — Portfolio

Graphic Designer & Brand Strategist portfolio built with React + Tailwind CSS + Framer Motion.

## Stack

- **React 18** + Vite
- **Tailwind CSS** — utility-first styling
- **Framer Motion** — all animations and transitions
- **Google Fonts** — Cormorant Garamond (display) + DM Sans (body) + DM Mono

## Local Development

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deploy to Netlify

### Option 1 — Netlify CLI (recommended)

```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir=dist
```

### Option 2 — Netlify Dashboard (drag & drop)

1. Run `npm run build`
2. Go to [app.netlify.com](https://app.netlify.com)
3. Drag the `dist/` folder onto the deploy zone

### Option 3 — GitHub + Netlify (auto-deploy)

1. Push to GitHub
2. Connect repo in Netlify dashboard
3. Build command: `npm run build`
4. Publish directory: `dist`

The `netlify.toml` file at the root handles all config automatically.

## Customization

### Personal info
- **Name / headline**: `src/components/Hero.jsx`
- **About text**: `src/components/About.jsx`
- **Email**: `src/components/Contact.jsx` and `src/components/Navigation.jsx`
- **Social links**: `src/components/Contact.jsx`

### Projects
Edit the `projects` array in `src/components/Work.jsx`. Each project has:
- `name`, `category`, `year`, `color` (card background), `textColor`, `accentColor`
- `summary`, `problem`, `objective`, `strategy`, `solution`, `result`
- `tags` array

### Colors
Edit `tailwind.config.js` to change the palette:
```js
colors: {
  ink: '#0A0A0A',      // primary dark
  chalk: '#F5F4F0',    // primary light  
  warm: '#EDE9E1',     // warm background
  accent: '#C8A96E',   // gold accent
  muted: '#8C8680',    // muted text
  border: '#D4CFC6',   // border color
}
```

### Fonts
Update the Google Fonts link in `index.html` and `fontFamily` in `tailwind.config.js`.

## Performance

- Production bundle: ~295 KB JS (94 KB gzipped)
- CSS: 20 KB (4.7 KB gzipped)
- Fonts loaded from Google Fonts CDN
- All animations use GPU-accelerated properties (transform, opacity)
