# Hexon Backend Deployment Guide

## Step 1: Push to GitHub

### Manual GitHub Setup (since GitHub CLI is not available):

1. **Go to GitHub.com** and create a new repository:
   - Repository name: `hexon-backend`
   - Make it public
   - Don't initialize with README (we already have files)

2. **Copy the repository URL** (it will look like: `https://github.com/YOUR_USERNAME/hexon-backend.git`)

3. **Run these commands in the backend directory:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/hexon-backend.git
   git branch -M main
   git push -u origin main
   ```

## Step 2: Deploy to Render

### Option A: Connect GitHub Repository (Recommended)

1. **Go to [Render.com](https://render.com)** and sign up/login
2. **Click "New +"** → **"Web Service"**
3. **Connect your GitHub account** and select the `hexon-backend` repository
4. **Configure the service:**
   - **Name:** `hexon-backend`
   - **Region:** Choose closest to your users
   - **Branch:** `main`
   - **Root Directory:** Leave empty (since we're deploying from root)
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`

5. **Set Environment Variables:**
   - Click "Advanced" → "Add Environment Variable"
   - **Key:** `GEMINI_API_KEY`
   - **Value:** Your actual Gemini API key (get from [Google AI Studio](https://makersuite.google.com/app/apikey))
   - **Key:** `NODE_ENV`
   - **Value:** `production`

6. **Deploy:** Click "Create Web Service"

### Option B: Manual Deploy (Alternative)

If you prefer not to use GitHub:

1. **Go to Render.com** → **"New +"** → **"Web Service"**
2. **Choose "Deploy from Git"** → **"Public Git repository"**
3. **Enter repository URL:** `https://github.com/YOUR_USERNAME/hexon-backend.git`
4. Follow the same configuration steps as Option A

## Step 3: Get Your Backend URL

After deployment, Render will provide you with a URL like:
`https://hexon-backend-xxxx.onrender.com`

## Step 4: Update Frontend

You'll need to update your frontend to use this backend URL instead of the local one.

## Important Notes

- **Free Tier Limitation:** Render's free tier may have cold starts (15-30 second delay when inactive)
- **Environment Variables:** Make sure to set the `GEMINI_API_KEY` in Render's dashboard
- **CORS:** The backend is already configured to accept requests from Vercel domains

## Testing Your Deployment

Once deployed, test these endpoints:
- Health check: `https://your-backend-url.onrender.com/health`
- Chat API: `https://your-backend-url.onrender.com/api/chat` (POST request)

## Troubleshooting

- **Build fails:** Check that all dependencies are in package.json
- **App crashes:** Check environment variables are set correctly
- **CORS errors:** Verify your frontend domain is in the CORS configuration