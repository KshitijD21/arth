# Arth Compliance Solutions WebsiteThis is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

A modern, responsive B2B compliance consulting website built with Next.js 16, TypeScript, Tailwind CSS, Framer Motion, and ShadCN UI components.## Getting Started

## 🎨 Design SystemFirst, run the development server:

### Color Palette (60/30/10 Rule)```bash

- **Primary (60%)**: Dark blue/gray `#181C20` - Professional, trustworthy basenpm run dev

- **Secondary (30%)**: Soft neutral `#F5F6FA` - Cards and sections# or

- **Accent (10%)**: Neon emerald `#34D399` - CTAs, highlights, and hover effectsyarn dev

# or

### Typographypnpm dev

- **Font**: Inter (Google Fonts) - Modern, geometric sans-serif# or

- Clean, legible body text with bold, large headlinesbun dev

```

### Key Features

- ✅ Fully responsive (Mobile, Tablet, Desktop, Ultra-wide)Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

- ✅ Smooth scroll animations with Framer Motion

- ✅ Accessible design with ARIA labels and reduced motion supportYou can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

- ✅ SEO optimized with proper meta tags

- ✅ Dark mode ready color systemThis project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

- ✅ Performance optimized with lazy loading

## Learn More

## 📁 Project Structure

To learn more about Next.js, take a look at the following resources:

```

arth/- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.

├── src/- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

│ ├── app/

│ │ ├── layout.tsx # Root layout with metadataYou can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

│ │ ├── page.tsx # Home page with all sections

│ │ ├── globals.css # Global styles and design system## Deploy on Vercel

│ │ └── favicon.ico # Site favicon

│ ├── components/The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

│ │ ├── Navbar.tsx # Sticky navigation with scrollspy

│ │ ├── HeroSection.tsx # Hero with animated elementsCheck out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

│ │ ├── WhyChooseUs.tsx # Value propositions with stats
│ │ ├── Services.tsx # Expandable service cards
│ │ ├── Industries.tsx # Industry grid with icons
│ │ ├── ClientsGrid.tsx # Client logo grid
│ │ ├── Testimonials.tsx # Testimonial carousel
│ │ ├── AboutUs.tsx # About, Mission, Vision, Approach
│ │ ├── ContactForm.tsx # Contact form with validation
│ │ ├── Footer.tsx # Footer with links and SEO
│ │ └── ui/ # Reusable UI components
│ ├── data/ # Data files for content
│ ├── styles/ # Design system configs
│ └── lib/ # Utility functions
├── public/
│ └── blank.png # Placeholder image
└── README.md

````

## 🚀 Getting Started

### Installation

1. Install dependencies
```bash
pnpm install
````

2. Run the development server

```bash
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## 📱 Responsive Breakpoints

- **Mobile**: ≤640px - Hamburger menu, stacked content
- **Tablet**: 641px-1023px - Two-column layouts
- **Desktop**: ≥1024px - Multi-column, hover states
- **Ultra-wide**: >1536px - Max-width constraints

## 🎭 Sections

1. **Header/Navigation** - Sticky header with smooth scroll
2. **Hero** - Bold headline with animated background
3. **Why Choose Us** - 5 feature cards with stats
4. **Services** - 6 expandable service cards
5. **Industries** - 12 industry badges
6. **Clients** - Grid of 12+ client logos
7. **Testimonials** - Carousel with 4 testimonials
8. **About Us** - Mission, Vision, 4-step Approach
9. **Contact** - Form with contact info
10. **Footer** - Links, social, SEO keywords

## 🎨 Customization

### Replace Placeholder Images

All images use `/blank.png`. Add your images to `/public` and update paths in:

- `HeroSection.tsx`
- `AboutUs.tsx`
- `ClientsGrid.tsx`

### Update Content

- **Testimonials**: `/src/data/testimonials.ts`
- **Clients**: `/src/data/clients.ts`
- **Industries**: `/src/data/industries.ts`
- **Services**: `/src/components/Services.tsx`
- **Contact**: `/src/components/ContactForm.tsx` and `Footer.tsx`

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **UI Components**: Custom ShadCN-inspired
- **Fonts**: Inter (Google Fonts)

## 📞 Contact

- **Email**: info@arthcompliance.in
- **Phone**: +91 8369358917
- **Location**: Mumbai, India

## 🚀 Deployment

```bash
pnpm build
pnpm start
```

Deploy to Vercel, Netlify, or any Node.js hosting platform.

---

Built with excellence for Arth Compliance Solutions
