# Prajwal Patil Portfolio

A Next.js portfolio website for showcasing software engineering, AI, projects, experience, and skills.

## Project Structure

```text
portfolio-website/
├── app/
│   ├── globals.css       # Global styles and Tailwind CSS import
│   ├── layout.tsx        # Root layout, page metadata, and shared HTML shell
│   └── page.tsx          # Main portfolio page, content data, and UI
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
