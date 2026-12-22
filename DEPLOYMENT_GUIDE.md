# Deployment Guide

This guide covers various ways to deploy your portfolio website to production.

## 🚀 Before Deploying

### Pre-Deployment Checklist

- [ ] All content is updated and accurate
- [ ] All links work correctly
- [ ] Images are optimized (compressed)
- [ ] Contact form is connected to backend
- [ ] SEO meta tags are configured
- [ ] Favicon is added
- [ ] Test on multiple browsers and devices
- [ ] Run production build locally: `npm run build`
- [ ] Test production build: `npm run preview`
- [ ] No console errors or warnings

### Build for Production

```bash
npm run build
```

This creates an optimized `dist` folder with all static files.

---

## 🌐 Deployment Options

## 1. Vercel (Recommended)

**Why Vercel?**
- Zero configuration
- Automatic HTTPS
- Global CDN
- Perfect for React/Vite projects
- Free tier available

### Deployment Steps:

**Option A: Deploy via CLI**

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Follow the prompts, then visit the provided URL!

**Option B: Deploy via GitHub**

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Sign up/Login with GitHub
4. Click "New Project"
5. Import your repository
6. Click "Deploy"
7. Done! Vercel will auto-deploy on every push

---

## 2. Netlify

**Why Netlify?**
- Simple drag-and-drop deployment
- Continuous deployment from Git
- Built-in form handling
- Free SSL certificates
- Good performance

### Deployment Steps:

**Option A: Drag and Drop**

1. Run `npm run build`
2. Visit [netlify.com](https://netlify.com)
3. Drag the `dist` folder to Netlify's drop zone
4. Done! Your site is live

**Option B: GitHub Integration**

1. Push code to GitHub
2. Visit [app.netlify.com](https://app.netlify.com)
3. Click "New site from Git"
4. Connect to GitHub and select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

**Option C: Netlify CLI**

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

---

## 3. GitHub Pages

**Why GitHub Pages?**
- Free hosting for GitHub repositories
- Easy to set up
- Good for personal projects

### Deployment Steps:

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Update `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/repository-name",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. Update `vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/repository-name/', // Your repo name
})
```

4. Deploy:
```bash
npm run deploy
```

5. Enable GitHub Pages:
   - Go to repository Settings → Pages
   - Source: Deploy from branch
   - Branch: gh-pages
   - Click Save

6. Visit: `https://yourusername.github.io/repository-name`

---

## 4. Firebase Hosting

**Why Firebase?**
- Google infrastructure
- Easy SSL setup
- Good for integration with other Firebase services

### Deployment Steps:

1. Install Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Login to Firebase:
```bash
firebase login
```

3. Initialize Firebase:
```bash
firebase init hosting
```

Configure:
- Public directory: `dist`
- Single-page app: Yes
- Automatic builds: No

4. Build and deploy:
```bash
npm run build
firebase deploy
```

---

## 5. AWS S3 + CloudFront

**Why AWS?**
- Highly scalable
- Professional-grade infrastructure
- Full control over configuration

### Deployment Steps:

1. Create S3 bucket:
   - Go to AWS S3 Console
   - Create bucket (e.g., `portfolio-website`)
   - Enable static website hosting

2. Build your project:
```bash
npm run build
```

3. Upload `dist` folder to S3

4. Configure bucket policy for public access

5. (Optional) Set up CloudFront for CDN and HTTPS

6. Update DNS settings to point to your S3/CloudFront URL

---

## 6. Render

**Why Render?**
- Simple and modern platform
- Free tier available
- Automatic SSL
- Good for full-stack apps

### Deployment Steps:

1. Push code to GitHub
2. Visit [render.com](https://render.com)
3. Sign up/Login
4. Click "New Static Site"
5. Connect your repository
6. Configure:
   - Build Command: `npm run build`
   - Publish Directory: `dist`
7. Click "Create Static Site"

---

## 🔧 Post-Deployment Configuration

### Custom Domain Setup

Most platforms support custom domains:

1. **Buy a domain** (from Namecheap, GoDaddy, Google Domains, etc.)

2. **Add domain to hosting platform**:
   - Vercel: Project Settings → Domains
   - Netlify: Site Settings → Domain Management
   - GitHub Pages: Settings → Pages → Custom Domain

3. **Update DNS records**:
   - Add CNAME record pointing to hosting provider
   - Or add A records to provider's IP addresses

4. **Wait for DNS propagation** (can take up to 48 hours)

### SSL Certificate

- **Vercel**: Automatic HTTPS
- **Netlify**: Automatic HTTPS
- **GitHub Pages**: Automatic with custom domains
- **Others**: Usually automatic or via Let's Encrypt

### Environment Variables

If you need environment variables (API keys, etc.):

**Vercel**:
```bash
vercel env add
```

**Netlify**:
- Site Settings → Build & Deploy → Environment Variables

**GitHub Pages**:
- Use GitHub Secrets for sensitive data
- Access via GitHub Actions

---

## 📊 Analytics Setup

### Google Analytics

Add to `index.html` before `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Vercel Analytics

```bash
npm install @vercel/analytics
```

Add to `src/main.jsx`:
```javascript
import { Analytics } from '@vercel/analytics/react';

// In your component
<Analytics />
```

---

## 🔄 Continuous Deployment

### Automatic Deployment on Push

**Vercel & Netlify**: Automatically deploy when you push to your main branch

**GitHub Actions** (for other hosts):

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: npm install
    
    - name: Build
      run: npm run build
    
    - name: Deploy
      # Add your deployment commands here
```

---

## 🐛 Troubleshooting

### Blank Page After Deployment

**Problem**: Site shows blank page

**Solutions**:
1. Check browser console for errors
2. Verify `base` path in `vite.config.js`
3. Ensure all asset paths are correct
4. Check build output in `dist` folder

### 404 on Refresh

**Problem**: Page not found when refreshing on routes

**Solutions**:
- **Netlify**: Add `_redirects` file in `public`:
  ```
  /*    /index.html   200
  ```
- **Vercel**: Add `vercel.json`:
  ```json
  {
    "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
  }
  ```

### Assets Not Loading

**Problem**: Images, fonts, or CSS not loading

**Solutions**:
1. Use relative paths: `/image.jpg` instead of `image.jpg`
2. Place assets in `public` folder
3. Check `base` configuration in `vite.config.js`

### Build Errors

**Problem**: Build fails during deployment

**Solutions**:
1. Test build locally: `npm run build`
2. Check Node.js version matches between local and deployment
3. Clear node_modules and reinstall
4. Check for missing dependencies in `package.json`

---

## ✅ Post-Deployment Checklist

After deployment:

- [ ] Site loads correctly
- [ ] All pages are accessible
- [ ] Images load properly
- [ ] Links work correctly
- [ ] Forms submit successfully
- [ ] Mobile responsive
- [ ] Dark mode works
- [ ] Fast load time (check with Lighthouse)
- [ ] No console errors
- [ ] SSL certificate active (HTTPS)
- [ ] Custom domain configured (if applicable)
- [ ] Analytics tracking works
- [ ] Social media preview cards work

---

## 🎉 You're Live!

Congratulations on deploying your portfolio! 

**Next Steps**:
1. Share your portfolio on social media
2. Add the link to your resume
3. Update your LinkedIn profile
4. Submit to portfolio directories
5. Keep your content updated

---

Need help? Check the hosting provider's documentation or the main README.md file.

Good luck! 🚀
