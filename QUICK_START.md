# API Toolkit - Quick Start Guide

## 3-Feature Platform Overview

### 1. API Blueprint Reader
Parse and analyze API blueprints to extract endpoints, generate error test cases, and get intelligent insights.

### 2. Mock Server Generator
Generate production-ready mock servers from API schemas with realistic test data and one-click deployment.

### 3. API Backend Generator
Automatically generate full-stack CRUD APIs with Supabase integration, database migrations, and deployment-ready code.

## Getting Started

### Prerequisites
- Node.js 18+ installed
- Git
- Vercel account (for deployment)
- Supabase account (optional, for data persistence)

### Local Setup

1. Clone the repository:
\`\`\`bash
git clone <your-repo-url>
cd api-blueprint-reader
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Run development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open http://localhost:3000 in your browser

## Using API Backend Generator

### Step 1: Create Models
1. Click "API Backend Generator" from the landing page
2. Click "+ Add" to create a new model
3. Enter model name (e.g., "User", "Product")
4. Add description
5. Click "Create Model"

### Step 2: View Generated Code
1. Select a model from the list
2. View auto-generated fields and schema
3. Copy the generated API route code
4. Copy the database migration SQL

### Step 3: Deploy

#### Option A: Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Go to https://vercel.com
3. Click "New Project" and import your repository
4. Vercel auto-detects Next.js configuration
5. Click "Deploy"
6. Your API is live at: `https://your-domain.vercel.app/api/[model-name]`

#### Option B: Run Locally
1. All APIs work locally at: `http://localhost:3000/api/[model-name]`
2. Perfect for development and testing

### Step 4: Setup Database (Optional)

1. Create a Supabase project at https://supabase.com
2. In your Supabase dashboard, go to SQL Editor
3. Paste the generated SQL migration from the API Generator
4. Click "Run"
5. Add Supabase credentials to environment variables

## API Endpoints

Once deployed, your generated APIs support:

\`\`\`
GET    /api/[model-name]           # List all records
GET    /api/[model-name]/[id]      # Get single record
POST   /api/[model-name]           # Create record
PATCH  /api/[model-name]/[id]      # Update record
DELETE /api/[model-name]/[id]      # Delete record
\`\`\`

### Example Requests

\`\`\`bash
# List users
curl https://your-domain.vercel.app/api/users

# Get specific user
curl https://your-domain.vercel.app/api/users/123

# Create user
curl -X POST https://your-domain.vercel.app/api/users \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","status":"active"}'

# Update user
curl -X PATCH https://your-domain.vercel.app/api/users/123 \
  -H "Content-Type: application/json" \
  -d '{"status":"inactive"}'

# Delete user
curl -X DELETE https://your-domain.vercel.app/api/users/123
\`\`\`

## Environment Variables

These are already configured in your `.env.local`:

\`\`\`
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
\`\`\`

## File Structure

\`\`\`
app/
├── page.tsx                    # Main landing page
├── api/
│   └── [model-name]/
│       ├── route.ts           # Generated CRUD routes
│       └── [id]/
│           └── route.ts       # Generated detail routes
└── layout.tsx

components/
├── feature-landing.tsx         # Feature selection
├── blueprint-reader.tsx        # Feature 1
├── mock-server-generator.tsx   # Feature 2
└── api-generator.tsx           # Feature 3

lib/
├── api-generator/
│   ├── types.ts
│   ├── crud-generator.ts
│   └── route-generator.ts
└── supabase/
    ├── server.ts
    └── client.ts
\`\`\`

## Troubleshooting

### APIs returning 500 errors
- Check Supabase credentials in environment variables
- Verify database table exists
- Check Supabase RLS policies

### Models not saving
- Ensure Supabase is configured (optional)
- Models are stored in state during session
- Export and save locally using "Export All" button

### Deployment issues
- Push all changes to GitHub
- Ensure environment variables are set in Vercel dashboard
- Check Vercel deployment logs

## Support

For issues or questions:
1. Check API_BACKEND_SETUP.md for detailed setup
2. Review Supabase documentation: https://supabase.com/docs
3. Check Next.js documentation: https://nextjs.org/docs
