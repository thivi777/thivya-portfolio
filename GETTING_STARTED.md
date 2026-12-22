# 🎯 Getting Started Guide

This is your **one-stop guide** to get your portfolio up and running!

---

## 📖 Table of Contents

1. [First Time Setup](#first-time-setup)
2. [Running the Portfolio](#running-the-portfolio)
3. [Making Your First Changes](#making-your-first-changes)
4. [Understanding the Structure](#understanding-the-structure)
5. [Common Tasks](#common-tasks)
6. [Troubleshooting](#troubleshooting)

---

## 🚀 First Time Setup

### Prerequisites

You need **Node.js** installed on your computer.

**Check if you have it:**
```bash
node --version
```

**Don't have it?** Download from [nodejs.org](https://nodejs.org/)

---

### Installation (3 Steps)

**Step 1:** Open terminal in this folder
- **Windows**: Right-click folder → "Open PowerShell here"
- **Mac/Linux**: Right-click → "Open Terminal here"

**Step 2:** Install dependencies
```bash
npm install
```
⏱️ This takes 2-3 minutes (first time only)

**Step 3:** Start the development server
```bash
npm run dev
```
✅ Done! Browser opens automatically at http://localhost:5173

---

### Windows Quick Start Alternative

**Can't use terminal?** No problem!

1. Find `start.bat` in this folder
2. Double-click it
3. Wait for installation
4. Done!

---

## 🎮 Running the Portfolio

### Start Development Server

```bash
npm run dev
```

**What happens:**
- Server starts at http://localhost:5173
- Changes you make appear instantly
- Console shows any errors

**To stop:** Press `Ctrl + C` in terminal

---

### View in Browser

Open: http://localhost:5173

**You should see:**
- Hero section with name
- About section
- Skills section
- Projects section
- Education section
- Certifications section
- Contact section
- Footer

---

## ✏️ Making Your First Changes

### Change 1: Update Your Name (2 minutes)

1. Open `src/components/Hero.jsx` in any text editor
2. Find this line (around line 82):
   ```jsx
   <span className="gradient-text">Thivya Sathananthan</span>
   ```
3. Change to:
   ```jsx
   <span className="gradient-text">YOUR NAME HERE</span>
   ```
4. **Save the file**
5. See it change in browser instantly! ✨

---

### Change 2: Update Your Email (2 minutes)

1. Open `src/components/Contact.jsx`
2. Find the `contactInfo` array (around line 32)
3. Find:
   ```jsx
   value: 's.thivya31@gmail.com',
   link: 'mailto:s.thivya31@gmail.com',
   ```
4. Change to your email
5. Save and check browser!

---

### Change 3: Add Your Photo (5 minutes)

1. Get your photo (JPG or PNG)
2. Rename it to `profile.jpg`
3. Place it in the `public` folder
4. Open `src/components/Hero.jsx`
5. Find the profile placeholder (around line 68)
6. Replace the entire div with:
   ```jsx
   <img 
     src="/profile.jpg" 
     alt="Your Name" 
     className="w-full h-full rounded-full object-cover"
   />
   ```
7. Save and see your photo!

---

## 🗂️ Understanding the Structure

### Key Folders

```
thivya-portfolio/
├── src/                    # Your code lives here
│   ├── components/        # React components (sections)
│   ├── App.jsx           # Main app
│   ├── main.jsx          # Entry point
│   └── index.css         # Styles
├── public/               # Static files (images, CV)
├── Documentation files   # Guides like this one
└── Configuration files   # Setup files
```

---

### Key Files to Edit

**Personal Information:**
- `src/components/Hero.jsx` - Name, title, tagline
- `src/components/Contact.jsx` - Email, links

**Content:**
- `src/components/About.jsx` - Your story
- `src/components/Skills.jsx` - Your skills
- `src/components/Projects.jsx` - Your projects
- `src/components/Education.jsx` - Your education
- `src/components/Certifications.jsx` - Your certifications

**Assets:**
- `public/profile.jpg` - Your photo
- `public/cv.pdf` - Your resume

---

## 🎨 Common Tasks

### Add a New Skill

1. Open `src/components/Skills.jsx`
2. Find `skillCategories` array
3. Find the category (Frontend, Backend, Database, Tools)
4. Add your skill to the `skills` array:
   ```jsx
   skills: ['HTML', 'CSS', 'JavaScript', 'YOUR NEW SKILL'],
   ```
5. Save!

---

### Update a Project

1. Open `src/components/Projects.jsx`
2. Find the `projects` array
3. Find the project you want to edit
4. Update the fields:
   ```jsx
   {
     title: 'Your Project Name',
     description: 'Your description...',
     features: ['Feature 1', 'Feature 2'],
     technologies: ['Tech1', 'Tech2'],
     demoLink: 'https://your-demo.com',
     githubLink: 'https://github.com/you/project',
   }
   ```
5. Save!

---

### Add Your CV

1. Export your CV as PDF
2. Rename it to `cv.pdf`
3. Place it in the `public` folder
4. The download button automatically works!

---

### Change Colors

1. Open `tailwind.config.js`
2. Find the `colors` section
3. Change the hex values:
   ```javascript
   lavender: {
     500: '#a855f7', // Change this
     600: '#9333ea', // And this
   }
   ```
4. Save and see the new colors!

---

### Test Dark Mode

1. Click the moon/sun icon in the top-right
2. Watch the theme change
3. Preference is saved automatically

---

### Test Mobile View

1. Press `F12` in browser (opens DevTools)
2. Click the device icon (or press `Ctrl+Shift+M`)
3. Select different devices
4. See how it looks on mobile!

---

## 🐛 Troubleshooting

### Issue: "npm: command not found"

**Problem:** Node.js is not installed or not in PATH

**Solution:**
1. Download Node.js from [nodejs.org](https://nodejs.org/)
2. Install it
3. Restart your terminal
4. Try again

---

### Issue: "Cannot be loaded because running scripts is disabled"

**Problem:** PowerShell execution policy

**Solution:**
1. Open PowerShell **as Administrator**
2. Run:
   ```powershell
   Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```
3. Type `Y` and press Enter
4. Close and reopen PowerShell
5. Try again

---

### Issue: Blank Page in Browser

**Problem:** JavaScript error

**Solution:**
1. Press `F12` to open DevTools
2. Click "Console" tab
3. Look for red error messages
4. If you see errors, check what file you last edited
5. Make sure all brackets `{}`, parentheses `()`, and quotes `""` are closed

---

### Issue: Changes Not Appearing

**Problem:** File not saved or wrong file

**Solution:**
1. Make sure you saved the file (`Ctrl+S`)
2. Check the browser console for errors
3. Try stopping the server (`Ctrl+C`) and starting again (`npm run dev`)

---

### Issue: Port Already in Use

**Problem:** Another app is using port 5173

**Solution:**
- Vite automatically uses the next port (5174, 5175, etc.)
- Check the terminal for the actual port number
- Or stop the other app using port 5173

---

## 📚 Next Steps

Once you're comfortable with basic changes:

1. **Read CUSTOMIZATION_GUIDE.md** - Detailed customization instructions
2. **Update all content** - Make it truly yours
3. **Add your images** - Profile photo and project screenshots
4. **Test thoroughly** - All sections, all devices, all links
5. **Read DEPLOYMENT_GUIDE.md** - Learn how to deploy
6. **Deploy!** - Share with the world

---

## 🎯 Learning Resources

### React
- [React Docs](https://react.dev) - Official documentation
- [React Tutorial](https://react.dev/learn) - Learn React basics

### Tailwind CSS
- [Tailwind Docs](https://tailwindcss.com/docs) - All utilities
- [Tailwind Cheat Sheet](https://nerdcave.com/tailwind-cheat-sheet) - Quick reference

### Vite
- [Vite Guide](https://vitejs.dev/guide/) - Build tool guide

---

## 💡 Tips for Success

1. **Save often** - Changes appear instantly when you save
2. **Check console** - Press F12 to see errors
3. **One change at a time** - Easier to find issues
4. **Test as you go** - Don't wait until the end
5. **Read the docs** - All guides are there to help you
6. **Don't worry** - You can't break anything permanently!

---

## 🆘 Still Stuck?

1. **Check the browser console** (F12) for error messages
2. **Read the relevant documentation file**:
   - Installation issues → SETUP_INSTRUCTIONS.md
   - Customization questions → CUSTOMIZATION_GUIDE.md
   - Deployment questions → DEPLOYMENT_GUIDE.md
3. **Search the error message** online
4. **Review the code comments** in the files
5. **Start fresh** - Delete `node_modules`, run `npm install` again

---

## ✅ Quick Reference

### Common Commands

```bash
# Install dependencies (first time only)
npm install

# Start development server
npm run dev

# Stop server
Ctrl + C

# Build for production
npm run build

# Preview production build
npm run preview
```

### Common Shortcuts

- `Ctrl + S` - Save file
- `Ctrl + C` - Stop server
- `F12` - Open browser DevTools
- `Ctrl + Shift + M` - Toggle device view
- `Ctrl + R` - Refresh browser

---

## 🎉 You're Ready!

You now know how to:
- ✅ Start the development server
- ✅ Make basic changes
- ✅ Update content
- ✅ Add images
- ✅ Test your changes
- ✅ Troubleshoot issues

**Keep going! Your portfolio is going to look amazing!** 🚀

---

## 📧 Questions?

If you get stuck:
- Reread this guide
- Check other documentation files
- Use browser DevTools
- Take a break and come back fresh!

---

**Happy customizing!** ✨

Made with ❤️ for Thivya Sathananthan
