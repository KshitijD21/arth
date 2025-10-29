# 🎨 Customization Guide - Arth Compliance Solutions

## Quick Customization Checklist

### 1. Replace Placeholder Images

All images currently use `/public/blank.png`. Here's where to replace them:

#### Hero Section Image

**File**: `/src/components/HeroSection.tsx`
**Line**: ~100

```tsx
<Image
  src="/your-hero-image.jpg" // Change this
  alt="Professional compliance consulting team"
  width={600}
  height={600}
/>
```

#### About Us Image

**File**: `/src/components/AboutUs.tsx`
**Line**: ~60

```tsx
<Image
  src="/about-team.jpg" // Change this
  alt="About Arth Compliance team"
  width={600}
  height={400}
/>
```

#### Client Logos

**File**: `/src/data/clients.ts`
Update each client's logo path:

```tsx
export const clients = [
  { id: 1, name: "Tech Innovations", logo: "/logos/client-1.png" },
  { id: 2, name: "Global Finance", logo: "/logos/client-2.png" },
  // ... update all 12 clients
];
```

### 2. Update Contact Information

#### Email & Phone

**Files**:

- `/src/components/ContactForm.tsx` (Line ~45)
- `/src/components/Footer.tsx` (Line ~80)

```tsx
{
  icon: Mail,
  label: 'Email',
  value: 'your-email@company.com',  // Change this
  href: 'mailto:your-email@company.com',
},
{
  icon: Phone,
  label: 'Phone',
  value: '+91 YOUR-NUMBER',  // Change this
  href: 'tel:+91YOURNUMBER',
}
```

#### Office Address

**File**: `/src/components/ContactForm.tsx`

```tsx
{
  icon: MapPin,
  label: 'Address',
  value: 'Your Address Here',  // Change this
  href: null,
}
```

### 3. Update Testimonials

**File**: `/src/data/testimonials.ts`

Add/edit testimonials:

```tsx
export const testimonials = [
  {
    id: 1,
    quote: "Your client's testimonial here...",
    author: "Client Name",
    company: "Company Name",
    role: "Job Title",
  },
  // Add more testimonials
];
```

### 4. Update Services

**File**: `/src/components/Services.tsx` (Line ~14)

Modify the services array:

```tsx
const services = [
  {
    icon: YourIcon, // Import from lucide-react
    title: "Your Service",
    description: "Service description",
    details: [
      "Detail point 1",
      "Detail point 2",
      // ...
    ],
  },
  // Add more services
];
```

### 5. Customize Colors

**File**: `/src/styles/colors.ts`

Change the color palette:

```tsx
export const colors = {
  primary: {
    DEFAULT: "#YOUR-COLOR", // Change primary color
    lighter: "#YOUR-LIGHTER",
    darker: "#YOUR-DARKER",
  },
  accent: {
    DEFAULT: "#YOUR-ACCENT", // Change accent color
    light: "#YOUR-ACCENT-LIGHT",
    dark: "#YOUR-ACCENT-DARK",
  },
  // ...
};
```

Then update Tailwind classes throughout:

- `bg-[#34D399]` → `bg-[#YOUR-ACCENT]`
- `text-[#34D399]` → `text-[#YOUR-ACCENT]`
- `border-[#34D399]` → `border-[#YOUR-ACCENT]`

### 6. Add/Remove Industries

**File**: `/src/data/industries.ts`

```tsx
export const industries = [
  {
    id: 1,
    name: "Your Industry",
    icon: "icon-name", // Lucide icon name in kebab-case
  },
  // Add or remove industries
];
```

**Available icon names**: See [Lucide Icons](https://lucide.dev/icons/)

### 7. Update Company Information

#### Site Metadata

**File**: `/src/app/layout.tsx` (Line ~5)

```tsx
export const metadata: Metadata = {
  title: "Your Company Name | Tagline",
  description: "Your company description...",
  keywords: "your, keywords, here",
  // ...
};
```

#### Footer Company Name

**File**: `/src/components/Footer.tsx` (Line ~30)

```tsx
<h3 className="text-2xl font-bold mb-4">
  <span className="text-[#34D399]">Your</span> Company
</h3>
```

#### Navigation Logo

**File**: `/src/components/Navbar.tsx` (Line ~60)

```tsx
<a href="#home" className="text-2xl font-bold text-white">
  <span className="text-[#34D399]">Your</span> Company
</a>
```

### 8. Connect Contact Form

**File**: `/src/components/ContactForm.tsx` (Line ~20)

Replace the form submission handler:

```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  // Option 1: EmailJS
  // await emailjs.send('service_id', 'template_id', formData);

  // Option 2: FormSpree
  // await fetch('https://formspree.io/f/your-id', {
  //   method: 'POST',
  //   body: JSON.stringify(formData),
  //   headers: { 'Content-Type': 'application/json' }
  // });

  // Option 3: Your API
  // await fetch('/api/contact', {
  //   method: 'POST',
  //   body: JSON.stringify(formData)
  // });

  alert("Message sent!");
  setFormData({ name: "", email: "", company: "", message: "" });
};
```

### 9. Update Social Media Links

**File**: `/src/components/Footer.tsx` (Line ~40)

```tsx
const socialLinks = [
  {
    icon: Linkedin,
    href: "https://linkedin.com/company/yourcompany",
    label: "LinkedIn",
  },
  { icon: Twitter, href: "https://twitter.com/yourcompany", label: "Twitter" },
  {
    icon: Facebook,
    href: "https://facebook.com/yourcompany",
    label: "Facebook",
  },
];
```

### 10. Add Google Analytics

**File**: `/src/app/layout.tsx`

Add before closing `</head>`:

```tsx
<Script
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
  `}
</Script>
```

## 🎨 Design Customization

### Change Font

**File**: `/src/app/globals.css` (Line ~1)

Replace the Google Fonts import:

```css
@import url("https://fonts.googleapis.com/css2?family=YourFont:wght@300;400;500;600;700;800;900&display=swap");
```

Update the font-family:

```css
body {
  font-family: "YourFont", -apple-system, ...;
}
```

### Adjust Animations

**File**: `/src/styles/animations.ts`

Modify animation durations, delays, and easing:

```tsx
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8, // Change duration
      ease: "easeOut", // Change easing
    },
  },
};
```

### Change Section Order

**File**: `/src/app/page.tsx`

Rearrange the components:

```tsx
<main>
  <HeroSection />
  <Services /> // Moved up
  <WhyChooseUs /> // Moved down // ... rearrange as needed
</main>
```

## 🚀 Deployment Customization

### Environment Variables

Create `.env.local`:

```
NEXT_PUBLIC_CONTACT_EMAIL=info@yourcompany.com
NEXT_PUBLIC_PHONE=+91XXXXXXXXXX
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

Use in components:

```tsx
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
```

### Custom Domain

After deploying to Vercel:

1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as shown
4. Wait for SSL certificate

## 📝 Content Updates

### Quick Content Locations

| Content             | File              | Line |
| ------------------- | ----------------- | ---- |
| Hero headline       | `HeroSection.tsx` | 50   |
| Company description | `AboutUs.tsx`     | 25   |
| Mission statement   | `AboutUs.tsx`     | 100  |
| Vision statement    | `AboutUs.tsx`     | 115  |
| Footer description  | `Footer.tsx`      | 35   |
| Office hours        | `ContactForm.tsx` | 130  |

### Adding New Sections

1. Create new component in `/src/components/`
2. Import in `/src/app/page.tsx`
3. Add between `<main>` tags
4. Update navigation links in `Navbar.tsx`

## 🔧 Advanced Customization

### Add Dark Mode

1. Install next-themes:

```bash
pnpm add next-themes
```

2. Update layout.tsx with ThemeProvider
3. Add dark mode variants to components
4. Add theme toggle in Navbar

### Add Blog

1. Create `/src/app/blog` directory
2. Create `page.tsx` and `[slug]/page.tsx`
3. Add blog link to navigation
4. Style with existing components

---

**Need Help?** Most customizations involve simple text or image replacements in the files listed above!
