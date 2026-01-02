# How to Push to GitHub - Step by Step

## Where to Run Commands

Run these commands in your **Terminal** (command line). You can:
- Open Terminal app on Mac
- Or use the terminal in your code editor (VS Code, Cursor, etc.)

## Step-by-Step Instructions

### Step 1: Navigate to Your Project
First, make sure you're in the project directory. Run:

```bash
cd "/Users/swatimittal/dino runner"
```

Or if you're already in the project folder, you can skip this.

### Step 2: Create GitHub Repository Online
1. Go to https://github.com/new in your web browser
2. Repository name: `dino-runner` (or any name you like)
3. Description: "A pixelated side-scrolling Dino Runner game with forest theme"
4. Choose Public or Private
5. **IMPORTANT**: Do NOT check "Add a README file" or "Add .gitignore" (we already have these)
6. Click "Create repository"

### Step 3: Copy Your Repository URL
After creating the repo, GitHub will show you a page with setup instructions. 
You'll see a URL like: `https://github.com/YOUR_USERNAME/dino-runner.git`

**Copy that URL** - you'll need it in the next step.

### Step 4: Connect and Push (Run in Terminal)

Replace `YOUR_USERNAME` with your actual GitHub username in the first command:

```bash
git remote add origin https://github.com/YOUR_USERNAME/dino-runner.git
git branch -M main
git push -u origin main
```

**Example** (if your username is "swatimittal"):
```bash
git remote add origin https://github.com/swatimittal/dino-runner.git
git branch -M main
git push -u origin main
```

### Step 5: Authenticate
When you run `git push`, you'll be asked for:
- **Username**: Your GitHub username
- **Password**: Use a Personal Access Token (not your GitHub password)

To create a Personal Access Token:
1. Go to GitHub.com → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Give it a name like "dino-runner"
4. Select scopes: check "repo" (this gives full repository access)
5. Click "Generate token"
6. **Copy the token** (you won't see it again!)
7. Use this token as your password when pushing

## Quick Copy-Paste Commands

Once you have your GitHub repository URL, just run these 3 commands in order:

```bash
# 1. Add remote (replace with YOUR repository URL)
git remote add origin https://github.com/YOUR_USERNAME/dino-runner.git

# 2. Ensure branch is named 'main'
git branch -M main

# 3. Push to GitHub
git push -u origin main
```

## Troubleshooting

**If you get "remote origin already exists":**
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/dino-runner.git
```

**If you get authentication errors:**
- Make sure you're using a Personal Access Token, not your password
- Check that the token has "repo" scope enabled

**To check if it worked:**
After pushing, refresh your GitHub repository page - you should see all your files!

