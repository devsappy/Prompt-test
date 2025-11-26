# Vibe Engine AI - Landing Page

A professional, high-converting landing page for Vibe Engine AI built with React.js and Vite.

## Features

- **Hero Section** - Attention-grabbing headline with clear value proposition
- **Problem Statement** - Highlighting the AI visibility gap
- **Free Audit Form** - Lead capture with website visibility checker
- **How It Works** - 3-step process breakdown
- **Social Proof** - Customer testimonials
- **Pricing Section** - Clear value proposition with features list
- **FAQ** - Interactive accordion answering common questions
- **Footer CTA** - Final conversion opportunity with guarantee

## Tech Stack

- React.js 18
- Vite (Fast build tool)
- CSS Modules (Component-scoped styling)
- Responsive design (Mobile-first approach)

## Getting Started

### Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd vibe-engine-website
```

2. Install dependencies (already done):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

### Build for Production

To create an optimized production build:

```bash
npm run build
```

The built files will be in the `dist` folder, ready to deploy.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
vibe-engine-website/
├── src/
│   ├── components/
│   │   ├── Hero.jsx / Hero.css
│   │   ├── Problem.jsx / Problem.css
│   │   ├── AuditForm.jsx / AuditForm.css
│   │   ├── HowItWorks.jsx / HowItWorks.css
│   │   ├── Testimonials.jsx / Testimonials.css
│   │   ├── Pricing.jsx / Pricing.css
│   │   ├── FAQ.jsx / FAQ.css
│   │   └── Footer.jsx / Footer.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
└── README.md
```

## Customization

### Update Colors

The main brand colors are defined in the CSS files:
- Primary purple: `#667eea`
- Secondary purple: `#764ba2`
- Accent gold: `#ffd700`
- Dark text: `#2d3748`

### Modify Content

All content is in the component JSX files. Simply edit the text in:
- `src/components/Hero.jsx` - Main headline
- `src/components/Problem.jsx` - Problem statement
- `src/components/Testimonials.jsx` - Customer quotes
- `src/components/FAQ.jsx` - Questions and answers

### Add Real Form Submission

Currently, the audit form shows a demo alert. To connect to a real backend:

1. Open `src/components/AuditForm.jsx`
2. Update the `handleSubmit` function with your API endpoint
3. Add proper error handling and success states

Example:
```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    const response = await fetch('YOUR_API_ENDPOINT', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url })
    });
    const data = await response.json();
    // Handle success
  } catch (error) {
    // Handle error
  } finally {
    setIsLoading(false);
  }
};
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Vite and deploy

### Deploy to Netlify

1. Build the project: `npm run build`
2. Drag the `dist` folder to [netlify.com/drop](https://netlify.com/drop)

### Deploy to GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
```json
"homepage": "https://yourusername.github.io/vibe-engine-website",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```
3. Run: `npm run deploy`

## Performance Optimizations

- Lazy loading for images (can be added)
- Code splitting with React.lazy (for larger apps)
- Minified CSS and JS in production
- Fast refresh during development

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

All rights reserved - Vibe Engine AI

## Support

For questions or issues, contact: support@vibeengine.ai
