# 🚀 Deploy in 60 Seconds

Don't want to read the long guide? Here's the ultra-quick version:

## 1. Create GitHub Repo

Go to https://github.com/new and create a public repo (name doesn't matter)

## 2. Push Your Code

```bash
git init
git add .
git commit -m "treasure hunt"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

Replace `YOUR-USERNAME` and `YOUR-REPO` with your actual values.

## 3. Enable GitHub Pages

1. Go to your repo on GitHub
2. Settings → Pages
3. Select "gh-pages" branch and "/" root
4. Save

**Done!** 🎉 Wait 2-3 minutes, then check Settings > Pages for your live URL.

---

**More details?** → [Full GitHub Deployment Guide](./GITHUB_DEPLOYMENT.md)

**Want to test locally first?**
```bash
npm install
npm run dev
```
Then visit `http://localhost:5173`

---

### Usage After Deploy

- **You (Admin)**: `https://YOUR-USERNAME.github.io/YOUR-REPO/#admin`
- **Her (Player)**: `https://YOUR-USERNAME.github.io/YOUR-REPO/#play`

Or without the hash, she can click "Play Hunt" on the home page.

That's it! 🥚✨
