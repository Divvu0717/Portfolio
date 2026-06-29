# Pendyala Divya – Portfolio

Modern, ATS-friendly e-portfolio for a Node.js Backend Developer.

## Tech Stack
- **Next.js 14** with TypeScript
- **Tailwind CSS** for styling
- **Lucide React** for icons
- Dark/light mode with localStorage persistence
- Animated counters, terminal hero, SVG API node illustration
- SEO metadata & Open Graph tags

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or connect the GitHub repo to [vercel.com](https://vercel.com) for auto-deployments.

## Customization Checklist

- [ ] Replace `/public/resume.pdf` with your actual resume file
- [ ] Update phone number in `ContactSection` (search `+91 XXXXXXXXXX`)
- [ ] Add your actual Vercel domain to `og:url` and `canonical` in `<Head>`
- [ ] Update `og:image` with a preview screenshot once deployed

## Project Structure

```
portfolio/
├── pages/
│   ├── _app.tsx         # Global app wrapper
│   ├── _document.tsx    # Font preloads
│   └── index.tsx        # All sections (single page)
├── styles/
│   └── globals.css      # CSS variables, animations, utilities
├── public/
│   └── resume.pdf       # Add your resume here
├── tailwind.config.ts
├── next.config.js
└── package.json
```

## Sections

1. **Hero** – Name, title, terminal card, social links, CTA buttons
2. **About** – Bio, animated stats counters, API node SVG illustration
3. **Experience** – Timeline card for Moironix Soft Solutions
4. **Projects** – VHS (Govt), Voltedz (EdTech), S-Cuts (SaaS)
5. **Skills** – Categorized badges + Professional Strengths + Education
6. **Contact** – Contact cards + form with validation
7. **Footer** – Social links + credit line
