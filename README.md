# NABSTA Landing Page

A premium Y Combinator-style landing page for NABSTA - Your Neighborhood Marketplace.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
nabstalanding/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main landing page
│   └── globals.css          # Global styles and design system
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Navigation bar with scroll effects
│   │   └── Footer.tsx      # Footer with links
│   └── sections/
│       ├── Hero.tsx         # Hero section with animations
│       ├── SocialProof.tsx  # Social proof bar
│       ├── Problem.tsx      # Problem statement
│       ├── Solution.tsx     # Solution showcase
│       ├── Features.tsx     # Feature highlights
│       ├── Walkthrough.tsx  # App experience walkthrough
│       ├── Trust.tsx        # Trust & safety section
│       ├── Testimonials.tsx # Testimonials carousel
│       ├── Categories.tsx   # Categories preview
│       └── CTA.tsx          # Call-to-action section
└── package.json
```

## 🎨 Design System

The landing page uses a comprehensive design system with:

- **Primary Gradient**: Hot pink to deep pink (#FF5D62 → #FD3972)
- **Typography**: Inter font family
- **Spacing**: 8px grid system
- **Animations**: Framer Motion for smooth interactions
- **Responsive**: Mobile-first approach

## 🛠️ Tech Stack

- **Next.js 14+** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **Iconsax React** - Icon library

## 📱 Features

- ✅ Fully responsive design
- ✅ Smooth scroll animations
- ✅ Auto-rotating testimonials
- ✅ Interactive phone mockups
- ✅ SEO optimized
- ✅ Performance optimized
- ✅ Accessibility support (reduced motion)

## 🚢 Build for Production

```bash
npm run build
npm start
```

## 📝 Notes

- All animations respect `prefers-reduced-motion` for accessibility
- Images should be optimized using Next.js Image component
- App Store links need to be updated with actual URLs
- Social media links in footer need to be updated

## 🎯 Next Steps

1. Add real app screenshots to phone mockups
2. Update app store download links
3. Add real social media links
4. Create OG images for social sharing
5. Add analytics tracking
6. Set up contact form
7. Create legal pages (Terms, Privacy, etc.)

---

Made with ❤️ for NABSTA

