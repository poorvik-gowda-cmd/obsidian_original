# Production Deployment Guide

## Prerequisites
- GitHub account with your code pushed
- Vercel account (free at https://vercel.com)
- Supabase account (optional, free tier available)

## Step 1: Prepare Your Repository

Ensure your code is pushed to GitHub:
\`\`\`bash
git add .
git commit -m "Ready for deployment"
git push origin main
\`\`\`

## Step 2: Set Up Supabase (Optional but Recommended)

### Create Supabase Project
1. Go to https://supabase.com/dashboard
2. Click "New Project"
3. Fill in project details
4. Wait for project to initialize (2-3 minutes)

### Get API Keys
1. Go to Project Settings → API
2. Copy your project URL and anon key
3. Note your service role key for backend operations

### Run Database Setup
1. In your project directory, run:
\`\`\`bash
npm run db:setup
\`\`\`

This creates tables for storing blueprints and mock server configs.

## Step 3: Deploy to Vercel

### Create Vercel Project
1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Select your GitHub repository
4. Click "Import"

### Configure Environment Variables
In the Vercel dashboard, go to Settings → Environment Variables and add:

\`\`\`
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
\`\`\`

If not using Supabase, you can leave these empty.

### Deploy
1. Click "Deploy"
2. Wait for deployment to complete (2-5 minutes)
3. Your app is now live!

## Step 4: Verify Deployment

1. Open your Vercel project URL
2. Test file upload with a sample OpenAPI JSON
3. Verify endpoints are extracted correctly
4. Test mock server generation

## Monitoring & Maintenance

### View Logs
- Go to Vercel dashboard
- Click your project
- Go to "Logs" tab
- Check recent deployment logs

### Update Your App
1. Make changes locally
2. Commit and push to GitHub
3. Vercel automatically redeploys

### Performance Tips
- Use Vercel's Analytics to monitor traffic
- Enable Vercel's caching for better performance
- Consider upgrading Supabase for higher limits

## Scaling

### If you need more capacity:

**Vercel (Frontend)**
- Pro plan for higher bandwidth limits
- Custom domains available

**Supabase (Database)**
- Upgrade to Pro for higher storage limits
- Add read replicas for better performance

## Troubleshooting Deployment

### Build fails
Check the build logs in Vercel dashboard. Common issues:
- Missing environment variables
- TypeScript errors
- Dependency issues

### Runtime errors
Check the "Functions" or "Logs" tab in Vercel dashboard for API errors.

### Database connection issues
- Verify Supabase credentials
- Check Supabase project is active
- Ensure IP whitelist allows Vercel (usually automatic)

## Rollback

To revert to a previous version:
1. Go to Vercel project → Deployments
2. Find previous deployment
3. Click "..." menu
4. Select "Rollback to this deployment"

## Custom Domain

1. Go to Vercel project settings
2. Click "Domains"
3. Add your custom domain
4. Update DNS records as instructed

## SSL Certificate

Automatically included with Vercel - no additional setup needed!

## Questions?

Refer to:
- Vercel docs: https://vercel.com/docs
- Supabase docs: https://supabase.com/docs
- Next.js docs: https://nextjs.org/docs
