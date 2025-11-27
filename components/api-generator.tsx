"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Download, Copy, Database } from "lucide-react"
import { Cpu } from "lucide-react" // Added import for Cpu
import type { ApiModel } from "@/lib/api-generator/types"
import { generateRouteHandlerCode, generateDatabaseMigrationSQL } from "@/lib/api-generator/route-generator"

interface ApiGeneratorProps {
  onBack?: () => void
}

export default function ApiGenerator({ onBack }: ApiGeneratorProps) {
  const [models, setModels] = useState<ApiModel[]>([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    displayName: "",
    description: "",
  })
  const [selectedModel, setSelectedModel] = useState<ApiModel | null>(null)
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  const handleAddModel = () => {
    if (!formData.name) return

    const newModel: ApiModel = {
      ...formData,
      name: formData.name.charAt(0).toUpperCase() + formData.name.slice(1),
      fields: [
        { name: "userId", type: "string", required: true, description: "User ID" },
        { name: "email", type: "email", required: true, description: "Email address" },
        { name: "status", type: "string", required: false, description: "Status" },
      ],
    }

    setModels([...models, newModel])
    setFormData({ name: "", displayName: "", description: "" })
    setShowForm(false)
  }

  const handleDeleteModel = (name: string) => {
    setModels(models.filter((m) => m.name !== name))
    setSelectedModel(null)
  }

  const handleCopyCode = (code: string, type: string) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(type)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const handleDownloadZip = () => {
    if (models.length === 0) return

    const content = models
      .map((model) => {
        const code = generateRouteHandlerCode(model)
        const sql = generateDatabaseMigrationSQL(model)
        return `// Model: ${model.name}\n\n${code}\n\n// SQL Migration:\n${sql}`
      })
      .join("\n\n---\n\n")

    const element = document.createElement("a")
    element.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(content))
    element.setAttribute("download", "api-backend.txt")
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-6xl">
        {/* Header with back button */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            {onBack && (
              <button
                onClick={onBack}
                className="mb-4 flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Features
              </button>
            )}
            <h1 className="text-4xl font-bold text-foreground">API Backend Generator</h1>
            <p className="mt-2 text-muted-foreground">Create production-ready CRUD APIs automatically</p>
          </div>
          {models.length > 0 && (
            <Button onClick={handleDownloadZip} className="gap-2">
              <Download className="h-4 w-4" />
              Export All
            </Button>
          )}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Models List */}
          <div className="lg:col-span-1">
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Models</h2>
                <Button size="sm" onClick={() => setShowForm(!showForm)}>
                  {showForm ? "Cancel" : "+ Add"}
                </Button>
              </div>

              {showForm && (
                <div className="mt-4 space-y-3 border-t border-border pt-4">
                  <input
                    type="text"
                    placeholder="Model name (e.g., User)"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded border border-input bg-card px-3 py-2 text-sm text-foreground placeholder-muted-foreground"
                  />
                  <textarea
                    placeholder="Description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full rounded border border-input bg-card px-3 py-2 text-sm text-foreground placeholder-muted-foreground"
                    rows={2}
                  />
                  <Button onClick={handleAddModel} className="w-full">
                    Create Model
                  </Button>
                </div>
              )}

              <div className="mt-4 space-y-2">
                {models.map((model) => (
                  <div
                    key={model.name}
                    className={`cursor-pointer rounded border p-3 transition ${
                      selectedModel?.name === model.name
                        ? "border-primary bg-primary/10"
                        : "border-border hover:bg-card"
                    }`}
                    onClick={() => setSelectedModel(model)}
                  >
                    <p className="font-medium text-foreground">{model.name}</p>
                    {model.description && <p className="text-xs text-muted-foreground">{model.description}</p>}
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Details & Code */}
          <div className="lg:col-span-2">
            {selectedModel ? (
              <div className="space-y-4">
                <Card className="p-6">
                  <h3 className="mb-4 text-xl font-semibold">Model: {selectedModel.name}</h3>
                  <div className="mb-4 space-y-3">
                    <h4 className="font-medium">Fields:</h4>
                    {selectedModel.fields.map((field) => (
                      <div key={field.name} className="rounded bg-card p-2 text-sm">
                        <span className="font-mono text-primary">{field.name}</span>
                        <span className="ml-2 text-muted-foreground">: {field.type}</span>
                        {field.required && <span className="ml-2 text-red-500">*required</span>}
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-xl font-semibold">Generated API Code</h3>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleCopyCode(generateRouteHandlerCode(selectedModel), "code")}
                    >
                      <Copy className="h-4 w-4 mr-2" />
                      {copiedCode === "code" ? "Copied!" : "Copy"}
                    </Button>
                  </div>
                  <pre className="overflow-x-auto rounded bg-card p-4 text-xs text-foreground max-h-96 overflow-y-auto">
                    {generateRouteHandlerCode(selectedModel).substring(0, 800)}...
                  </pre>
                  <Button className="mt-4 w-full">View Full Code</Button>
                </Card>

                <Card className="p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Database className="h-5 w-5 text-primary" />
                      <h3 className="text-xl font-semibold">Database Migration</h3>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleCopyCode(generateDatabaseMigrationSQL(selectedModel), "sql")}
                    >
                      <Copy className="h-4 w-4 mr-2" />
                      {copiedCode === "sql" ? "Copied!" : "Copy"}
                    </Button>
                  </div>
                  <pre className="overflow-x-auto rounded bg-card p-4 text-xs text-foreground">
                    {generateDatabaseMigrationSQL(selectedModel)}
                  </pre>
                </Card>

                <Button variant="destructive" className="w-full" onClick={() => handleDeleteModel(selectedModel.name)}>
                  Delete Model
                </Button>
              </div>
            ) : (
              <Card className="flex h-96 items-center justify-center p-6">
                <div className="text-center">
                  <Cpu className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                  <p className="text-lg text-muted-foreground">Select or create a model to get started</p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
