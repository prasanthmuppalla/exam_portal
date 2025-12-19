"use client"

import { useRef, useState } from "react"
import { motion } from "framer-motion"
import type { MindMapNode } from "@/data/mock-data"

interface MindMapViewProps {
  data: MindMapNode
}

export function MindMapView({ data }: MindMapViewProps) {
  const canvasRef = useRef<HTMLDivElement>(null)
  const [selectedNode, setSelectedNode] = useState<string | null>(null)

  const renderNode = (node: MindMapNode, level = 0, parentX = 0, parentY = 0) => {
    const colors = ["bg-primary", "bg-accent", "bg-chart-2", "bg-chart-3"]
    const sizes = ["text-lg", "text-base", "text-sm", "text-xs"]

    return (
      <motion.div
        key={node.id}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: level * 0.1 }}
        className="flex flex-col items-center gap-4"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setSelectedNode(node.id === selectedNode ? null : node.id)}
          className={`rounded-xl ${colors[level % colors.length]} ${
            level === 0 ? "px-8 py-4" : level === 1 ? "px-6 py-3" : "px-4 py-2"
          } ${sizes[level]} font-semibold text-white shadow-lg transition-all ${
            selectedNode === node.id ? "ring-4 ring-white/50" : ""
          }`}
        >
          {node.label}
        </motion.button>

        {node.children && node.children.length > 0 && (
          <div className={`flex ${level === 0 ? "flex-col gap-8" : "flex-row gap-6"}`}>
            {node.children.map((child) => renderNode(child, level + 1, 0, 0))}
          </div>
        )}
      </motion.div>
    )
  }

  return (
    <div ref={canvasRef} className="relative w-full overflow-auto rounded-xl border border-border bg-card p-8">
      <div className="flex min-w-max items-start justify-center">{renderNode(data)}</div>
    </div>
  )
}
