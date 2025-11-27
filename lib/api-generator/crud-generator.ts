import type { ApiModel, GeneratedEndpoint } from "./types"

export function generateCrudEndpoints(model: ApiModel): GeneratedEndpoint[] {
  const plural = model.name.toLowerCase() + "s"
  const singular = model.name.toLowerCase()

  const endpoints: GeneratedEndpoint[] = [
    {
      method: "GET",
      path: `/${plural}`,
      description: `List all ${plural}`,
      responseBody: {
        data: [generateMockRecord(model)],
        count: 10,
        total: 100,
      },
    },
    {
      method: "GET",
      path: `/${plural}/[id]`,
      description: `Get a single ${singular} by ID`,
      params: { id: "string" },
      responseBody: generateMockRecord(model),
    },
    {
      method: "POST",
      path: `/${plural}`,
      description: `Create a new ${singular}`,
      requestBody: generateRequestPayload(model),
      responseBody: generateMockRecord(model),
    },
    {
      method: "PATCH",
      path: `/${plural}/[id]`,
      description: `Update a ${singular}`,
      params: { id: "string" },
      requestBody: generateRequestPayload(model, false),
      responseBody: generateMockRecord(model),
    },
    {
      method: "DELETE",
      path: `/${plural}/[id]`,
      description: `Delete a ${singular}`,
      params: { id: "string" },
      responseBody: { success: true, message: `${singular} deleted` },
    },
  ]

  return endpoints
}

function generateMockRecord(model: ApiModel): Record<string, unknown> {
  const record: Record<string, unknown> = {
    id: "123e4567-e89b-12d3-a456-426614174000",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }

  model.fields.forEach((field) => {
    record[field.name] = generateMockValue(field.type, field.name)
  })

  return record
}

function generateMockValue(type: string, fieldName: string): unknown {
  const mocks: Record<string, unknown> = {
    userId: "user_123",
    email: "john@example.com",
    name: "John Doe",
    title: "Sample Title",
    description: "This is a sample description",
    status: "active",
    count: 42,
    price: 99.99,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  if (mocks[fieldName]) return mocks[fieldName]

  switch (type) {
    case "string":
      return "sample_value"
    case "number":
      return 42
    case "boolean":
      return true
    case "date":
      return new Date().toISOString()
    case "email":
      return "user@example.com"
    case "url":
      return "https://example.com"
    case "json":
      return { key: "value" }
    default:
      return null
  }
}

function generateRequestPayload(model: ApiModel, includeAll = true): Record<string, unknown> {
  const payload: Record<string, unknown> = {}

  model.fields.forEach((field) => {
    if (includeAll || !field.required) {
      payload[field.name] = generateMockValue(field.type, field.name)
    }
  })

  return payload
}
