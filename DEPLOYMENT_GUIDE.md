# Treasure Hunt - Deployment Guide

## How It Works

Your treasure hunt app now has **completely separate Admin and Player areas** that sync automatically via localStorage.

### URL Structure

When you deploy, you'll have ONE main URL that routes to different areas:

- **Home Page**: `https://yoursite.com/#home`
- **Admin Setup**: `https://yoursite.com/#admin`
- **Player Game**: `https://yoursite.com/#play`

Or without hash (same result):
- `https://yoursite.com/` → Goes to home

## Setup & Deployment Flow

### For Admin (You)

1. Visit `https://yoursite.com/#admin`
2. Configure the hunt:
   - Set number of eggs (1-10)
   - Select rooms (Living Room, Kitchen, etc.)
   - Click "Generate Riddles"
   - Review egg locations & riddles
3. Click "🚀 Deploy Hunt"
   - This saves the hunt configuration to the browser's storage
   - You're redirected home
4. The hunt is now ready for the player!

### For Player (Fiancée)

1. Visit `https://yoursite.com/#play`
   - The app loads the admin's configuration automatically
   - Player sees "Number of eggs to find: X"
2. Start solving riddles and finding eggs!
3. Progress is saved automatically - they can close the browser and resume later
4. When all eggs are found, celebration animation plays

## Syncing Between Admin & Player

- **Admin deploys** → Configuration saved to localStorage
- **Player loads** `#play` → Automatically loads the latest configuration
- **Works on same device** or **across devices** (if using same browser/account)

## Deployment Steps

### For GitHub Pages

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `dist` folder to GitHub Pages

3. Your URL will be: `https://yourusername.github.io/treasure-hunt`

### For Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repo to Vercel
3. Vercel auto-deploys when you push
4. Your URL will be: `https://your-project.vercel.app`

## Testing Locally

To test both sides:

1. **Terminal 1 - Dev Server** (if not already running):
   ```bash
   npm run dev
   ```

2. **Two Browser Windows**:
   - Window 1: Admin setup at `http://localhost:5173/#admin`
   - Window 2: Player game at `http://localhost:5173/#play`
   
3. Deploy in admin window → player window immediately loads the new config

## Features

✅ Admin can configure eggs, rooms, and riddles
✅ Automatic riddle generation based on locations
✅ Player progress saved across sessions
✅ Real-time sync between admin and player
✅ Beautiful glassmorphism design
✅ GSAP animations throughout
✅ Mobile responsive
✅ No backend needed (everything in browser)

## Tips

- The "Download Config" button lets you save your hunt as JSON as backup
- Each hunt deployment overwrites the previous one
- Player progress is tied to the current hunt configuration
- If you want to start fresh, just configure a new hunt and deploy

---

Ready to create the perfect treasure hunt! 🥚✨
