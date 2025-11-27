export interface ApiModel {
  name: string
  displayName: string
  description?: string
  fields: ModelField[]
}

export interface ModelField {
  name: string
  type: "string" | "number" | "boolean" | "date" | "email" | "url" | "json"
  required: boolean
  description?: string
}

export interface GeneratedEndpoint {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"
  path: string
  description: string
  params?: Record<string, string>
  requestBody?: Record<string, unknown>
  responseBody?: Record<string, unknown>
}

export interface ApiSchema {
  models: ApiModel[]
  baseUrl: string
  version: string
}
