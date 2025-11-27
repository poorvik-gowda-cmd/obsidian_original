# Smart API Backend Generator - Setup Guide

## Overview
This guide walks you through deploying your auto-generated API backend with Supabase and Vercel.

## File Structure
\`\`\`
app/
  ├── api/
  │   └── [model-name]/
  │       ├── route.ts          (GET, POST)
  │       └── [id]/
  │           └── route.ts      (GET, PATCH, DELETE)
lib/
  ├── api-generator/
  │   ├── types.ts              (Core types)
  │   ├── crud-generator.ts      (CRUD endpoint generation)
  │   └── route-generator.ts     (Route handler code generation)
  └── supabase/
      ├── server.ts             (Server-side client)
      └── client.ts             (Client-side client)
\`\`\`

## Setup Steps

### 1. Database Setup
1. Go to your Supabase dashboard
2. Run the generated SQL migration from the API Generator UI
3. Enable RLS policies for security

### 2. Environment Variables (Already Set)
Your Supabase credentials are already configured:
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY

### 3. Deploy to Vercel
1. Push your code to GitHub
2. Connect repository to Vercel
3. Vercel auto-detects Next.js and sets up deployment
4. Environment variables are already available
5. Click "Deploy"

### 4. API Endpoints
After deployment, your API will be available at:
\`\`\`
https://your-domain.vercel.app/api/[model-name]
\`\`\`

### 5. Testing Endpoints
\`\`\`bash
# List all records
curl https://your-domain.vercel.app/api/users

# Get single record
curl https://your-domain.vercel.app/api/users/123

# Create record
curl -X POST https://your-domain.vercel.app/api/users \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com"}'

# Update record
curl -X PATCH https://your-domain.vercel.app/api/users/123 \
  -H "Content-Type: application/json" \
  -d '{"status":"active"}'

# Delete record
curl -X DELETE https://your-domain.vercel.app/api/users/123
\`\`\`

## Monitoring & Debugging
- Vercel Dashboard: Monitor function invocations and errors
- Supabase Dashboard: Check database activity and logs
- Local Testing: Run `npm run dev` and test at `http://localhost:3000`

## Next Steps
1. Add authentication middleware
2. Implement validation schemas
3. Add caching strategies
4. Set up webhook notifications
