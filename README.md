# Visual Chemistry Reaction Builder 🧪

An interactive virtual chemistry laboratory where you create real chemical reactions by connecting elements together. Watch particles flow, see reactions occur in real-time, and learn chemistry through visual experimentation!

![Chemistry Lab](https://img.shields.io/badge/Next.js-16-black?logo=next.js) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript) ![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss) ![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

### 🔬 Core Functionality
- **18+ Chemical Reactions** - Combustion, acid-base, precipitation, displacement, synthesis, decomposition
- **Visual Particle Animations** - Watch molecules flow along Bezier curves with vibrant colors
- **Real-time Reaction Detection** - Automatically detects valid combinations and triggers reactions
- **Educational Modals** - Learn about each reaction with detailed descriptions

### 🎮 Interaction
- **Drag-and-Drop Interface** - Add chemicals from the palette to the workspace
- **Bezier Connection Lines** - Connect chemicals with smooth, animated curves
- **Keyboard Shortcuts**:
  - `Delete`/`Backspace` - Remove selected node
  - `Esc` - Cancel connection or deselect
- **Node Selection** - Click to select with cyan glow effect

### 📊 Advanced Features
- **Reaction History Panel** - Track all reactions with statistics and achievements
- **Save/Load Workspace** - Export/import as JSON or auto-save to browser
- **Interactive Tutorial** - First-time user guidance with step-by-step tooltips
- **Achievement System** - Unlock badges (First Reaction, Chemist, Lab Expert)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/Visual-Chemistry-Reaction-Builder.git
cd Visual-Chemistry-Reaction-Builder

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 How to Use

1. **Add Chemicals** - Click on elements in the left palette (e.g., H2, O2)
2. **Connect** - Drag from one chemical's connection handle to another
3. **Watch Reactions** - Valid combinations automatically trigger reactions!
4. **Explore** - Try combining different elements to discover 18+ reactions

### Example Reactions

- **Water Synthesis**: H2 + O2 → H2O
- **Salt Formation**: Na + Cl → NaCl
- **Rust Formation**: Fe + O2 → Fe2O3
- **Acid-Base Neutralization**: HCl + NaOH → H2O + NaCl
- **Magnesium Combustion**: Mg + O2 → MgO (brilliant white flame!)

## 📁 Project Structure

```
Visual-Chemistry-Reaction-Builder/
├── app/
│   ├── page.tsx              # Main page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles & animations
├── components/
│   ├── Workspace.tsx         # Main workspace logic
│   ├── ChemicalNode.tsx      # Individual chemical nodes
│   ├── EducationalModal.tsx  # Reaction info modals
│   ├── ReactionHistory.tsx   # History tracking panel
│   ├── WelcomeModal.tsx      # Tutorial welcome screen
│   └── TutorialTooltip.tsx   # Step-by-step guidance
├── data/
│   ├── chemicals.ts          # Chemical definitions (50+ elements)
│   └── reactions.ts          # Reaction rules engine (18+ reactions)
└── public/                   # Static assets
```

## 🛠️ Technology Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 🧬 Chemistry Database

### Elements (24+)
H2, O2, N2, Cl2, Na, K, Ca, Mg, Fe, Cu, Ag, S, C, and more

### Compounds (26+)
H2O, NaCl, CO2, NH3, H2SO4, HCl, AgNO3, CaCO3, and more

### Reaction Types
- **Combustion** - Burning reactions with oxygen
- **Acid-Base** - Neutralization reactions
- **Precipitation** - Solid formation
- **Displacement** - Metal replacement
- **Synthesis** - Combination reactions
- **Decomposition** - Breakdown reactions

## 🎨 Design Features

- **Glassmorphism** - Translucent panels with backdrop blur
- **Neon Accents** - Vibrant green and blue highlights
- **Dark Theme** - Easy on the eyes for long sessions
- **Smooth Animations** - Framer Motion transitions
- **Responsive** - Works on desktop and tablet

## 📸 Screenshots

*TODO: Add screenshots here*

## 🔧 Development

### Build for Production

```bash
npm run build
```

### Run Production Build

```bash
npm start
```

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/Visual-Chemistry-Reaction-Builder)

Or manually:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## 📝 License

MIT License - feel free to use this project for learning or in your own applications!

## 🤝 Contributing

Contributions welcome! Areas for improvement:
- Add more chemical reactions
- Implement 3D molecule visualization
- Add sound effects for reactions
- Mobile touch optimization
- Multiplayer collaborative mode

## 🙏 Acknowledgments

- Chemical reaction data based on standard chemistry textbooks
- Particle animation inspired by real molecular motion
- Educational content designed for high school/college level

## 📧 Contact

Created by [Your Name] - Feel free to reach out!

---

**⭐ Star this repo if you found it helpful!**
