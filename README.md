# FitZone - Gym & Fitness Website

A complete, modern gym and fitness website built with React, JSX, Tailwind CSS, and React Router.

## Features

- 🏠 **Home Page** - Hero section with call-to-action and feature highlights
- ℹ️ **About Page** - Gym mission, values, and trainer highlights
- 💪 **Programs Page** - Workout program cards (Strength, Cardio, Yoga, CrossFit)
- 👥 **Trainers Page** - Trainer profiles with specializations and experience
- 💰 **Pricing Page** - Membership plans with clear pricing cards
- 📧 **Contact Page** - Contact form with validation and gym details

## Tech Stack

- **React** - UI library
- **JSX** - Component syntax
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Vite** - Build tool and dev server

## Project Structure

```
src/
├── components/       # Reusable components
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── FeatureCard.jsx
│   ├── ProgramCard.jsx
│   ├── TrainerCard.jsx
│   └── PricingCard.jsx
├── pages/           # Page components
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Programs.jsx
│   ├── Trainers.jsx
│   ├── Pricing.jsx
│   └── Contact.jsx
├── styles/          # Global styles
│   └── index.css
├── assets/          # Images and static assets
├── App.jsx          # Main app component with routing
└── main.jsx         # Entry point
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Design Features

- **Dark Theme** - Modern dark color scheme with energetic accent colors
- **Responsive Design** - Works seamlessly on all screen sizes
- **Smooth Animations** - Hover effects and transitions
- **Reusable Components** - Clean, maintainable code structure
- **Form Validation** - Client-side validation on contact form

## Customization

### Colors

Edit `tailwind.config.js` to customize the color scheme. The primary color is set to a vibrant pink/red (`primary-500`), and the dark theme uses shades of slate.

### Content

All content is currently using mock data. You can update:
- Trainer information in `src/pages/Trainers.jsx` and `src/pages/About.jsx`
- Program details in `src/pages/Programs.jsx`
- Pricing plans in `src/pages/Pricing.jsx`
- Contact information in `src/pages/Contact.jsx` and `src/components/Footer.jsx`

### Images

Add your images to the `src/assets/` directory and import them in your components.

## License

This project is open source and available for personal and commercial use.

