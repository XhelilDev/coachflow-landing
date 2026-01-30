# CoachFlow - Professional Coaching Landing Page

A modern, high-performance landing page built with React and Tailwind CSS for professional coaching services.

![CoachFlow Preview](https://img.shields.io/badge/React-18.2-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3.3-blue) ![Vite](https://img.shields.io/badge/Vite-4.3-purple)

## 🚀 Features

- **Responsive Design** - Fully optimized for mobile, tablet, and desktop
- **Modern UI/UX** - Bold gradient design with smooth animations
- **Fast Performance** - Built with Vite for lightning-fast load times
- **Accessible** - WCAG compliant with semantic HTML
- **SEO Optimized** - Meta tags and structured content
- **Easy to Customize** - Clean component architecture

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Next-generation frontend tooling
- **Lucide React** - Beautiful, consistent icons
- **Poppins Font** - Clean, professional typography

## 📦 Installation

### Prerequisites
- Node.js 16+ and npm

### Setup

1. Clone the repository
```bash
git clone https://github.com/yourusername/coachflow-landing.git
cd coachflow-landing
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
npm run dev
```

4. Open browser at `http://localhost:3000`

## 🏗️ Build for Production

```bash
npm run build
```

The optimized files will be in the `dist/` directory.

## 📂 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx       # Navigation with smooth scroll
│   ├── Hero.jsx          # Hero section with CTA
│   ├── Services.jsx      # Service offerings
│   ├── Approach.jsx      # Process & methodology
│   ├── Results.jsx       # Client testimonials
│   ├── Contact.jsx       # Contact form & CTA
│   └── Footer.jsx        # Footer with links
├── App.jsx               # Main app component
├── main.jsx              # Entry point
└── index.css             # Global styles
```

## 🎨 Customization

### Colors
The color scheme uses a gradient from orange to pink to purple. To customize:

1. Update gradient classes in components:
```jsx
from-orange-500 via-pink-500 to-purple-600
```

2. Modify Tailwind config for global changes:
```js
// tailwind.config.js
theme: {
  extend: {
    colors: {
      // Add custom colors here
    }
  }
}
```

### Content
Update service offerings, testimonials, and contact information in their respective component files:
- Services: `src/components/Services.jsx`
- Testimonials: `src/components/Results.jsx`
- Contact: `src/components/Contact.jsx`

### Typography
Change the font by updating:
```css
/* src/index.css */
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@400;500;600;700;800;900&display=swap');
```

## 🌐 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Deploy automatically

### Netlify
1. Build project: `npm run build`
2. Upload `dist/` folder to [Netlify](https://netlify.com)

### Other Platforms
Works with any static hosting service (GitHub Pages, Cloudflare Pages, etc.)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

For questions or support, please open an issue or contact through the repository.

---

Built with ❤️ using React and Tailwind CSS
