# Ameya Ramteke - AI & Data Science Portfolio

A cinematic, modern landing page showcasing AI & Data Science expertise. Built with React, Vite, TypeScript, Tailwind CSS v4, Framer Motion, and Lucide React.

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Add Images to `/public` Folder

Copy the 4 images you provided to the `public` folder with these exact names:

- **hero-bg.jpg** — AI brain circuit image (Hero section background)
- **intro-bg.jpg** — Digital pathways image (Intro section background)
- **section3-bg.jpg** — Hexagonal network image (How It Works section background)
- **features-bg.jpg** — Data structure image (Features section background)

The public folder structure should look like:
```
public/
├── hero-bg.jpg
├── intro-bg.jpg
├── section3-bg.jpg
└── features-bg.jpg
```

### 3. Run Development Server

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### 4. Build for Production

```bash
npm run build
```

## Features

✨ **Customized for Ameya Ramteke**
- Brand name updated throughout
- Navigation: About, Projects, Skills, Contact
- Hero title: "AI & Data Science Engineering Solutions"
- Features aligned to AI/ML expertise
- Partners: PyTorch, TensorFlow, Scikit-Learn, Keras, OpenAI, Hugging Face

🎨 **Design**
- Cinematic, dark aesthetic (black background)
- WebGL-powered animated hero background
- Interactive particle title with mouse tracking
- Liquid glass morphism effects
- Framer Motion animations
- Responsive Tailwind CSS layout

🚀 **Performance**
- Optimized WebGL rendering
- Smooth scroll animations
- Lazy-loaded components
- Production-ready build

## File Structure

```
src/
├── components/
│   ├── Navbar.tsx
│   ├── PageLoader.tsx
│   ├── HeroSection.tsx
│   ├── SwayCanvas.tsx (WebGL background)
│   ├── AtmosphereCanvas.tsx (Floating particles)
│   ├── ParticleCanvas.tsx (Pollen particles)
│   ├── ParticleTitle.tsx (Interactive heading)
│   ├── IntroSection.tsx
│   ├── HowItWorksSection.tsx
│   ├── FeaturesSection.tsx
│   ├── CTASection.tsx
│   └── Footer.tsx
├── App.tsx
├── main.tsx
└── index.css
```

## Customization

All text content can be easily modified in the component files:

- **Brand name**: Search for "Ameya Ramteke" in components
- **Navigation links**: Edit `Navbar.tsx`
- **Hero title**: Change text in `ParticleTitle.tsx`
- **Cards content**: Edit arrays in `FeaturesSection.tsx`, `HowItWorksSection.tsx`
- **Taglines & copy**: Update in individual component files

## Technologies

- **React 18** — UI framework
- **Vite** — Build tool & dev server
- **TypeScript** — Type safety
- **Tailwind CSS v4** — Utility-first styling
- **Framer Motion** — Advanced animations
- **Lucide React** — Icon library
- **WebGL** — High-performance graphics

## License

© 2026 Ameya Ramteke. All rights reserved.
