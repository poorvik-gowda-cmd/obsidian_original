"use client"

import { useState } from "react"
import FileUpload from "@/components/file-upload"
import BlueprintViewer from "@/components/blueprint-viewer"
import Header from "@/components/header"
import { ArrowLeft } from "lucide-react"

interface BlueprintReaderProps {
  onBack: () => void
}

export default function BlueprintReader({ onBack }: BlueprintReaderProps) {
  const [blueprint, setBlueprint] = useState<any | null>(null)

  const handleBlueprintParsed = (data: any) => {
    setBlueprint(data)
  }

  const handleNewBlueprint = () => {
    setBlueprint(null)
  }

  return (
    <div className="min-h-screen bg-background text-foreground dark">
      <Header>
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-slate-700 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
      </Header>

      <main className="h-[calc(100vh-64px)] bg-background">
        {!blueprint ? (
          <div className="w-full h-full flex items-center justify-center p-8">
            <FileUpload onBlueprintParsed={handleBlueprintParsed} />
          </div>
        ) : (
          <BlueprintViewer blueprint={blueprint} onNewBlueprint={handleNewBlueprint} />
        )}
      </main>
    </div>
  )
}
