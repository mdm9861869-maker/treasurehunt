# 🥚 Treasure Hunt - Interactive Easter Egg Hunt Game

A beautiful, interactive treasure hunt application designed to create a fun and engaging Easter egg hunt experience. Built with React, Tailwind CSS, and GSAP animations.

## ✨ Features

- 🎨 **Glassmorphism UI** - Modern, elegant Apple-style interface
- ✨ **GSAP Animations** - Smooth, delightful animations for every interaction
- 📱 **Mobile First** - Fully responsive design for all devices
- ⚙️ **Auto-Generated Riddles** - Intelligent riddle generation based on room locations
- 💾 **Progress Saving** - Game progress automatically saves to localStorage
- 🔄 **Config Deployment** - Easy setup and sharing of hunts
- 😄 **Fun & Silly** - Humorous, engaging riddles and interactions

## 🚀 Deploy to GitHub Pages (5 Minutes!)

Fully automated deployment with one click:

1. **Push to GitHub**
   ```bash
   git push
   ```

2. **GitHub Actions automatically:**
   - ✅ Builds your app
   - ✅ Deploys to GitHub Pages
   - ✅ Updates on every push

**[👉 Follow the detailed GitHub Pages guide →](./GITHUB_DEPLOYMENT.md)**

Or skip to the quick setup below ⬇️

## Quick Start (Local Development)

### Installation

```bash
npm install
```

### Running the Development Server

```bash
npm run dev
```

The app will open at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

Creates an optimized `dist/` folder ready for deployment.

## Usage

### For the Admin (You) - `/#admin`

1. **Configure Hunt**:
   - Select number of eggs (1-10)
   - Choose which rooms to use (Living Room, Kitchen)
   - Click "Generate Riddles"

2. **Review Instructions** - Expand to see where each egg goes

3. **Deploy Hunt** - Click "Deploy Hunt"
   - Saves to localStorage
   - Player immediately sees new config

4. **Optional**: Download config as JSON for backup

### For Your Fiancé (Player) - `/#play`

1. **Start Game** - Page loads your hunt configuration automatically

2. **Solve Riddles**:
   - Read the main clue
   - Click "Need Help?" for easier hint
   - Click "Found It!" when discovered

3. **Progress** - Visual progress bar updates automatically

4. **Complete** - Find all eggs to win!

## How It Works

### Admin Side (`/#admin`)
- Egg configuration (1-10)
- Room selection
- Auto-generated location-based riddles
- View admin instructions for hiding spots
- Download config as JSON
- Deploy hunt (saves to localStorage)

### Player Side (`/#play`)
- Loads admin's configuration automatically
- Displays riddles and hints
- Tracks progress with visual bar
- Auto-saves game to localStorage
- Celebration animation on completion

### Syncing
- **Admin deploys** → Config saved to browser's localStorage
- **Player visits `#play`** → Automatically loads latest config
- **Works on same device or across devices** (same browser)

## 🏠 Available Rooms

- 🛋️ **Living Room** - Couch, TV stand, bookshelf, furniture
- 🍽️ **Kitchen** - Refrigerator, drawers, cabinets, appliances

(Easy to add more rooms - edit `riddleEngine.ts`)

## 🛠️ Tech Stack

| Tech | Purpose |
|---|---|
| **React 18** | UI framework |
| **TypeScript** | Type-safe code |
| **Tailwind CSS** | Styling + Glassmorphism |
| **GSAP** | Smooth animations |
| **Vite** | Build tool |

## 📁 Project Structure

```
treasure-hunt/
├── .github/workflows/
│   └── deploy.yml              ← Auto-deploy config
├── src/
│   ├── components/
│   │   ├── AdminDashboard.tsx  # Admin setup
│   │   └── PlayerGame.tsx      # Game interface
│   ├── types/index.ts          # TypeScript types
│   ├── utils/
│   │   ├── riddleEngine.ts     # Riddle generation
│   │   └── dataSync.ts         # Storage handling
│   ├── App.tsx                 # Routing
│   ├── main.tsx                # Entry point
│   └── index.css               # Styles + animations
├── vite.config.ts              # Vite config
├── package.json
└── README.md
```

## 🎯 Tips for Perfect Hunt

- 🎯 Hide eggs in obvious places - riddle should guide, not be impossible
- 📸 Take photos - memories are priceless!
- 🎁 Add small treats with each egg
- 🎉 Use silly, fun riddle wording
- ⏱️ Optional: Set a time limit

## 🔧 Development

### Adding New Riddles

Edit `src/utils/riddleEngine.ts`:

```typescript
export const livingRoomRiddles = [
  {
    main: "I'm soft and seating, where you relax and greeting...",
    help: "It's furniture you sit on"
  },
  // Add more...
];
```

### Adding New Rooms

1. Update room selection in `AdminDashboard.tsx`
2. Create riddles in `riddleEngine.ts`:
   ```typescript
   export const bedroomRiddles = [
     { main: "...", help: "..." }
   ];
   ```
3. Update `generateRiddles()` function

## 🚀 Deployment Options

| Platform | Setup Time | Cost | Pros |
|---|---|---|---|
| **GitHub Pages** ⭐ | 5 min | Free | Automatic on git push, no config needed |
| Vercel | 2 min | Free | Super fast, easy setup |
| Netlify | 3 min | Free | Great UI, easy rollbacks |

**→ [See GitHub Pages guide for step-by-step](./GITHUB_DEPLOYMENT.md)**

## ❓ FAQ

**Q: Can multiple people use the app?**
A: Yes! Admin uses `#admin`, players use `#play`.

**Q: Does it work on mobile?**
A: Yes! Fully responsive and touch-optimized.

**Q: Do I need a database?**
A: No! Everything runs in the browser using localStorage.

**Q: How do I update after deployment?**
A: Just `git push` - GitHub automatically rebuilds and deploys!

**Q: Can I use a custom domain?**
A: Yes! See the GitHub Pages guide for custom domain setup.

**Q: What if player closes the browser?**
A: Progress is saved! They can resume anytime.

## 🐛 Troubleshooting

| Problem | Solution |
|---|---|
| Config not loading | Ensure admin ran "Deploy Hunt" first |
| Progress not saving | Check localStorage is enabled |
| Animations lag | Close other tabs, check GPU acceleration |
| 404 on GitHub Pages | Hard refresh (Ctrl+Shift+R), check Settings > Pages |
| Hash routing broken | Visit `/#admin` not `/#admin/` |

## 💝 License

Built with ❤️ for someone very special.

---

**Ready?** Start with the [GitHub Pages deployment guide →](./GITHUB_DEPLOYMENT.md) 🥚✨

