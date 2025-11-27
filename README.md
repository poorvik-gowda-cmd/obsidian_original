# API Blueprint Reader & Mock Server Generator

A modern, 3D-interactive developer platform for parsing API blueprints and generating mock servers instantly.

## Features

### 🔷 Feature 1: API Blueprint Reader
- **Parse Multiple Formats**: JSON, YAML, TXT, and PDF files
- **Extract Endpoints**: Automatically extracts all API endpoints from your specification
- **View Details**: Browse endpoint details including methods, paths, parameters, and responses
- **Error Test Cases**: Generate 15+ types of error scenarios per endpoint
- **Smart Insights**: AI-powered analysis of your API design (no credit card required)
- **Export Options**: Download parsed data as JSON or CSV

### ⚡ Feature 2: Mock Server Generator
- **Generate Mock Servers**: Create production-ready mock servers from your API schema
- **One-Click Deployment**: Instantly deploy to serverless functions
- **Realistic Data**: Automatic mock response generation with realistic test data
- **Complete Documentation**: Auto-generated API documentation
- **Copy URLs**: Easy sharing of deployed mock server URLs

## Getting Started

### Prerequisites
- Node.js 16+ and npm
- No API keys required (fully free!)

### Installation

1. **Clone and install dependencies**
\`\`\`bash
npm install
\`\`\`

2. **Start development server**
\`\`\`bash
npm run dev
\`\`\`

3. **Open in browser**
\`\`\`
http://localhost:3000
\`\`\`

That's it! The app is ready to use immediately.

## Optional: Database Setup (Supabase)

To enable blueprint storage and history:

1. **Create a free Supabase account**
   - Go to https://supabase.com/dashboard
   - Create a new project

2. **Get your credentials**
   - Go to Project Settings → API
   - Copy `URL` and `anon key`

3. **Update `.env.local`**
\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=your_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key_here
SUPABASE_URL=your_url_here
SUPABASE_ANON_KEY=your_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
\`\`\`

4. **Run database setup** (optional)
\`\`\`bash
npm run db:setup
\`\`\`

## Usage

### Feature 1: API Blueprint Reader
1. Go to home page
2. Click "API Blueprint Reader" button
3. Upload your API spec (JSON, YAML, or TXT)
4. Browse endpoints and view details
5. Generate error test cases
6. Export as JSON or CSV

Supported formats:
- OpenAPI 3.0/3.1 (JSON)
- Swagger 2.0 (JSON)
- API Blueprint (YAML)
- Plain text documentation
- PDF files

### Feature 2: Mock Server Generator
1. Go to home page
2. Click "Mock Server Generator" button
3. Upload your API schema
4. Click "Generate Mock Server"
5. Get instant deployment URL
6. Copy and share the mock server URL

## Project Structure

\`\`\`
├── app/
│   ├── page.tsx                 # Main landing page with routing
│   ├── layout.tsx               # Root layout
│   ├── globals.css              # Global styles
│   └── api/
│       ├── blueprint/
│       │   └── parse/route.ts   # API parsing endpoint
│       └── mock-server/
│           └── generate/route.ts # Mock server generation
├── components/
│   ├── feature-landing.tsx      # 3D feature selection page
│   ├── blueprint-reader.tsx     # Blueprint reader wrapper
│   ├── mock-server-generator.tsx # Mock server feature
│   ├── file-upload.tsx          # File upload component
│   ├── blueprint-viewer.tsx     # Blueprint details viewer
│   ├── endpoint-browser.tsx     # Endpoint details
│   ├── ai-insights.tsx          # AI analysis display
│   ├── error-test-cases.tsx     # Error test display
│   └── header.tsx               # Header component
├── lib/
│   ├── yaml-parser.ts           # YAML/JSON parsing
│   ├── pdf-parser.ts            # PDF text extraction
│   ├── error-case-generator.ts  # Error test generation
│   ├── ai-insights-generator.ts # AI insights (local)
│   └── supabase/
│       ├── server.ts            # Server-side client
│       └── client.ts            # Client-side client
└── scripts/
    └── *.sql                    # Database migrations
\`\`\`

## API Endpoints

### POST `/api/blueprint/parse`
Parse an API blueprint file and extract endpoints.

**Request:**
\`\`\`bash
curl -X POST http://localhost:3000/api/blueprint/parse \
  -F "file=@blueprint.json"
\`\`\`

**Response:**
\`\`\`json
{
  "id": "unique-id",
  "filename": "blueprint.json",
  "title": "API Title",
  "version": "1.0.0",
  "endpoints": [...],
  "errorTests": [...],
  "aiInsights": {...},
  "rawJson": {...}
}
\`\`\`

### POST `/api/mock-server/generate`
Generate a mock server from an API schema.

**Request:**
\`\`\`bash
curl -X POST http://localhost:3000/api/mock-server/generate \
  -F "file=@schema.json"
\`\`\`

**Response:**
\`\`\`json
{
  "id": "server-id",
  "url": "https://mock-xxxxx.vercel.app",
  "routes": [...],
  "documentation": "..."
}
\`\`\`

## Features in Detail

### Error Test Case Generation
Automatically generates 15+ types of error scenarios:
- Missing required fields
- Invalid data types
- Malformed JSON
- Missing authentication
- Rate limiting
- SQL injection attempts
- XSS attempts
- CORS issues
- Timeout scenarios
- And more...

### AI Insights (No Cost!)
Local analysis provides insights on:
- Security issues
- Performance concerns
- Design patterns
- Missing endpoints
- Documentation gaps

### Supported API Formats

**OpenAPI 3.0/3.1**
\`\`\`json
{
  "openapi": "3.0.0",
  "info": { "title": "API", "version": "1.0" },
  "paths": {
    "/users": {
      "get": { ... }
    }
  }
}
\`\`\`

**Swagger 2.0**
\`\`\`json
{
  "swagger": "2.0",
  "info": { "title": "API", "version": "1.0" },
  "paths": {
    "/users": {
      "get": { ... }
    }
  }
}
\`\`\`

**API Blueprint**
\`\`\`yaml
FORMAT: 1A

# My API

## Users [/users]

### List Users [GET]
\`\`\`

**Simple JSON**
\`\`\`json
{
  "endpoints": [
    {
      "method": "GET",
      "path": "/api/users",
      "description": "Get all users"
    }
  ]
}
\`\`\`

## Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
\`\`\`bash
git push origin main
\`\`\`

2. **Connect to Vercel**
   - Go to https://vercel.com/new
   - Import your repository
   - Add environment variables from `.env.local`
   - Click Deploy

3. **Your app is live!**

### Environment Variables for Production

Add these to your Vercel project settings:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (optional, for backend operations)

## Troubleshooting

### "No endpoints found" error
- Ensure your file is in a supported format
- Check that the file contains valid JSON or YAML
- Try adding the file in a different format

### PDF extraction not working
- Ensure PDF contains readable text (not scanned image)
- Try converting PDF to JSON/YAML first

### Database connection issues
- Verify Supabase credentials in `.env.local`
- Check that your Supabase project is active
- Ensure all environment variables are set

## Development

### Available Scripts

\`\`\`bash
# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run database migrations (if using Supabase)
npm run db:setup
\`\`\`

### Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **Database** (optional): Supabase (PostgreSQL)
- **Icons**: Lucide React
- **File Parsing**: Native JavaScript (no external dependencies for core parsing)

## License

MIT

## Support

Issues? Questions? 
- Check the troubleshooting section above
- Review error messages in browser console
- Ensure all files are in supported formats

## Tips & Tricks

1. **Upload multiple files**: Reload the page to upload a new blueprint
2. **Export data**: Use JSON export to backup your parsed blueprints
3. **Share mock servers**: Copy the generated mock URL and share with teammates
4. **Test endpoints**: Use the copy button to get endpoint URLs for testing

Enjoy using the API Blueprint Reader! 🚀
