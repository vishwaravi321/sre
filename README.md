# SRE Services Website

A modern, professional website for an SRE (Site Reliability Engineering) as a Service business targeting MSME tech startups.

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Heroicons** - Beautiful SVG icons

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
project/
├── app/
│   ├── about/          # About page
│   ├── contact/        # Contact page
│   ├── services/       # Services page
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Homepage
├── components/
│   ├── Footer.tsx      # Footer component
│   └── Navbar.tsx      # Navigation component
└── public/             # Static assets
```

## Features

- 🎨 Modern, professional design
- 📱 Fully responsive layout
- ⚡ Fast performance with Next.js
- 🎯 SEO-friendly structure
- 🧩 Reusable components
- 💼 Business-focused content

## Customization

You can customize the website by:

1. **Branding**: Update colors in `tailwind.config.ts`
2. **Content**: Edit page content in `app/` directory
3. **Contact Info**: Update contact details in `components/Footer.tsx` and `app/contact/page.tsx`
4. **Metadata**: Modify SEO metadata in `app/layout.tsx`

## Build for Production

```bash
npm run build
npm start
```

## Deployment

This Next.js application can be deployed on platforms like:

- Vercel (recommended)
- Netlify
- AWS Amplify
- Any Node.js hosting platform

## License

This project is private and proprietary.

