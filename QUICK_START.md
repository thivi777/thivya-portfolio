# ⚡ Quick Start Guide

Get your portfolio running in 5 minutes!

---

## 🚀 Fastest Way to Start

### Windows Users:

**Option 1: Double-click to run**
1. Find `start.bat` in the project folder
2. Double-click it
3. Wait for installation (first time only)
4. Your browser will open automatically!

**Option 2: Use PowerShell**
1. Right-click `start.ps1`
2. Click "Run with PowerShell"
3. If prompted about execution policy, type `Y` and press Enter

### Mac/Linux Users:

Open Terminal in the project folder:
```bash
npm install
npm run dev
```

---

## 📋 What You'll See

After starting, your browser opens to:
```
http://localhost:5173
```

You'll see:
- ✨ Hero section with animated introduction
- 📖 About section
- 💻 Skills section
- 🚀 Projects section
- 🎓 Education section
- 🏆 Certifications section
- 📧 Contact section

---

## ✏️ First Customizations

### 1. Update Your Name (2 minutes)

Open: `src/components/Hero.jsx`

Find and change:
```jsx
<span className="gradient-text">Thivya Sathananthan</span>
```
To:
```jsx
<span className="gradient-text">Your Name</span>
```

### 2. Update Contact Info (3 minutes)

Open: `src/components/Contact.jsx`

Find `contactInfo` array and update:
```jsx
{
  value: 'your.email@example.com',
  link: 'mailto:your.email@example.com',
}
```

### 3. Add Your Photo (5 minutes)

1. Place your photo in `public` folder (e.g., `public/profile.jpg`)
2. Open `src/components/Hero.jsx`
3. Replace the profile placeholder div with:
```jsx
<img 
  src="/profile.jpg" 
  alt="Your Name" 
  className="w-full h-full rounded-full object-cover"
/>
```

### 4. Update Projects (10 minutes)

Open: `src/components/Projects.jsx`

Update the `projects` array with your actual project information:
```jsx
{
  title: 'Your Project Name',
  description: 'Your description...',
  demoLink: 'https://your-actual-link.com',
  githubLink: 'https://github.com/yourusername/project',
}
```

---

## 🎨 Change Colors (Optional)

Open: `tailwind.config.js`

Change the lavender color values:
```javascript
lavender: {
  500: '#a855f7', // Change this hex value
  600: '#9333ea', // And this one
}
```

Save and see changes instantly!

---

## 🌓 Test Dark Mode

Click the moon/sun icon in the top-right corner of the navbar.

---

## 📱 Test Mobile View

In your browser:
1. Press `F12` to open DevTools
2. Click the device toggle icon (or press `Ctrl+Shift+M`)
3. Select different devices to test

---

## 🛑 Stop the Server

Press `Ctrl + C` in the terminal to stop the development server.

---

## ✅ Ready to Deploy?

### Quick Deploy to Vercel (5 minutes):

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Run:
```bash
vercel
```

3. Follow prompts
4. Done! Your site is live! 🎉

---

## 📚 Need More Help?

Detailed guides available:

1. **SETUP_INSTRUCTIONS.md** - Full installation guide
2. **CUSTOMIZATION_GUIDE.md** - Detailed customization
3. **DEPLOYMENT_GUIDE.md** - Multiple deployment options
4. **PROJECT_OVERVIEW.md** - Complete project info
5. **README.md** - Technical documentation

---

## 🐛 Something Not Working?

### Issue: "npm is not recognized"
**Fix**: Install Node.js from [nodejs.org](https://nodejs.org)

### Issue: Blank page
**Fix**: 
1. Stop server (`Ctrl+C`)
2. Delete `node_modules` folder
3. Run `npm install` again
4. Run `npm run dev`

### Issue: Port already in use
**Fix**: Vite will automatically use port 5174 or 5175

---

## 🎯 Next Steps

After getting it running:

1. ✅ Customize content (see guides above)
2. ✅ Add your profile photo
3. ✅ Update project links
4. ✅ Add your CV to `public/cv.pdf`
5. ✅ Test on mobile devices
6. ✅ Deploy to Vercel/Netlify
7. ✅ Share with the world! 🌍

---

## 💡 Pro Tips

- **Hot Reload**: Changes appear instantly without refresh
- **Console**: Press `F12` to see any errors
- **Lighthouse**: Use Chrome DevTools to test performance
- **Git**: Commit changes regularly

---

## 🎉 You're All Set!

Your portfolio is ready to customize and deploy.

Need help? Check the other documentation files or reach out!

**Happy coding! 🚀**

---

📧 Questions? Email: s.thivya31@gmail.com
