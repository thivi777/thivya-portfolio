# Thivya Sathananthan - Personal Portfolio Website

<div align="center">

![Portfolio Banner](https://img.shields.io/badge/Portfolio-v1.0.0-blueviolet?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.0.0-646CFF?style=for-the-badge&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.5-38B2AC?style=for-the-badge&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

A beautiful, modern, and professional personal portfolio website built with React, Vite, Tailwind CSS, and Framer Motion.

[🚀 Quick Start](#-quick-start) • [📚 Documentation](#-documentation) • [🎨 Features](#-features) • [🌐 Deploy](#-deployment)

</div>

---

## 🌟 Features

- **Modern Design**: Elegant lavender, purple, pink, and white color scheme
- **Smooth Animations**: Powered by Framer Motion for delightful user interactions
- **Dark/Light Mode**: Toggle between themes with smooth transitions
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- **SEO Friendly**: Proper meta tags and semantic HTML
- **Fast Performance**: Built with Vite for lightning-fast load times
- **Accessible**: WCAG compliant with proper ARIA labels

## 📋 Sections

1. **Home** - Animated hero section with introduction
2. **About** - Professional background and highlights
3. **Skills** - Technical skills organized by category
4. **Projects** - Featured projects with detailed descriptions
5. **Education** - Academic timeline and training
6. **Certifications** - Professional certifications and achievements
7. **Contact** - Contact form with validation and social links

## 🛠️ Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Beautiful icon set

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project folder:
```bash
cd thivya-portfolio
```

2. Install dependencies:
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

## 📦 Build for Production

Create an optimized production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

The built files will be in the `dist` folder, ready for deployment.

## 🎨 Customization

### Update Personal Information

Edit the content in the following component files:
- `src/components/Hero.jsx` - Name and tagline
- `src/components/About.jsx` - About section content
- `src/components/Projects.jsx` - Project details and links
- `src/components/Education.jsx` - Education timeline
- `src/components/Certifications.jsx` - Certifications and achievements
- `src/components/Contact.jsx` - Contact information

### Update Colors

Modify the color scheme in `tailwind.config.js` and `src/index.css`.

### Add Profile Photo

Replace the placeholder in `src/components/Hero.jsx` with your actual profile photo:
```jsx
<img src="/path-to-your-photo.jpg" alt="Profile" className="w-full h-full rounded-full object-cover" />
```

### Add CV/Resume

Place your CV file in the `public` folder as `cv.pdf`, or update the link in `src/components/Hero.jsx`.

## 📱 Deployment

This project can be deployed to various platforms:

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy
```

### GitHub Pages
1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
"homepage": "https://yourusername.github.io/portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. Deploy:
```bash
npm run deploy
```

## 🔧 Project Structure

```
thivya-portfolio/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html          # HTML template
├── package.json        # Dependencies
├── vite.config.js      # Vite configuration
├── tailwind.config.js  # Tailwind configuration
└── README.md          # This file
```

## 🐛 Known Issues

- Project links are currently set to `#` placeholders. Update them with actual URLs when available.
- Contact form submission is simulated. Integrate with a backend API or service like Formspree for actual email functionality.

## 📝 TODO

- [ ] Add actual project demo links
- [ ] Add actual GitHub repository links
- [ ] Integrate real contact form backend
- [ ] Add blog section (optional)
- [ ] Add testimonials section (optional)
- [ ] Add downloadable CV

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Thivya Sathananthan**
- Email: s.thivya31@gmail.com
- GitHub: [@thivi777](https://github.com/thivi777)
- LinkedIn: [thivya-sathananthan](https://linkedin.com/in/thivya-sathananthan)

## 🙏 Acknowledgments

- Icons by [Lucide](https://lucide.dev)
- Animations by [Framer Motion](https://www.framer.com/motion/)
- Styling by [Tailwind CSS](https://tailwindcss.com)

---

Made with ❤️ by Thivya Sathananthan
