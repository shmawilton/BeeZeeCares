# BeeZee Cares Inc Website

A modern, responsive React web application for BeeZee Cares Inc, featuring a beautiful UI with grey, green, purple, and white color scheme.

## Features

- **Modern Design**: Clean, professional design with gradient effects and smooth animations
- **Responsive Layout**: Fully responsive design that works on all devices
- **Multiple Pages**: 
  - Homepage with hero banner and feature sections
  - About Us page
  - Services page with detailed service listings
  - Contact Us page with contact form
  - Eligibility & Referrals page
- **Icons**: Beautiful icons throughout using React Icons
- **Navigation**: Sticky header with mobile-responsive menu
- **Footer**: Comprehensive footer with links and contact information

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

### Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` folder.

## Project Structure

```
├── public/
│   └── Details/          # Images and assets from Details folder
├── src/
│   ├── components/       # Reusable components (Header, Footer)
│   ├── pages/           # Page components
│   ├── App.jsx          # Main app component with routing
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## Color Scheme

- **Grey**: `#6b7280` (primary grey)
- **Green**: `#10b981` (primary green)
- **Purple**: `#8b5cf6` (primary purple)
- **White**: `#ffffff` (background and text)

## Technologies Used

- React 18
- React Router DOM
- React Icons
- Vite
- CSS3 with CSS Variables

## Image Setup

The images from the Details folder have been copied to `public/Details/` for use in the website:
- Logo: `public/Details/Copy of Logo.png`
- Banner: `public/Details/Copy of BeeZee Cares Banner.png`

If you need to update these images, simply replace the files in the `public/Details/` folder.

## Notes

- The contact form currently logs to console. You'll need to connect it to a backend service for actual form submission.
- The website gracefully handles missing images by showing fallback content.
