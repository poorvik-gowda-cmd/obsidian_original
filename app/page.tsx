"use client"

import { useState } from "react"
import FeatureLanding from "@/components/feature-landing"
import BlueprintReader from "@/components/blueprint-reader"
import MockServerGenerator from "@/components/mock-server-generator"
import ApiGenerator from "@/components/api-generator"

type Feature = "landing" | "blueprint" | "mock" | "api-gen"

export default function Home() {
  const [currentFeature, setCurrentFeature] = useState<Feature>("landing")

  const handleFeatureSelect = (feature: "blueprint" | "mock" | "api-gen") => {
    setCurrentFeature(feature)
  }

  const handleBackToLanding = () => {
    setCurrentFeature("landing")
  }

  return (
    <div className="min-h-screen bg-background text-foreground dark">
      {currentFeature === "landing" && <FeatureLanding onSelectFeature={handleFeatureSelect} />}
      {currentFeature === "blueprint" && <BlueprintReader onBack={handleBackToLanding} />}
      {currentFeature === "mock" && <MockServerGenerator onBack={handleBackToLanding} />}
      {currentFeature === "api-gen" && <ApiGenerator onBack={handleBackToLanding} />}
    </div>
  )
}
