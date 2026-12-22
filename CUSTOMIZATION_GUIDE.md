# Customization Guide

This guide will help you customize the portfolio website with your personal information and preferences.

## 📝 Content Updates

### 1. Hero Section (src/components/Hero.jsx)

Update your name and tagline:
```jsx
<h1>
  Hi, I'm <span className="gradient-text">Your Name</span>
</h1>
<p>Your Professional Title</p>
<p>Your Tagline</p>
```

Add your profile photo:
- Place your photo in the `public` folder (e.g., `public/profile.jpg`)
- Replace the placeholder div with:
```jsx
<img 
  src="/profile.jpg" 
  alt="Your Name" 
  className="w-full h-full rounded-full object-cover"
/>
```

### 2. About Section (src/components/About.jsx)

Customize your introduction:
```jsx
<p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
  Write your personal introduction here...
</p>
```

### 3. Skills Section (src/components/Skills.jsx)

Add or remove skills:
```jsx
const skillCategories = [
  {
    title: 'Frontend',
    icon: <Code className="w-6 h-6" />,
    skills: ['Add', 'Your', 'Skills', 'Here'],
    color: 'from-lavender-500 to-purple-500',
  },
  // Add more categories...
]
```

### 4. Projects Section (src/components/Projects.jsx)

Update project details:
```jsx
const projects = [
  {
    title: 'Your Project Name',
    subtitle: 'Project Type',
    description: 'Detailed description...',
    features: ['Feature 1', 'Feature 2', ...],
    technologies: ['Tech1', 'Tech2', ...],
    icon: <ShoppingCart className="w-6 h-6" />,
    gradient: 'from-orange-500 to-red-500',
    demoLink: 'https://your-demo-link.com',
    githubLink: 'https://github.com/yourusername/project',
  },
  // Add more projects...
]
```

**Add Project Screenshots:**
1. Create a folder: `public/projects/`
2. Add images: `project1.png`, `project2.png`, etc.
3. Update the component to display images

### 5. Education Section (src/components/Education.jsx)

Update educational background:
```jsx
const educationData = [
  {
    title: 'Your Degree',
    institution: 'Your University',
    period: 'Start Year - End Year',
    description: 'Program description...',
    highlights: ['Course 1', 'Course 2', ...],
  },
  // Add more education entries...
]
```

### 6. Certifications Section (src/components/Certifications.jsx)

Add your certifications:
```jsx
const certifications = [
  {
    title: 'Certification Name',
    issuer: 'Issuing Organization',
    date: 'Year',
    description: 'Certification description...',
    skills: ['Skill1', 'Skill2', ...],
  },
  // Add more certifications...
]
```

### 7. Contact Section (src/components/Contact.jsx)

Update contact information:
```jsx
const contactInfo = [
  {
    title: 'Email',
    value: 'your.email@example.com',
    link: 'mailto:your.email@example.com',
  },
  {
    title: 'GitHub',
    value: 'yourusername',
    link: 'https://github.com/yourusername',
  },
  {
    title: 'LinkedIn',
    value: 'your-linkedin-username',
    link: 'https://linkedin.com/in/your-linkedin-username',
  },
]
```

## 🎨 Style Customization

### Change Color Scheme

Edit `tailwind.config.js`:
```javascript
colors: {
  lavender: {
    // Update these color values
    500: '#a855f7', // Main lavender color
    600: '#9333ea', // Darker shade
    // ... other shades
  },
}
```

### Update Gradients

In `src/index.css`, modify gradient classes:
```css
.gradient-text {
  @apply bg-gradient-to-r from-your-color-600 via-your-color-600 to-your-color-600 bg-clip-text text-transparent;
}
```

### Font Changes

Update fonts in `src/index.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Your+Font&display=swap');

body {
  font-family: 'Your Font', sans-serif;
}
```

## 🖼️ Adding Images

### Profile Photo
1. Place image in `public/profile.jpg`
2. Update in `src/components/Hero.jsx`

### Project Screenshots
1. Create folder: `public/projects/`
2. Add images with descriptive names
3. Reference in Projects component:
```jsx
<img src="/projects/project-name.jpg" alt="Project Name" />
```

### Background Images
1. Add to `public/` folder
2. Use in components:
```jsx
style={{ backgroundImage: 'url(/your-image.jpg)' }}
```

## 📄 CV/Resume

1. Export your CV as PDF
2. Rename to `cv.pdf`
3. Place in `public/cv.pdf`
4. The download button will automatically work

## 🔧 Functional Updates

### Contact Form Integration

Replace the simulated submission with a real backend:

**Option 1: Formspree**
```bash
npm install @formspree/react
```

**Option 2: EmailJS**
```bash
npm install @emailjs/browser
```

**Option 3: Custom Backend**
```javascript
const handleSubmit = async (e) => {
  e.preventDefault()
  
  const response = await fetch('YOUR_API_ENDPOINT', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  })
  
  // Handle response...
}
```

### Add Analytics

**Google Analytics:**
1. Get your GA tracking ID
2. Add to `index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### SEO Optimization

Update `index.html`:
```html
<meta name="description" content="Your custom description" />
<meta name="keywords" content="your, keywords, here" />
<meta property="og:title" content="Your Name - Portfolio" />
<meta property="og:description" content="Your description" />
<meta property="og:image" content="/og-image.jpg" />
<meta property="og:url" content="https://yourwebsite.com" />
```

## 🚀 Additional Features

### Add a Blog Section

1. Create `src/components/Blog.jsx`
2. Add to `App.jsx`
3. Consider using a CMS like Contentful or Sanity

### Add Testimonials

1. Create `src/components/Testimonials.jsx`
2. Add testimonial data with quotes and names

### Add Resume Timeline

Create a detailed resume/experience timeline similar to Education component.

## 📱 Testing

After customization:

1. **Test Responsiveness**: View on different screen sizes
2. **Test Dark Mode**: Toggle and verify all sections
3. **Test Links**: Ensure all links work correctly
4. **Test Forms**: Verify form validation and submission
5. **Test Performance**: Use Lighthouse in Chrome DevTools

## ✅ Pre-Deployment Checklist

- [ ] All personal information updated
- [ ] All placeholder links replaced
- [ ] Profile photo added
- [ ] CV/Resume uploaded
- [ ] Project links working
- [ ] Contact form functional
- [ ] All images optimized
- [ ] SEO meta tags updated
- [ ] Social media links correct
- [ ] Tested on mobile devices
- [ ] Tested in different browsers
- [ ] No console errors

## 🆘 Need Help?

Refer to:
- `README.md` for general information
- `SETUP_INSTRUCTIONS.md` for installation help
- Component comments for specific functionality

---

Good luck with your customization! 🎨✨
