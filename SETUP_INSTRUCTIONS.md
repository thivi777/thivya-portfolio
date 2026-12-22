# Setup Instructions for Thivya Portfolio

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (version 16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

## Step 1: Enable Script Execution (Windows Only)

If you're on Windows and encounter PowerShell script execution errors, you need to enable script execution:

### Option A: Enable for Current Session (Recommended)
Open PowerShell as Administrator and run:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process
```

### Option B: Enable Permanently
Open PowerShell as Administrator and run:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## Step 2: Install Dependencies

Open your terminal (PowerShell, Command Prompt, or Terminal) in the project folder and run:

```bash
npm install
```

This will install all required packages:
- React 18.2.0
- React DOM 18.2.0
- Framer Motion 10.16.4
- Lucide React 0.294.0
- Vite 5.0.0
- Tailwind CSS 3.3.5
- And other development dependencies

## Step 3: Run the Development Server

After installation completes, start the development server:

```bash
npm run dev
```

The server will start and you'll see output similar to:
```
VITE v5.0.0  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

## Step 4: Open in Browser

Open your web browser and navigate to:
```
http://localhost:5173
```

You should now see your portfolio website running!

## Step 5: Build for Production

When you're ready to deploy, create an optimized production build:

```bash
npm run build
```

This creates a `dist` folder with all optimized files ready for deployment.

To preview the production build locally:

```bash
npm run preview
```

## Troubleshooting

### Issue: "npm: command not found" or "npm is not recognized"

**Solution**: Node.js is not installed or not in your PATH.
1. Download and install Node.js from [nodejs.org](https://nodejs.org/)
2. Restart your terminal after installation
3. Verify installation: `node --version` and `npm --version`

### Issue: "Cannot be loaded because running scripts is disabled"

**Solution**: PowerShell execution policy needs to be updated (see Step 1 above).

### Issue: Port 5173 is already in use

**Solution**: Either:
- Stop the other application using port 5173
- Or Vite will automatically use the next available port (5174, 5175, etc.)

### Issue: Blank page or errors in console

**Solution**:
1. Clear browser cache
2. Delete `node_modules` and `package-lock.json`
3. Run `npm install` again
4. Restart the dev server

## Alternative: Using Yarn

If you prefer yarn over npm:

```bash
# Install yarn globally (if not installed)
npm install -g yarn

# Install dependencies
yarn

# Run dev server
yarn dev

# Build for production
yarn build
```

## Next Steps

1. **Customize Content**: Update components with your actual information
2. **Add Photos**: Replace placeholder images with your photos
3. **Update Links**: Add actual project URLs and GitHub links
4. **Connect Backend**: Integrate contact form with a backend service
5. **Deploy**: Deploy to Vercel, Netlify, or GitHub Pages

## Need Help?

If you encounter any issues:
1. Check the error message in the terminal
2. Look for solutions in the README.md file
3. Ensure all prerequisites are properly installed
4. Try deleting `node_modules` and reinstalling

---

Happy coding! 🚀
