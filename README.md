# Prajwal Patil Portfolio

A Next.js portfolio website for showcasing software engineering, AI, projects, experience, and skills.

## Project Structure

```text
portfolio-website/
├── app/
│   ├── content.ts        # All text, links, and data: edit this to update the site
│   ├── page.tsx          # Page sections and layout
│   ├── components/       # Navigation, career timeline, and queue-wait chart
│   ├── images/           # Project screenshots
│   ├── globals.css       # Colors, type styles, and Tailwind CSS import
│   ├── layout.tsx        # Root layout, font, and page metadata
│   └── icon.svg          # Browser tab icon
├── public/               # Static assets served from the site root
├── next.config.mjs       # Next.js configuration
├── postcss.config.mjs    # PostCSS and Tailwind CSS configuration
├── next-env.d.ts         # Next.js TypeScript declarations
├── tsconfig.json         # TypeScript compiler configuration
├── package.json          # Project metadata, dependencies, and npm scripts
└── package-lock.json     # Locked dependency versions
```

The `.next/` and `node_modules/` directories are generated locally and are not source files.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Scripts

- `npm run dev` - Start the development server
- `npm run build` - Create a production build
- `npm run start` - Start the production server
- `npm run lint` - Run lint checks
