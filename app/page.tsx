"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Upload, BarChart3, Brain, Zap, Users, CheckCircle, ArrowRight, Database, TrendingUp } from "lucide-react"

export default function AIResearchAssistant() {
  const [dragActive, setDragActive] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setUploadedFile(e.dataTransfer.files[0])
    }
  }, [])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0])
    }
  }, [])

  const features = [
    {
      icon: <Upload className="w-8 h-8" />,
      title: "Smart Data Upload",
      description: "Drag & drop datasets with automatic format detection and validation",
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Auto Data Cleaning",
      description: "AI-powered preprocessing to handle missing values and outliers",
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Instant EDA",
      description: "Generate comprehensive exploratory data analysis in seconds",
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Model Recommendations",
      description: "Get AI-suggested models based on your data characteristics",
    },
  ]

  const benefits = [
    "Save 60-80% of your research time",
    "Focus on insights, not data cleaning",
    "Get expert-level analysis instantly",
    "Accelerate your research workflow",
  ]

  return (
    <div className="min-h-screen bg-background">
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-6 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">AI-Powered Research Assistant</Badge>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 font-playfair">
              Transform Your{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Research Workflow
              </span>
            </h1>

            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Stop spending 60-80% of your time on data cleaning. Our AI-powered platform automates data preprocessing,
              generates instant EDA, and recommends optimal models for your research.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Start Free Trial
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary/5 bg-transparent"
              >
                Watch Demo
              </Button>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>Trusted by 10,000+ researchers</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                <span>80% time savings on average</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                <span>Academic-grade accuracy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 font-playfair">
              Get Started in <span className="text-primary">30 Seconds</span>
            </h2>
            <p className="text-muted-foreground">Upload your dataset and watch our AI work its magic</p>
          </div>

          <div className="max-w-2xl mx-auto">
            <Card className="border-2 border-dashed border-primary/20 hover:border-primary/40 transition-colors">
              <CardContent className="p-8">
                <div
                  className={`relative border-2 border-dashed rounded-lg p-12 text-center transition-all ${
                    dragActive
                      ? "border-primary bg-primary/5 scale-105"
                      : "border-muted-foreground/25 hover:border-primary/50"
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <input
                    type="file"
                    accept=".csv,.xlsx,.json"
                    onChange={handleFileSelect}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />

                  {uploadedFile ? (
                    <div className="space-y-4">
                      <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
                      <div>
                        <h3 className="text-lg font-semibold text-green-700">File Uploaded Successfully!</h3>
                        <p className="text-muted-foreground">{uploadedFile.name}</p>
                        <p className="text-sm text-muted-foreground">
                          Size: {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                      <Button className="bg-primary hover:bg-primary/90">
                        Start Analysis
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Upload className="w-16 h-16 text-primary mx-auto" />
                      <div>
                        <h3 className="text-lg font-semibold">Drop your dataset here</h3>
                        <p className="text-muted-foreground">
                          or <span className="text-primary font-medium">click to browse</span>
                        </p>
                      </div>
                      <p className="text-sm text-muted-foreground">Supports CSV, Excel, JSON files up to 100MB</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 font-playfair">
              Powerful Features for <span className="text-primary">Modern Research</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to accelerate your data science research workflow
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-border hover:border-primary/50 transition-all hover:shadow-lg group">
                <CardContent className="p-6 text-center">
                  <div className="text-primary mb-4 group-hover:scale-110 transition-transform">{feature.icon}</div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-secondary/10 text-secondary border-secondary/20">Research Efficiency</Badge>
              <h2 className="text-3xl font-bold mb-6 font-playfair">
                Focus on <span className="text-secondary">Insights</span>, Not Data Cleaning
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Researchers spend most of their time on tedious data preprocessing instead of generating insights. Our
                AI assistant handles the heavy lifting so you can focus on what matters most - your research.
              </p>

              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <Card className="border-primary/20 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-primary" />
                    Analysis Results
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                    <span className="text-sm">Data Quality Score</span>
                    <Badge className="bg-green-100 text-green-800">98%</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                    <span className="text-sm">Missing Values</span>
                    <Badge className="bg-blue-100 text-blue-800">Auto-fixed</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                    <span className="text-sm">Recommended Model</span>
                    <Badge className="bg-purple-100 text-purple-800">Random Forest</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                    <span className="text-sm">Processing Time</span>
                    <Badge className="bg-orange-100 text-orange-800">2.3 seconds</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4 font-playfair">
            Ready to <span className="text-primary">Accelerate</span> Your Research?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of researchers who have transformed their workflow with our AI assistant
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Start Free Trial
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary/5 bg-transparent"
            >
              Schedule Demo
            </Button>
          </div>

          <p className="text-sm text-muted-foreground mt-4">
            No credit card required • 14-day free trial • Cancel anytime
          </p>
        </div>
      </section>

      <footer className="border-t border-border bg-muted/30">
        <div className="container mx-auto px-6 py-12">
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-2 font-playfair">AI Research Assistant</h3>
            <p className="text-muted-foreground mb-6">Empowering researchers with intelligent data processing</p>
            <div className="flex justify-center gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Contact Support
              </a>
            </div>
            <p className="text-xs text-muted-foreground mt-6">© 2024 AI Research Assistant. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
