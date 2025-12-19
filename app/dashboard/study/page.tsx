"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { MindMapView } from "@/components/mind-map-view"
import { mockStudyMaterials, mockMindMap, type StudyMaterial } from "@/data/mock-data"
import { FileText, Video, File, Presentation, Upload, Search, Download, Eye, BookOpen } from "lucide-react"
import { motion } from "framer-motion"

export default function StudySupportPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedFile, setSelectedFile] = useState<StudyMaterial | null>(null)

  const filteredMaterials = mockStudyMaterials.filter(
    (material) =>
      material.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      material.subject.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getIcon = (type: StudyMaterial["type"]) => {
    switch (type) {
      case "pdf":
        return FileText
      case "video":
        return Video
      case "article":
        return File
      case "slides":
        return Presentation
      default:
        return File
    }
  }

  const getTypeColor = (type: StudyMaterial["type"]) => {
    switch (type) {
      case "pdf":
        return "bg-red-500/10 text-red-500"
      case "video":
        return "bg-blue-500/10 text-blue-500"
      case "article":
        return "bg-green-500/10 text-green-500"
      case "slides":
        return "bg-purple-500/10 text-purple-500"
      default:
        return "bg-gray-500/10 text-gray-500"
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Study Support</h1>
            <p className="mt-1 text-muted-foreground">Access study materials and visualize your syllabus</p>
          </div>
          <Button className="gap-2">
            <Upload className="h-4 w-4" />
            Upload Material
          </Button>
        </div>

        <Tabs defaultValue="materials" className="space-y-6">
          <TabsList>
            <TabsTrigger value="materials">Study Materials</TabsTrigger>
            <TabsTrigger value="mindmap">Mind Map</TabsTrigger>
          </TabsList>

          <TabsContent value="materials" className="space-y-6">
            {/* Search Bar */}
            <Card>
              <CardContent className="pt-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search materials by title or subject..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Materials Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredMaterials.map((material, index) => {
                const Icon = getIcon(material.type)

                return (
                  <motion.div
                    key={material.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className="group transition-shadow hover:shadow-lg">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div
                            className={`flex h-12 w-12 items-center justify-center rounded-lg ${getTypeColor(material.type)}`}
                          >
                            <Icon className="h-6 w-6" />
                          </div>
                          <Badge variant="outline">{material.type.toUpperCase()}</Badge>
                        </div>
                        <CardTitle className="mt-4 line-clamp-2">{material.title}</CardTitle>
                        <CardDescription>{material.subject}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <span>{new Date(material.uploadDate).toLocaleDateString()}</span>
                            {material.size && <span>{material.size}</span>}
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="flex-1 gap-2 bg-transparent">
                              <Eye className="h-4 w-4" />
                              View
                            </Button>
                            <Button variant="outline" size="sm" className="flex-1 gap-2 bg-transparent">
                              <Download className="h-4 w-4" />
                              Download
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </div>

            {filteredMaterials.length === 0 && (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <BookOpen className="mb-4 h-12 w-12 text-muted-foreground" />
                  <h3 className="text-lg font-semibold">No materials found</h3>
                  <p className="mt-1 text-sm text-muted-foreground">Try adjusting your search query</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="mindmap" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Syllabus Mind Map</CardTitle>
                <CardDescription>Visual representation of your course structure</CardDescription>
              </CardHeader>
              <CardContent>
                <MindMapView data={mockMindMap} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Mind Map Features</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex gap-3 rounded-lg border border-border p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <BookOpen className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Interactive Navigation</h4>
                      <p className="text-sm text-muted-foreground">Click on nodes to explore topics</p>
                    </div>
                  </div>
                  <div className="flex gap-3 rounded-lg border border-border p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Auto-Generated</h4>
                      <p className="text-sm text-muted-foreground">From syllabus PDF uploads</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
