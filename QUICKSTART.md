# AI Career Framework - Quick Start Guide

## 🎯 For MacBook Pro Users

This guide will help you run the AI Career Framework presentation on your local MacBook Pro.

## Step 1: Install Node.js

If you don't have Node.js installed:

1. Visit: https://nodejs.org/
2. Download the **LTS version** (recommended for most users)
3. Run the installer and follow the prompts
4. Verify installation:
   ```bash
   node --version
   npm --version
   ```

## Step 2: Clone the Repository

Open Terminal and run:

```bash
# Navigate to where you want the project
cd ~/Documents  # or wherever you prefer

# Clone the repository
git clone https://github.com/maynard242/AI_Career_Ladder.git

# Navigate to the project
cd AI_Career_Ladder
```

## Step 3: Install and Run

```bash
# Navigate to the presentation folder
cd career_framework/nextjs_space

# Install dependencies
npm install --legacy-peer-deps

# Start the presentation
npm run dev
```

## Step 4: View the Presentation

Open your browser (Chrome, Safari, or Firefox) and go to:

```
http://localhost:3000
```

You'll see the AI Career Framework presentation!

## 🎨 What You'll See

- **18 professional slides** covering the entire AI career framework
- **6 role categories**: Data Engineer, Data Scientist, ML Engineer, Gen AI Engineer, AI Researcher, MLOps Engineer
- **Gen AI/LLM skills** integrated at all career levels (L3-L11)
- **Version 2.0** - Updated for 2025 with latest industry standards

## 📊 Navigating Slides

- **Home page**: http://localhost:3000 (redirects to slide 1)
- **Direct access**: http://localhost:3000/pages/1 through http://localhost:3000/pages/18
- **Use your browser's back/forward buttons** to navigate between slides

## 🛑 Stopping the Server

When you're done viewing:

Press `Ctrl+C` in the Terminal window where the server is running.

## 📚 Full Documentation

For detailed information, see:
- `career_framework/nextjs_space/README.md` - Complete setup and usage guide
- `UPDATES_2025_GEN_AI.md` - Detailed framework changes and research

## ⚡ Quick Commands Reference

```bash
# Install dependencies
npm install --legacy-peer-deps

# Start development server
npm run dev

# Build for production
npm run build

# Run production build
npm start
```

## 🆘 Common Issues

### "Port 3000 already in use"
```bash
# Kill the process on port 3000
lsof -ti:3000 | xargs kill -9
# Then run npm run dev again
```

### "Module not found" errors
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

## 💻 System Requirements

- **macOS**: 10.13 or later (your macOS 26 is perfect!)
- **Node.js**: v18 or higher
- **RAM**: 4GB minimum, 8GB recommended
- **Browser**: Chrome, Safari, Firefox, or Edge

## 🎓 What's New in Version 2.0?

✅ Expanded from 3 to **6 role categories**
✅ **Gen AI/LLM skills** at every level
✅ Updated benchmarks: Google, **OpenAI**, **Microsoft**, **Anthropic**
✅ Comprehensive competency matrix
✅ Skills progression framework for 2025

---

**Need Help?** Check the full README in `career_framework/nextjs_space/README.md`
