# 🚀 GitHub Pages Deployment Guide

Your Treasure Hunt app is ready to deploy to GitHub Pages with **one simple push**!

## Quick Setup (5 minutes)

### Step 1: Create a GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Create a new repository named `treasure-hunt` (or any name)
3. Choose "Public" (required for free GitHub Pages)
4. Do NOT initialize with README/gitignore (you already have them)
5. Click "Create repository"

### Step 2: Push Your Code to GitHub

In your terminal (in the `d:\Treasure hunt` folder):

```bash
git init
git add .
git commit -m "Initial commit: Treasure Hunt app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/treasure-hunt.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your actual GitHub username.

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages** (left sidebar)
3. Under "Build and deployment":
   - Source: Select **Deploy from a branch**
   - Branch: Select **gh-pages** and **/ (root)**
   - Click **Save**

That's it! GitHub Actions will:
- ✅ Automatically build your app when you push
- ✅ Deploy to `https://YOUR-USERNAME.github.io/treasure-hunt`
- ✅ Keep it updated with every push

## Verification

After 1-2 minutes:
1. Go to **Settings** → **Pages**
2. You'll see a green checkmark with your deployment URL
3. Click the URL to visit your live treasure hunt app!

## Usage After Deployment

Your live app will have:

- **Home Page**: `https://YOUR-USERNAME.github.io/treasure-hunt`
- **Admin Setup**: `https://YOUR-USERNAME.github.io/treasure-hunt/#admin`
- **Player Game**: `https://YOUR-USERNAME.github.io/treasure-hunt/#play`

### Workflow

1. **You (Admin)**: 
   - Visit `#admin` to configure hunt
   - Click "Deploy Hunt"

2. **Your Fiancée (Player)**:
   - Visit `#play` to play
   - Automatically loads your latest hunt config

3. **Make Changes**:
   - Edit code locally
   - Push to GitHub: `git push`
   - GitHub automatically rebuilds and deploys (2-3 minutes)

## Custom Domain (Optional)

Want to use your own domain like `treasurehunt.com`?

1. Buy a domain (Namecheap, GoDaddy, etc.)
2. In your domain registrar, add these DNS records:
   ```
   185.199.108.153
   185.199.109.153
   185.199.110.153
   185.199.111.153
   ```
3. In GitHub **Settings** → **Pages** → Enter your domain
4. GitHub will auto-generate an HTTPS certificate

## Troubleshooting

### "404 Not Found" or blank page?

1. Check **Settings** → **Pages** shows deployment status is "✅ Deployed"
2. Look at **Actions** tab to see if build completed
3. If build failed, check the error in the workflow logs
4. Try hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)

### Hash routing not working (`#admin`, `#play`)?

- This is normal and works correctly
- Make sure you're visiting: `https://YOUR-USERNAME.github.io/treasure-hunt/#admin`
- Not: `https://YOUR-USERNAME.github.io/treasure-hunt/#admin/`

### Want to change repo name later?

Update this in `vite.config.ts`:
```typescript
base: './', // Works with any repo name
```

## File Structure for GitHub

Your repository should have:
```
treasure-hunt/
├── .github/
│   └── workflows/
│       └── deploy.yml          ← GitHub Actions config (already created)
├── src/
│   ├── components/
│   ├── utils/
│   ├── types/
│   ├── App.tsx
│   └── index.css
├── .gitignore                  ← Ignore node_modules & dist
├── package.json
├── vite.config.ts
├── README.md
└── index.html
```

## FAQ

**Q: Can multiple people use the same app?**
A: Yes! Share the URL with anyone. Admin uses `#admin`, players use `#play`.

**Q: Does it work on mobile?**
A: Yes! Fully responsive design.

**Q: Do I need to pay for GitHub Pages?**
A: No! Free for public repos.

**Q: Can I make it private?**
A: Only if you get GitHub Pro ($4/month). Private repos can't use free GitHub Pages.

**Q: How often can I update?**
A: As often as you want! Just `git push` and it redeploys automatically.

---

That's all! Your treasure hunt is now live on the internet! 🎉

Questions? Check the main [README.md](../README.md) or the deployment guide.
