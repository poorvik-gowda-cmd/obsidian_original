import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    // Read file content
    const content = await file.text()
    let schema: any

    // Parse JSON or YAML
    try {
      schema = JSON.parse(content)
    } catch {
      // Simple YAML to JSON conversion for basic cases
      try {
        schema = parseSimpleYAML(content)
      } catch {
        return NextResponse.json({ error: "Invalid file format" }, { status: 400 })
      }
    }

    // Extract endpoints from schema
    const routes = extractRoutes(schema)
    if (routes.length === 0) {
      return NextResponse.json({ error: "No valid endpoints found in schema" }, { status: 400 })
    }

    // Generate mock server details
    const mockServerId = Math.random().toString(36).substring(7)
    const baseUrl = `https://mock-${mockServerId}.vercel.app`

    // Generate documentation
    const documentation = generateDocumentation(routes, baseUrl)

    // Return generated server details
    return NextResponse.json({
      id: mockServerId,
      url: baseUrl,
      schema,
      routes,
      documentation,
      createdAt: new Date().toISOString(),
    })
  } catch (error) {
    console.error("[v0] Mock server generation error:", error)
    return NextResponse.json({ error: "Failed to generate mock server" }, { status: 500 })
  }
}

// Helper function to parse simple YAML
function parseSimpleYAML(content: string): any {
  const lines = content.split("\n")
  const result: any = {}
  let currentKey = ""
  let currentValue = ""

  for (const line of lines) {
    if (line.includes(":")) {
      if (currentKey) result[currentKey] = currentValue.trim()
      const [key, value] = line.split(":").map((s) => s.trim())
      currentKey = key
      currentValue = value
    }
  }

  if (currentKey) result[currentKey] = currentValue.trim()
  return result
}

// Extract routes from schema
function extractRoutes(schema: any): string[] {
  const routes = new Set<string>()

  // OpenAPI format
  if (schema.paths) {
    Object.entries(schema.paths).forEach(([path, methods]) => {
      if (typeof methods === "object") {
        Object.keys(methods).forEach((method) => {
          if (["get", "post", "put", "delete", "patch"].includes(method.toLowerCase())) {
            routes.add(`${method.toUpperCase()} ${path}`)
          }
        })
      }
    })
  }

  // API Blueprint format
  if (schema.resourceGroups) {
    schema.resourceGroups.forEach((group: any) => {
      if (group.resources) {
        group.resources.forEach((resource: any) => {
          if (resource.actions) {
            resource.actions.forEach((action: any) => {
              routes.add(`${action.method} ${resource.uriTemplate}`)
            })
          }
        })
      }
    })
  }

  // Simple endpoints array format
  if (Array.isArray(schema.endpoints)) {
    schema.endpoints.forEach((ep: any) => {
      routes.add(`${ep.method} ${ep.path}`)
    })
  }

  return Array.from(routes)
}

// Generate documentation
function generateDocumentation(routes: string[], baseUrl: string): string {
  let doc = `# Mock Server Documentation\n\n`
  doc += `**Base URL:** ${baseUrl}\n\n`
  doc += `## Available Endpoints\n\n`

  routes.forEach((route) => {
    const [method, path] = route.split(" ")
    doc += `### ${method} ${path}\n`
    doc += `**Request:**\n\`\`\`bash\ncurl -X ${method} "${baseUrl}${path}"\n\`\`\`\n\n`
    doc += `**Response:** Returns mock data for this endpoint\n\n`
  })

  doc += `## Rate Limiting\n`
  doc += `- 1000 requests per minute\n`
  doc += `- Rate limit headers included in responses\n\n`

  doc += `## Error Responses\n`
  doc += `- 400: Bad Request\n`
  doc += `- 401: Unauthorized\n`
  doc += `- 404: Not Found\n`
  doc += `- 500: Server Error\n`

  return doc
}
