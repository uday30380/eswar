# Eswar Gold & Silver Buying Agency Website

A premium, bilingual (English & Telugu) React application for a gold buying agency. Features a gold/silver aesthetic, comprehensive lead capture forms, and a mock Admin Dashboard.

## Features

- **Bilingual Support**: Instant toggle between English and Telugu (`src/content/*.json`).
- **Premium UI**: Glassmorphism, smooth animations, and a rich gold color palette.
- **Lead Capture**: "Quick Quote" and detailed "Sell to Us" forms.
- **Admin Dashboard**: Lead management, statistics, and settings (Mock).
- **SEO Optimized**: Meta tags, OpenGraph support, and lazy loading.
- **Mobile First**: Fully responsive design with slide-over mobile menu.

## Tech Stack

- **Frontend**: React + Vite
- **Styling**: Tailwind CSS (v3) + Custom CSS Variables
- **Icons**: Lucide React
- **Routing**: React Router DOM (Lazy Loaded)
- **SEO**: React Helmet Async

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` to view the site.

3. **Build for Production**
   ```bash
   npm run build
   ```
   The output will be in the `dist/` directory.

## Deployment Guide (Vercel/Netlify)

This project is ready for one-click deployment.

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project root.
3. Follow the prompts (Keep default settings).

### Netlify
1. Drag and drop the `dist/` folder to Netlify Drop.
2. OR connect your GitHub repo and set build command: `npm run build`, publish directory: `dist`.

## Admin Access (Demo)

Access the admin panel at `/login`.

- **URL**: `/login`
- **Email**: `admin@eswar.com`
- **Password**: `admin123`

## Project Structure

- `src/components`: Reusable UI components (Header, Footer, SEO).
- `src/pages`: Main page views (Home, Sell, Login).
- `src/admin`: Admin-specific layouts and dashboards.
- `src/content`: Translation files (`en.json`, `te.json`).
- `src/styles`: Global CSS and design tokens.

---
© 2025 Eswar Gold & Silver. Built with React.
"# Eswar-gold-and-sliver" 
