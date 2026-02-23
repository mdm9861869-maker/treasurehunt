# ✅ Final Step: Push to GitHub

Your local git repository is ready! Now push it to GitHub in 5 minutes.

## Step 1: Create a GitHub Repository

1. Go to https://github.com/new
2. Name it `treasure-hunt` (or any name you prefer)
3. Make it **PUBLIC** (required for free GitHub Pages)
4. Click "Create repository"

⚠️ Do NOT initialize with README, .gitignore, or license (you already have them)

## Step 2: Copy Your Repository URL

On the GitHub page, you'll see:
- **HTTPS**: `https://github.com/YOUR-USERNAME/treasure-hunt.git`
- **SSH**: `git@github.com:YOUR-USERNAME/treasure-hunt.git`

Copy the HTTPS URL (easiest)

## Step 3: Push Your Code

Replace `YOUR-USERNAME` and `treasure-hunt` in the command below, then run it:

```bash
cd "d:\Treasure hunt"
git remote add origin https://github.com/YOUR-USERNAME/treasure-hunt.git
git push -u origin main
```

**Example** (if your username is "john-doe"):
```bash
git remote add origin https://github.com/john-doe/treasure-hunt.git
git push -u origin main
```

You may see a login dialog - sign in with your GitHub credentials.

## Step 4: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages** (left sidebar)
3. Under "Build and deployment":
   - Source: Select **Deploy from a branch**
   - Branch: Click and select **gh-pages**
   - Path: Select **/ (root)**
4. Click **Save**

## Step 5: Wait & Verify

GitHub Actions will automatically:
- ✅ Build your app
- ✅ Deploy to GitHub Pages
- ✅ Show you the live URL

This takes 2-3 minutes. You'll see a green checkmark in Settings > Pages when done.

---

## Your Live URLs

Once deployed, you'll have:

- **Home**: `https://YOUR-USERNAME.github.io/treasure-hunt`
- **Admin Setup**: `https://YOUR-USERNAME.github.io/treasure-hunt/#admin`
- **Player Game**: `https://YOUR-USERNAME.github.io/treasure-hunt/#play`

---

## Troubleshooting

### "fatal: not a git repository" when pushing?
You're in the wrong directory. Make sure you're in:
```bash
cd "d:\Treasure hunt"
```

### GitHub asks for credentials?
This is normal. Enter your GitHub username and use a personal access token as password:
1. Go to https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Give it `repo` and `workflow` permissions
4. Copy the token
5. Use it as your password when Git asks

### Still can't push?
Try using GitHub SSH instead:
```bash
git remote set-url origin git@github.com:YOUR-USERNAME/treasure-hunt.git
```

Then set up SSH keys: https://docs.github.com/en/authentication/connecting-to-github-with-ssh

---

## Done! 🎉

Your Treasure Hunt app is now live on the internet!

**Next**: Share the `#play` link with your fiancée and watch her find the eggs! 🥚✨

For updates: Just `git push` and GitHub automatically rebuilds in 2-3 minutes.

---

Questions? Check [GITHUB_DEPLOYMENT.md](./GITHUB_DEPLOYMENT.md) for the full guide.
