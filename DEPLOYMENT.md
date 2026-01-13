# Deploying BeeZee Cares Website to Vercel

This guide will walk you through deploying your React + Vite application to Vercel.

## Prerequisites

1. A GitHub, GitLab, or Bitbucket account (to host your code repository)
2. A Vercel account (free tier is sufficient)
3. Your code pushed to a Git repository

## Method 1: Deploy via Vercel Dashboard (Recommended)

### Step 1: Push Your Code to Git

If you haven't already, initialize a Git repository and push your code:

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit your changes
git commit -m "Initial commit"

# Create a repository on GitHub/GitLab/Bitbucket, then:
git remote add origin <your-repository-url>
git push -u origin main
```

### Step 2: Import Project to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in (or create an account)
2. Click **"Add New..."** → **"Project"**
3. Import your Git repository:
   - If your repository is on GitHub/GitLab/Bitbucket, Vercel will show it in the list
   - Click **"Import"** next to your repository

### Step 3: Configure Project Settings

Vercel will auto-detect your Vite + React setup. Verify these settings:

- **Framework Preset:** Vite (should be auto-detected)
- **Root Directory:** `./` (leave as default)
- **Build Command:** `npm run build` (should be auto-detected)
- **Output Directory:** `dist` (should be auto-detected)
- **Install Command:** `npm install` (should be auto-detected)

### Step 4: Deploy

1. Click **"Deploy"**
2. Wait for the build to complete (usually 1-2 minutes)
3. Once deployed, you'll get a live URL (e.g., `beezee-cares-website.vercel.app`)

## Method 2: Deploy via Vercel CLI

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

This will open your browser to authenticate.

### Step 3: Deploy

From your project root directory:

```bash
vercel
```

Follow the prompts:
- **Set up and deploy?** → Yes
- **Which scope?** → Select your account
- **Link to existing project?** → No (for first deployment)
- **Project name?** → Press Enter to use default or enter a custom name
- **Directory?** → Press Enter (uses current directory)
- **Override settings?** → No (unless you need custom settings)

### Step 4: Production Deploy

For production deployment:

```bash
vercel --prod
```

## Configuration

The `vercel.json` file in your project root configures:
- Build settings for Vite
- Routing for React Router (all routes redirect to index.html for SPA)

## Environment Variables

If you need environment variables:

1. **Via Dashboard:**
   - Go to your project settings
   - Navigate to **"Environment Variables"**
   - Add your variables

2. **Via CLI:**
   ```bash
   vercel env add VARIABLE_NAME
   ```

## Custom Domain

To add a custom domain:

1. Go to your project settings on Vercel
2. Navigate to **"Domains"**
3. Add your domain and follow DNS configuration instructions

## Automatic Deployments

Vercel automatically deploys:
- **Production:** Every push to your main/master branch
- **Preview:** Every push to other branches and pull requests

## Troubleshooting

### Build Fails

- Check that all dependencies are in `package.json`
- Ensure Node.js version is compatible (Vercel uses Node 18.x by default)
- Check build logs in Vercel dashboard for specific errors

### Routes Not Working

- The `vercel.json` file includes SPA routing configuration
- All routes should redirect to `index.html` for React Router to work

### Assets Not Loading

- Ensure all assets are in the `public` folder
- Check that paths in your code use relative paths (not absolute)

## Useful Commands

```bash
# Deploy to preview
vercel

# Deploy to production
vercel --prod

# View deployment logs
vercel logs

# List all deployments
vercel ls

# Remove deployment
vercel remove
```

## Support

- Vercel Documentation: https://vercel.com/docs
- Vercel Community: https://github.com/vercel/vercel/discussions
