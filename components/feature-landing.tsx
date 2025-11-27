"use client"

import { useState, useRef, useEffect } from "react"
import { Code2, Zap, Cpu, ArrowRight } from "lucide-react"

interface FeatureLandingProps {
  onSelectFeature: (feature: "blueprint" | "mock" | "api-gen") => void
}

export default function FeatureLanding({ onSelectFeature }: FeatureLandingProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      setMousePosition({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden"
    >
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute w-96 h-96 bg-blue-600 rounded-full blur-3xl opacity-20"
          style={{
            left: `${mousePosition.x * 100}%`,
            top: `${mousePosition.y * 100}%`,
            transform: "translate(-50%, -50%)",
            transition: "all 0.1s ease-out",
          }}
        />
        <div
          className="absolute w-96 h-96 bg-cyan-500 rounded-full blur-3xl opacity-15"
          style={{
            right: `${mousePosition.x * 100}%`,
            bottom: `${mousePosition.y * 100}%`,
            transform: "translate(50%, 50%)",
            transition: "all 0.1s ease-out",
          }}
        />
      </div>

      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(0deg, transparent 24%, rgba(139, 92, 246, .05) 25%, rgba(139, 92, 246, .05) 26%, transparent 27%, transparent 74%, rgba(139, 92, 246, .05) 75%, rgba(139, 92, 246, .05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(139, 92, 246, .05) 25%, rgba(139, 92, 246, .05) 26%, transparent 27%, transparent 74%, rgba(139, 92, 246, .05) 75%, rgba(139, 92, 246, .05) 76%, transparent 77%, transparent)",
          backgroundSize: "50px 50px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-12">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="mb-6 inline-block">
            <div className="animate-pulse bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-5xl font-bold text-transparent">
              API Toolkit
            </div>
          </div>
          <p className="mx-auto max-w-2xl text-xl text-slate-400">Transform Your API Development Workflow</p>
        </div>

        {/* Feature Cards Container */}
        <div className="mb-16 grid w-full max-w-6xl gap-8 grid-cols-1 md:grid-cols-3">
          <div onClick={() => onSelectFeature("blueprint")} className="group relative cursor-pointer">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-600 blur-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="relative h-full rounded-2xl border border-slate-700/50 bg-slate-800/50 p-8 transition-all duration-300 backdrop-blur-xl group-hover:border-blue-500/50 group-hover:bg-slate-800/80 group-hover:shadow-2xl group-hover:shadow-blue-500/20">
              <div
                className="transition-transform duration-300"
                style={{
                  transform: `perspective(1000px) rotateX(${(mousePosition.y - 0.5) * 10}deg) rotateY(${(mousePosition.x - 0.5) * 10}deg)`,
                }}
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 transition-transform duration-300 group-hover:scale-110">
                  <Code2 className="h-8 w-8 text-white" />
                </div>
                <h2 className="mb-3 text-2xl font-bold text-white">API Blueprint Reader</h2>
                <p className="mb-6 text-sm leading-relaxed text-slate-400">
                  Parse, analyze, and visualize your API blueprints. Extract endpoints, view documentation, and generate
                  comprehensive error test cases.
                </p>
                <div className="flex items-center transition-colors group-hover:text-cyan-400 text-blue-400">
                  <span className="text-sm font-semibold">Get Started</span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          </div>

          <div onClick={() => onSelectFeature("mock")} className="group relative cursor-pointer">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 blur-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="relative h-full rounded-2xl border border-slate-700/50 bg-slate-800/50 p-8 transition-all duration-300 backdrop-blur-xl group-hover:border-purple-500/50 group-hover:bg-slate-800/80 group-hover:shadow-2xl group-hover:shadow-purple-500/20">
              <div
                className="transition-transform duration-300"
                style={{
                  transform: `perspective(1000px) rotateX(${(mousePosition.y - 0.5) * 10}deg) rotateY(${(mousePosition.x - 0.5) * 10}deg)`,
                }}
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 transition-transform duration-300 group-hover:scale-110">
                  <Zap className="h-8 w-8 text-white" />
                </div>
                <h2 className="mb-3 text-2xl font-bold text-white">Mock Server Generator</h2>
                <p className="mb-6 text-sm leading-relaxed text-slate-400">
                  Instantly generate production-ready mock servers from your API schema. Deploy with one click and get
                  realistic test data automatically.
                </p>
                <div className="flex items-center transition-colors group-hover:text-pink-400 text-purple-400">
                  <span className="text-sm font-semibold">Explore Feature</span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          </div>

          <div onClick={() => onSelectFeature("api-gen")} className="group relative cursor-pointer">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-green-600 to-emerald-600 blur-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="relative h-full rounded-2xl border border-slate-700/50 bg-slate-800/50 p-8 transition-all duration-300 backdrop-blur-xl group-hover:border-green-500/50 group-hover:bg-slate-800/80 group-hover:shadow-2xl group-hover:shadow-green-500/20">
              <div
                className="transition-transform duration-300"
                style={{
                  transform: `perspective(1000px) rotateX(${(mousePosition.y - 0.5) * 10}deg) rotateY(${(mousePosition.x - 0.5) * 10}deg)`,
                }}
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 transition-transform duration-300 group-hover:scale-110">
                  <Cpu className="h-8 w-8 text-white" />
                </div>
                <h2 className="mb-3 text-2xl font-bold text-white">API Backend Generator</h2>
                <p className="mb-6 text-sm leading-relaxed text-slate-400">
                  Auto-generate full-stack CRUD APIs with Supabase. Create smart endpoints, database schemas, and
                  deployment-ready code in seconds.
                </p>
                <div className="flex items-center transition-colors group-hover:text-emerald-400 text-green-400">
                  <span className="text-sm font-semibold">Build API</span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom decoration */}
        <div className="flex gap-2">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="h-2 w-2 animate-pulse rounded-full bg-blue-500"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
