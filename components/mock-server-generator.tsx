"use client"

import type React from "react"

import { useState } from "react"
import { Upload, Zap, Copy, Check, AlertCircle, Loader } from "lucide-react"
import { ArrowLeft } from "lucide-react"

interface MockServerGeneratorProps {
  onBack: () => void
}

interface GeneratedServer {
  id: string
  url: string
  schema: any
  routes: string[]
  documentation: string
  createdAt: string
}

export default function MockServerGenerator({ onBack }: MockServerGeneratorProps) {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [generatedServer, setGeneratedServer] = useState<GeneratedServer | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0])
      setError(null)
    }
  }

  const handleGenerate = async () => {
    if (!file) {
      setError("Please select a file first")
      return
    }

    setLoading(true)
    setError(null)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const response = await fetch("/api/mock-server/generate", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error("Failed to generate mock server")
      }

      const data = await response.json()
      setGeneratedServer(data)
      setFile(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  const handleCopyUrl = () => {
    if (generatedServer?.url) {
      navigator.clipboard.writeText(generatedServer.url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleNewServer = () => {
    setGeneratedServer(null)
    setFile(null)
    setError(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="bg-slate-800/50 backdrop-blur-xl border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Zap className="w-6 h-6 text-purple-500" />
            <h1 className="text-xl font-bold text-white">Mock Server Generator</h1>
          </div>
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-slate-700 rounded-lg transition-colors text-slate-300"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {!generatedServer ? (
          <div className="space-y-8">
            {/* Upload Section */}
            <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-xl p-12">
              <div className="text-center">
                <div className="flex justify-center mb-6">
                  <div className="p-4 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl">
                    <Upload className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Upload Your API Schema</h2>
                <p className="text-slate-400 mb-8">
                  Supports OpenAPI (JSON), API Blueprint (YAML), or custom JSON format
                </p>

                <div className="mb-6">
                  <input
                    type="file"
                    onChange={handleFileChange}
                    accept=".json,.yaml,.yml"
                    className="hidden"
                    id="file-input"
                  />
                  <label
                    htmlFor="file-input"
                    className="inline-block px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg cursor-pointer transition-all hover:shadow-lg hover:shadow-purple-500/50"
                  >
                    Add File
                  </label>
                </div>

                {file && (
                  <div className="inline-block px-4 py-2 bg-slate-700 rounded-lg text-sm text-slate-300">
                    Selected: {file.name}
                  </div>
                )}

                {error && (
                  <div className="mt-6 p-4 bg-red-500/10 border border-red-500/50 rounded-lg flex items-gap-3">
                    <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <p className="text-red-400 text-sm">{error}</p>
                  </div>
                )}

                <button
                  onClick={handleGenerate}
                  disabled={!file || loading}
                  className="mt-8 px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:from-slate-600 disabled:to-slate-600 text-white font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-blue-500/50 disabled:shadow-none flex items-center justify-center gap-2 mx-auto"
                >
                  {loading ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Zap className="w-5 h-5" />
                      Generate Mock Server
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Smart Generation",
                  description: "AI-powered mock server creation from your API schema",
                },
                {
                  title: "Instant Deployment",
                  description: "One-click deployment to serverless functions",
                },
                {
                  title: "Realistic Data",
                  description: "Generate realistic mock responses and test data",
                },
              ].map((feature, i) => (
                <div key={i} className="bg-slate-800/30 border border-slate-700/50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-slate-400 text-sm">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Success Message */}
            <div className="bg-green-500/10 border border-green-500/50 rounded-xl p-6 flex items-gap-4">
              <div className="p-3 bg-green-500 rounded-full">
                <Check className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-green-400 mb-1">Mock Server Deployed Successfully!</h3>
                <p className="text-green-300">Your mock server is live and ready to use</p>
              </div>
            </div>

            {/* Server Details */}
            <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-xl p-8 space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Deployed URL</label>
                <div className="flex items-center gap-2 bg-slate-900 border border-slate-600 rounded-lg p-4">
                  <code className="text-cyan-400 font-mono flex-1 break-all">{generatedServer.url}</code>
                  <button onClick={handleCopyUrl} className="p-2 hover:bg-slate-700 rounded-lg transition-colors">
                    {copied ? (
                      <Check className="w-5 h-5 text-green-500" />
                    ) : (
                      <Copy className="w-5 h-5 text-slate-400" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  Generated Routes ({generatedServer.routes.length})
                </label>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {generatedServer.routes.map((route, i) => (
                    <div
                      key={i}
                      className="px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg font-mono text-sm text-cyan-400"
                    >
                      {route}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Documentation</label>
                <div className="bg-slate-900 border border-slate-700 rounded-lg p-4 max-h-48 overflow-y-auto">
                  <p className="text-slate-300 text-sm whitespace-pre-wrap">{generatedServer.documentation}</p>
                </div>
              </div>
            </div>

            <button
              onClick={handleNewServer}
              className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-purple-500/50"
            >
              Generate Another Server
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
