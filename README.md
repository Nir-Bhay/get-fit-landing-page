# Get Fit - Elite Fitness Landing Page

A pixel-perfect recreation of the "Get Fit" luxury fitness website, fully responsive and deployment-ready.

## Overview

This project includes a complete multi-page website featuring:
- **Unified Homepage (`index.html`)**: Combining Hero, Programs, Pricing, Transformation, and Testimonials.
- **8 Dedicated Sub-pages**:
  - `pages/cardio.html` - Cardio Strength Program
  - `pages/coaches.html` - World-Class Coaches
  - `pages/transformation.html` - Success Stories
  - `pages/pricing.html` - Membership Plans
  - `pages/contact.html` - Contact & Location
  - `pages/articles.html` - Fitness Blog
  - `pages/testimonials.html` - Client Reviews
  - `pages/disciplines.html` - Training Methodologies

## How to Run

For the best experience (and to avoid CORS issues with some assets or interactions), please use a local development server:

### Option 1: VS Code Live Server (Recommended)
1. Open this folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and select **"Open with Live Server"**.

### Option 2: Node.js
If you have Node.js installed, you can use `npx`:

```bash
npx serve .
```

Then open `http://localhost:3000` (or the port shown) in your browser.

## File Structure

```
/
├── index.html          # Main landing page
├── css/
│   └── styles.css      # Shared global styles (Glassmorphism, Glow)
├── js/
│   └── main.js         # Interactive behavior (Menu, Scroll)
├── pages/              # Individual section pages
│   ├── cardio.html
│   ├── coaches.html
│   └── ...
└── images/             # (Assets folder if populated)
```

## Technologies

- **HTML5**: Semantic structure.
- **Tailwind CSS**: Utility-first styling (via CDN).
- **JavaScript**: Smooth scrolling and interactivity.
- **Fonts**: Manrope & Playfair Display (Google Fonts).
- **Icons**: Material Symbols Outlined.

## Design System

The site features a **Dark Mode** aesthetic with:
- **Primary Color**: `#F97316` (Orange)
- **Glassmorphism**: Translucent card effects.
- **Cinematic Glows**: Background atmospheric lighting.
