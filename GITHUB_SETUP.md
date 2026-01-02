# GitHub Setup Instructions

## Step 1: Create a GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name**: `dino-runner` (or any name you prefer)
   - **Description**: "A pixelated side-scrolling Dino Runner game with forest theme"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

## Step 2: Connect Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these commands in your terminal:

```bash
cd "/Users/swatimittal/dino runner"
git remote add origin https://github.com/YOUR_USERNAME/dino-runner.git
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username!**

## Step 3: Push Your Code

If you haven't already, run:
```bash
git push -u origin main
```

You'll be prompted for your GitHub credentials (username and personal access token).

## Alternative: Using SSH (if you have SSH keys set up)

If you prefer SSH:
```bash
git remote add origin git@github.com:YOUR_USERNAME/dino-runner.git
git push -u origin main
```

## Quick Commands Reference

```bash
# Check status
git status

# Add changes
git add .

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push

# Pull from GitHub
git pull
```

## Troubleshooting

- **Authentication issues**: You may need to use a Personal Access Token instead of password
- **Branch name mismatch**: If GitHub uses 'main' and you have 'master', rename: `git branch -m main`
- **Remote already exists**: Remove it first: `git remote remove origin`, then add again

