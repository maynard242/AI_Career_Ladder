# AI Career Framework Presentation

A Next.js-based presentation system showcasing the AI Career Framework Version 2.0 for the Generative AI era.

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your MacBook Pro:

- **Node.js** (v18 or higher recommended)
  - Check version: `node --version`
  - Download from: https://nodejs.org/
- **npm** (comes with Node.js)
  - Check version: `npm --version`
- **Git** (for cloning the repository)
  - Check version: `git --version`
  - macOS usually has git pre-installed

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/maynard242/AI_Career_Ladder.git
cd AI_Career_Ladder/career_framework/nextjs_space
```

### 2. Install Dependencies

```bash
npm install --legacy-peer-deps
```

> **Note:** We use `--legacy-peer-deps` due to some peer dependency conflicts in the current package versions. This is safe and normal for this project.

### 3. Start the Development Server

```bash
npm run dev
```

You should see output like:
```
▲ Next.js 14.2.28
- Local:        http://localhost:3000

✓ Ready in 3.2s
```

### 4. View the Presentation

Open your browser and navigate to:
```
http://localhost:3000
```

The app will automatically redirect you to the first slide.

## 📊 Navigation

### Available Slides (18 total)

| Slide | Title | Updated with Gen AI |
|-------|-------|---------------------|
| 1 | AI Career Framework Title | ✅ Yes |
| 2 | Framework Overview & Objectives | ✅ Yes |
| 3 | Career Track Overview | ✅ Yes |
| 4 | Google L3-L11 Leveling System | - |
| 5 | Entry Level (L3-L4) | ✅ Yes |
| 6 | Senior Level (L5) | ✅ Yes |
| 7 | Staff Level (L6) | ✅ Yes |
| 8 | Principal Level (L7-L8) | - |
| 9 | Executive Level (L9-L11) | - |
| 10 | Management Track Overview | - |
| 11 | Tech Lead to Manager Transition | - |
| 12 | Senior Manager to Director Path | - |
| 13 | Core Competencies Matrix | ✅ Yes |
| 14 | Skills Progression Framework | ✅ Yes |
| 15 | Assessment & Progression Criteria | - |
| 16 | Salary Ranges & Market Positioning | - |
| 17 | Implementation Roadmap | - |
| 18 | Next Steps & Resources | - |

### Direct Navigation

Access any slide directly via URL:
```
http://localhost:3000/pages/1
http://localhost:3000/pages/2
...
http://localhost:3000/pages/18
```

## 🛠️ Available Scripts

### Development

```bash
npm run dev
```
Starts the development server with hot-reloading at http://localhost:3000

### Build for Production

```bash
npm run build
```
Creates an optimized production build

### Start Production Server

```bash
npm run build
npm start
```
Runs the production build locally

### Linting

```bash
npm run lint
```
Checks code quality and style

## 📱 Presentation Dimensions

All slides are designed for:
- **Width:** 1920px
- **Height:** 1080px (16:9 aspect ratio)
- Optimized for fullscreen presentation

## 🎨 Key Features

### Version 2.0 Updates (Gen AI Era)

✅ **6 Distinct Role Categories:**
- Data Engineer
- Data Scientist
- ML Engineer
- Gen AI Engineer (NEW)
- AI Researcher
- MLOps Engineer (NEW)

✅ **Gen AI/LLM Skills Integration:**
- Entry level (L3-L4): LLM APIs, basic prompting, embeddings
- Senior level (L5): RAG systems, vector databases, fine-tuning
- Staff level (L6): Complex LLM architectures, agents, custom training
- Principal level (L7-L8): Org LLM strategy, novel Gen AI applications
- Distinguished level (L9+): Pioneer new Gen AI paradigms

✅ **Updated Industry Benchmarks:**
- Google, OpenAI, Microsoft, Anthropic, Thoughtworks

## 🔧 Troubleshooting

### Port 3000 Already in Use

If you see an error that port 3000 is in use:

```bash
# Kill the process using port 3000
lsof -ti:3000 | xargs kill -9

# Or use a different port
npm run dev -- -p 3001
```

### Module Not Found Errors

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Build Errors

If you encounter build errors:

```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

### macOS-Specific Issues

If you get permission errors on macOS:

```bash
# Fix npm permissions (if needed)
sudo chown -R $(whoami) ~/.npm
sudo chown -R $(whoami) node_modules
```

## 📂 Project Structure

```
nextjs_space/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page (redirects to slide 1)
│   └── pages/
│       ├── 1/page.tsx      # Slide 1
│       ├── 2/page.tsx      # Slide 2
│       └── ...             # Slides 3-18
├── components/
│   ├── ui/                 # Reusable UI components
│   └── ...
├── lib/                    # Utility functions
├── public/                 # Static assets
├── .gitignore              # Git ignore rules
├── package.json            # Dependencies
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS config
└── README.md               # This file
```

## 🎯 Making Changes

### Editing Slide Content

Slide content is defined in two places:

1. **Content Specifications** (markdown):
   - Location: `../layout_plan/slide_XX_plan.md`
   - Contains the content outline and design specifications

2. **Implementation** (React/TypeScript):
   - Location: `app/pages/X/page.tsx`
   - Contains the actual rendered component

To modify a slide:
1. Update the content spec in `layout_plan/`
2. Update the React component in `app/pages/`
3. The dev server will auto-reload

### Adding New Slides

1. Create a new directory: `app/pages/19/`
2. Add `page.tsx` with your slide component
3. Follow the existing slide patterns for consistency

## 📖 Documentation

For detailed information about the framework updates, see:
- `../../UPDATES_2025_GEN_AI.md` - Comprehensive update documentation
- `../layout_plan/common_guidelines.md` - Design guidelines

## 💡 Tips for Presentation

1. **Fullscreen Mode**: Press `F11` (or `Cmd+Shift+F` on Mac) for fullscreen
2. **Navigation**: Use browser back/forward or bookmark slides
3. **Print/Export**: Use browser print to PDF for handouts
4. **Screen Sharing**: Works great with Zoom, Teams, Google Meet

## 🔒 Environment Variables

This project doesn't require any environment variables for basic operation. If you need to configure specific settings:

```bash
# Create .env.local (optional)
cp .env.example .env.local
```

## 📄 License

See the main repository for license information.

## 🤝 Contributing

This is a government technology project. For contributions, please follow the standard git workflow:

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📞 Support

For issues or questions:
- Check this README first
- Review the troubleshooting section
- Check Next.js documentation: https://nextjs.org/docs
- Review the update documentation: `../../UPDATES_2025_GEN_AI.md`

---

**Version:** 2.0
**Last Updated:** 2025-11-16
**Framework:** Next.js 14.2.28
**Node.js:** v18+ recommended
