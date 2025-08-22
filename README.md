# Hazbin Hotel Landing Page 🏨

A stunning, dark classy theater/cabaret-style landing page inspired by Hazbin Hotel, built with React, Tailwind CSS, and Framer Motion.

## ✨ Features

- **Dark Theater Aesthetic**: Deep crimson to black gradients with velvet curtain textures
- **Smooth Animations**: Framer Motion-powered animations including curtain reveals, spotlight glows, and floating particles
- **Responsive Design**: Mobile-first approach with beautiful layouts on all devices
- **Custom Typography**: Vintage cabaret and Broadway-style fonts for headings
- **Interactive Elements**: Hover effects, golden shimmer buttons, and animated character cards

## 🎨 Design Elements

- **Color Scheme**: Dark maroon, black, gold, and subtle pink accents
- **Typography**: 
  - Headings: Playfair Display (cabaret style) and Cinzel (Broadway style)
  - Body: Inter (clean sans-serif)
- **Effects**: Soft spotlight glows, curtain-reveal animations, golden shimmer hover effects
- **Backgrounds**: Velvet texture gradients and radial spotlight effects

## 🏗️ Project Structure

```
src/
├── App.jsx          # Main application component
├── index.css        # Tailwind directives and custom styles
└── main.jsx         # Application entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd hazbin
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 🛠️ Technologies Used

- **React 19** - Modern React with hooks and functional components
- **Tailwind CSS** - Utility-first CSS framework with custom configurations
- **Framer Motion** - Production-ready motion library for React
- **Vite** - Fast build tool and development server

## 🎭 Sections

1. **Hero Section**: Full-screen velvet background with animated logo and tagline
2. **Character Showcase**: Interactive character cards with hover effects
3. **About Section**: Split-screen layout with story content and artwork
4. **Media Section**: Stage spotlight-styled media cards
5. **Footer**: Dark maroon footer with animated elements

## 🎨 Custom Tailwind Configuration

The project includes custom Tailwind configurations for:
- Hazbin Hotel color palette
- Custom animations (curtain reveal, spotlight glow, marquee)
- Custom background gradients and textures
- Responsive typography scales

## 📱 Responsive Design

- Mobile-first approach
- Responsive grid layouts
- Adaptive typography and spacing
- Touch-friendly interactive elements

## 🎬 Animation Features

- **Floating Particles**: Golden dust particles floating in the background
- **Curtain Reveals**: Smooth reveal animations on scroll
- **Spotlight Effects**: Glowing spotlight backgrounds
- **Hover Interactions**: Scale, glow, and shimmer effects
- **Scroll Animations**: Fade-in and slide-up effects

## 🔧 Customization

### Colors
Edit `tailwind.config.js` to modify the color palette:
```javascript
colors: {
  'hazbin': {
    'crimson': '#8B0000',
    'maroon': '#800020',
    'velvet': '#2D0A0A',
    'gold': '#FFD700',
    // ... more colors
  }
}
```

### Animations
Custom animations are defined in the Tailwind config and can be modified:
```javascript
animation: {
  'curtain-reveal': 'curtainReveal 1.5s ease-out',
  'spotlight-glow': 'spotlightGlow 2s ease-in-out infinite alternate',
  // ... more animations
}
```

## 📄 License

This project is for educational and portfolio purposes. Hazbin Hotel is a trademark of its respective owners.

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

**Welcome to Hell's Finest Hotel** 😈✨
