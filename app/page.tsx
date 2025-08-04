"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  MapPin,
  Mail,
  Linkedin,
  Github,
  ExternalLink,
  GraduationCap,
  Briefcase,
  Code,
  Sun,
  Moon,
  ChevronLeft,
  ChevronRight,
  Palette,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function Portfolio() {
  const [isDark, setIsDark] = useState(false)
  const [currentProject, setCurrentProject] = useState(0)

  const projects = [
    {
      title: "FYPCollabor8",
      description: "Final Year Project Management System",
      technologies: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
      link: "https://github.com/mohamadimranjiwa/fypcollabor8/",
      details:
        "Developed a centralized web-based system to manage Final Year Projects for diploma students at UniKL MIIT.",
      image: "/fyp-project.png",
    },
    {
      title: "Social Media Design",
      description: "hikaristore.my Branding",
      technologies: ["Design", "Branding", "Instagram"],
      link: "https://www.behance.net/gallery/230690669/hikaristoremy",
      details: "Designed and updated Instagram posts to promote top-up services with consistent brand-aligned layouts.",
      image: "/social-media-project.png",
    },
  ]

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length)
  }

  const prevProject = () => {
    setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length)
  }

  const themeClasses = isDark
    ? "h-screen bg-gray-900 text-white overflow-hidden"
    : "h-screen bg-gray-50 text-gray-900 overflow-hidden"

  const cardClasses = isDark
    ? "bg-gray-800 border-gray-700 hover:ring-2 hover:ring-blue-400 hover:ring-opacity-50 transition-all duration-300"
    : "bg-white hover:ring-2 hover:ring-blue-300 hover:ring-opacity-50 transition-all duration-300"

  return (
    <div className={themeClasses}>
      <div className="p-3 md:p-4 h-full flex flex-col">
        <div className="max-w-7xl mx-auto flex-1 flex flex-col">
          {/* Header */}
          <div className="flex justify-between items-center mb-3">
            <h1 className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>imranjiwa.my</h1>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsDark(!isDark)}
              className={`hover:bg-opacity-20 ${isDark ? "text-white hover:text-white" : "text-gray-900 hover:text-gray-900"}`}
            >
              {isDark ? <Sun className="h-5 w-5 text-white" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
            {/* Left Column */}
            <div className="space-y-4">
              {/* Profile Card */}
              <Card className={cardClasses}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <MapPin className={`h-4 w-4 mt-1 ${isDark ? "text-gray-400" : "text-gray-500"}`} />
                    <span className="text-sm text-gray-600 dark:text-gray-400">Puchong, Selangor, Malaysia</span>
                  </div>
                  <h2 className={`text-2xl font-bold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}>
                    MOHAMAD IMRAN BIN MOHAMAD JIWA
                  </h2>
                  <p className={`text-sm leading-relaxed ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                    Software Engineering student at Universiti Kuala Lumpur MIIT with a strong passion for web
                    development. Experienced in creating user-friendly, accessible websites with engaging UI/UX.
                  </p>
                </CardContent>
              </Card>

              {/* Experience Timeline */}
              <Card className={cardClasses}>
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <Briefcase className={`h-4 w-4 ${isDark ? "text-gray-300" : "text-gray-700"}`} />
                    <CardTitle className={`text-lg ${isDark ? "text-white" : "text-gray-900"}`}>
                      My Experience
                    </CardTitle>
                  </div>
                  <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>Career Timeline</p>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <div className="w-px h-16 bg-gray-200 dark:bg-gray-600"></div>
                    </div>
                    <div className="flex-1">
                      <p className={`text-xs mb-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                        Jun 2022 - Jan 2023
                      </p>
                      <h4 className={`font-semibold text-sm ${isDark ? "text-white" : "text-gray-900"}`}>
                        Mathematics Tutor
                      </h4>
                      <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-600"}`}>Kumon Kinrara BK5</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <div className="flex-1">
                      <p className={`text-xs mb-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                        Mar 2021 - Jun 2021
                      </p>
                      <h4 className={`font-semibold text-sm ${isDark ? "text-white" : "text-gray-900"}`}>
                        Banquet Worker & Waiter
                      </h4>
                      <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-600"}`}>Espira Kinrara</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Contact */}
              <Card className={cardClasses}>
                <CardHeader className="pb-1">
                  <div className="flex items-center gap-2">
                    <Mail className={`h-4 w-4 ${isDark ? "text-gray-300" : "text-gray-700"}`} />
                    <CardTitle className={`text-lg ${isDark ? "text-white" : "text-gray-900"}`}>My Socials</CardTitle>
                  </div>
                  <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>Contact me via:</p>
                </CardHeader>
                <CardContent className="pt-1">
                  <div className="flex gap-3">
                    <Link href="mailto:mohamadimran2003@gmail.com">
                      <Button
                        variant="outline"
                        size="icon"
                        className={`h-10 w-10 transition-all duration-300 ${
                          isDark
                            ? "border-gray-600 text-gray-300 bg-gray-800 hover:bg-gray-300 hover:text-gray-800 hover:border-gray-300"
                            : "border-gray-300 text-gray-700 bg-white hover:bg-gray-700 hover:text-white hover:border-gray-700"
                        }`}
                      >
                        <Mail className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Link href="https://www.linkedin.com/in/mohamadimranjiwa/" target="_blank">
                      <Button
                        variant="outline"
                        size="icon"
                        className={`h-10 w-10 transition-all duration-300 ${
                          isDark
                            ? "border-gray-600 text-gray-300 bg-gray-800 hover:bg-gray-300 hover:text-gray-800 hover:border-gray-300"
                            : "border-gray-300 text-gray-700 bg-white hover:bg-gray-700 hover:text-white hover:border-gray-700"
                        }`}
                      >
                        <Linkedin className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Link href="https://github.com/mohamadimranjiwa" target="_blank">
                      <Button
                        variant="outline"
                        size="icon"
                        className={`h-10 w-10 transition-all duration-300 ${
                          isDark
                            ? "border-gray-600 text-gray-300 bg-gray-800 hover:bg-gray-300 hover:text-gray-800 hover:border-gray-300"
                            : "border-gray-300 text-gray-700 bg-white hover:bg-gray-700 hover:text-white hover:border-gray-700"
                        }`}
                      >
                        <Github className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Link href="https://www.behance.net/mohamadimranjiwa" target="_blank">
                      <Button
                        variant="outline"
                        size="icon"
                        className={`h-10 w-10 transition-all duration-300 ${
                          isDark
                            ? "border-gray-600 text-gray-300 bg-gray-800 hover:bg-gray-300 hover:text-gray-800 hover:border-gray-300"
                            : "border-gray-300 text-gray-700 bg-white hover:bg-gray-700 hover:text-white hover:border-gray-700"
                        }`}
                      >
                        <Palette className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Middle Column */}
            <div className="space-y-4">
              {/* Profile Image & Contact with Focus Areas */}
              <Card className={cardClasses}>
                <CardContent className="p-4 text-center">
                  <div className="w-28 h-28 mx-auto mb-4 relative">
                    <Image src="/profile.png" alt="Mohamad Imran" fill className="rounded-full object-cover" />
                  </div>
                  <p className={`text-sm mb-1 ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                    mohamadimran2003@gmail.com
                  </p>
                  <p className={`text-sm mb-3 ${isDark ? "text-gray-300" : "text-gray-600"}`}>0192340280</p>

                  {/* Focus Areas under contact info */}
                  <div className="flex flex-wrap gap-2 justify-center">
                    <Badge
                      variant="secondary"
                      className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300 text-xs"
                    >
                      UI/UX
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 text-xs"
                    >
                      Web Developer
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300 text-xs"
                    >
                      Frontend
                    </Badge>
                    <Badge
                      variant="secondary"
                      className="bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300 text-xs"
                    >
                      Design
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Projects */}
              <Card className={cardClasses}>
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <Code className={`h-4 w-4 ${isDark ? "text-gray-300" : "text-gray-700"}`} />
                    <CardTitle className={`text-lg ${isDark ? "text-white" : "text-gray-900"}`}>My Projects</CardTitle>
                  </div>
                  <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>Project-based learning</p>
                </CardHeader>
                <CardContent>
                  <div className={`border rounded-lg p-3 ${isDark ? "border-gray-600" : "border-gray-200"}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className={`text-xs px-2 py-1 rounded ${isDark ? "bg-gray-700 text-gray-300" : "bg-gray-100 text-gray-700"}`}
                      >
                        {currentProject + 1}/{projects.length}
                      </span>
                    </div>
                    <div className="mb-3">
                      <div className="w-full h-32 rounded mb-2 overflow-hidden">
                        <Image
                          src={projects[currentProject].image || "/placeholder.svg"}
                          alt={projects[currentProject].title}
                          width={300}
                          height={128}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    <h4 className={`font-semibold text-sm mb-1 ${isDark ? "text-white" : "text-gray-900"}`}>
                      {projects[currentProject].title}
                    </h4>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {projects[currentProject].technologies.map((tech, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className={`text-xs ${isDark ? "border-gray-600 text-gray-300" : "border-gray-300 text-gray-700"}`}
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <p className={`text-xs mb-3 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                      {projects[currentProject].details}
                    </p>
                    <div className="flex items-center justify-between">
                      <Link href={projects[currentProject].link} target="_blank">
                        <Button
                          variant="ghost"
                          size="sm"
                          className={`text-xs ${isDark ? "text-gray-300 hover:text-white hover:bg-gray-700" : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"}`}
                        >
                          Details <ExternalLink className="h-3 w-3 ml-1" />
                        </Button>
                      </Link>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          className={`h-8 w-8 ${isDark ? "text-gray-300 hover:text-white hover:bg-gray-700" : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"}`}
                          onClick={prevProject}
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className={`h-8 w-8 ${isDark ? "text-gray-300 hover:text-white hover:bg-gray-700" : "text-gray-700 hover:text-gray-900 hover:bg-gray-100"}`}
                          onClick={nextProject}
                        >
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column */}
            <div className="space-y-4 lg:max-w-sm">
              {/* Combined Education & Technical Skills */}
              <Card className={cardClasses}>
                {/* Education Section */}
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <GraduationCap className={`h-4 w-4 ${isDark ? "text-gray-300" : "text-gray-700"}`} />
                    <CardTitle className={`text-lg ${isDark ? "text-white" : "text-gray-900"}`}>My Education</CardTitle>
                  </div>
                  <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>Academic Background</p>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className={`text-xs mb-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>2022 - 2026</p>
                    <h4 className={`font-semibold text-sm mb-1 ${isDark ? "text-white" : "text-gray-900"}`}>
                      Bachelor of Information Technology (Hons.) in Software Engineering
                    </h4>
                    <p className={`text-xs mb-1 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                      Universiti Kuala Lumpur - UniKL MIIT
                    </p>
                    <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>CGPA: 3.46</p>
                  </div>
                  <div>
                    <p className={`text-xs mb-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>2021 - 2022</p>
                    <h4 className={`font-semibold text-sm mb-1 ${isDark ? "text-white" : "text-gray-900"}`}>
                      Foundation in Computer Technology
                    </h4>
                    <p className={`text-xs mb-1 ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                      Universiti Kuala Lumpur - UniKL MIIT
                    </p>
                    <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>CGPA: 3.51</p>
                  </div>
                </CardContent>

                {/* Divider Line */}
                <div className={`mx-4 border-t ${isDark ? "border-gray-600" : "border-gray-200"}`}></div>

                {/* Technical Skills Section */}
                <CardHeader className="pb-2 pt-3">
                  <div className="flex items-center gap-2">
                    <Code className={`h-4 w-4 ${isDark ? "text-gray-300" : "text-gray-700"}`} />
                    <CardTitle className={`text-lg ${isDark ? "text-white" : "text-gray-900"}`}>
                      My Technical Skills
                    </CardTitle>
                  </div>
                  <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>Beginner - Intermediate</p>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <h4 className={`font-semibold text-sm mb-2 ${isDark ? "text-white" : "text-gray-900"}`}>
                      Programming Language
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      <Badge
                        variant="outline"
                        className={`text-xs transition-all duration-300 cursor-pointer transform hover:scale-105 ${
                          isDark
                            ? "border-gray-600 text-gray-300 hover:bg-gray-300 hover:text-gray-800 hover:border-gray-300"
                            : "border-gray-300 text-gray-700 hover:bg-gray-700 hover:text-white hover:border-gray-700"
                        }`}
                      >
                        HTML
                      </Badge>
                      <Badge
                        variant="outline"
                        className={`text-xs transition-all duration-300 cursor-pointer transform hover:scale-105 ${
                          isDark
                            ? "border-gray-600 text-gray-300 hover:bg-gray-300 hover:text-gray-800 hover:border-gray-300"
                            : "border-gray-300 text-gray-700 hover:bg-gray-700 hover:text-white hover:border-gray-700"
                        }`}
                      >
                        CSS
                      </Badge>
                      <Badge
                        variant="outline"
                        className={`text-xs transition-all duration-300 cursor-pointer transform hover:scale-105 ${
                          isDark
                            ? "border-gray-600 text-gray-300 hover:bg-gray-300 hover:text-gray-800 hover:border-gray-300"
                            : "border-gray-300 text-gray-700 hover:bg-gray-700 hover:text-white hover:border-gray-700"
                        }`}
                      >
                        PHP
                      </Badge>
                      <Badge
                        variant="outline"
                        className={`text-xs transition-all duration-300 cursor-pointer transform hover:scale-105 ${
                          isDark
                            ? "border-gray-600 text-gray-300 hover:bg-gray-300 hover:text-gray-800 hover:border-gray-300"
                            : "border-gray-300 text-gray-700 hover:bg-gray-700 hover:text-white hover:border-gray-700"
                        }`}
                      >
                        SQL
                      </Badge>
                    </div>
                  </div>

                  <div>
                    <h4 className={`font-semibold text-sm mb-2 ${isDark ? "text-white" : "text-gray-900"}`}>
                      Software & Tools
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      <Badge
                        variant="outline"
                        className={`text-xs transition-all duration-300 cursor-pointer transform hover:scale-105 ${
                          isDark
                            ? "border-gray-600 text-gray-300 hover:bg-gray-300 hover:text-gray-800 hover:border-gray-300"
                            : "border-gray-300 text-gray-700 hover:bg-gray-700 hover:text-white hover:border-gray-700"
                        }`}
                      >
                        Git
                      </Badge>
                      <Badge
                        variant="outline"
                        className={`text-xs transition-all duration-300 cursor-pointer transform hover:scale-105 ${
                          isDark
                            ? "border-gray-600 text-gray-300 hover:bg-gray-300 hover:text-gray-800 hover:border-gray-300"
                            : "border-gray-300 text-gray-700 hover:bg-gray-700 hover:text-white hover:border-gray-700"
                        }`}
                      >
                        GitHub
                      </Badge>
                      <Badge
                        variant="outline"
                        className={`text-xs transition-all duration-300 cursor-pointer transform hover:scale-105 ${
                          isDark
                            ? "border-gray-600 text-gray-300 hover:bg-gray-300 hover:text-gray-800 hover:border-gray-300"
                            : "border-gray-300 text-gray-700 hover:bg-gray-700 hover:text-white hover:border-gray-700"
                        }`}
                      >
                        Figma
                      </Badge>
                      <Badge
                        variant="outline"
                        className={`text-xs transition-all duration-300 cursor-pointer transform hover:scale-105 ${
                          isDark
                            ? "border-gray-600 text-gray-300 hover:bg-gray-300 hover:text-gray-800 hover:border-gray-300"
                            : "border-gray-300 text-gray-700 hover:bg-gray-700 hover:text-white hover:border-gray-700"
                        }`}
                      >
                        Photoshop
                      </Badge>
                      <Badge
                        variant="outline"
                        className={`text-xs transition-all duration-300 cursor-pointer transform hover:scale-105 ${
                          isDark
                            ? "border-gray-600 text-gray-300 hover:bg-gray-300 hover:text-gray-800 hover:border-gray-300"
                            : "border-gray-300 text-gray-700 hover:bg-gray-700 hover:text-white hover:border-gray-700"
                        }`}
                      >
                        Illustrator
                      </Badge>
                    </div>
                  </div>

                  {/* Divider Line */}
                  <div className={`border-t ${isDark ? "border-gray-600" : "border-gray-200"} my-2`}></div>

                  <div>
                    <h4 className={`font-semibold text-sm mb-2 ${isDark ? "text-white" : "text-gray-900"}`}>
                      Languages
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      <Badge
                        variant="outline"
                        className={`text-xs transition-all duration-300 cursor-pointer transform hover:scale-105 ${
                          isDark
                            ? "border-gray-600 text-gray-300 hover:bg-gray-300 hover:text-gray-800 hover:border-gray-300"
                            : "border-gray-300 text-gray-700 hover:bg-gray-700 hover:text-white hover:border-gray-700"
                        }`}
                      >
                        Malay (Native)
                      </Badge>
                      <Badge
                        variant="outline"
                        className={`text-xs transition-all duration-300 cursor-pointer transform hover:scale-105 ${
                          isDark
                            ? "border-gray-600 text-gray-300 hover:bg-gray-300 hover:text-gray-800 hover:border-gray-300"
                            : "border-gray-300 text-gray-700 hover:bg-gray-700 hover:text-white hover:border-gray-700"
                        }`}
                      >
                        English (Fluent)
                      </Badge>
                    </div>
                  </div>

                  <div>
                    <h4 className={`font-semibold text-sm mb-2 ${isDark ? "text-white" : "text-gray-900"}`}>
                      Soft Skills
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      <Badge
                        variant="outline"
                        className={`text-xs transition-all duration-300 cursor-pointer transform hover:scale-105 ${
                          isDark
                            ? "border-gray-600 text-gray-300 hover:bg-gray-300 hover:text-gray-800 hover:border-gray-300"
                            : "border-gray-300 text-gray-700 hover:bg-gray-700 hover:text-white hover:border-gray-700"
                        }`}
                      >
                        Eager to learn
                      </Badge>
                      <Badge
                        variant="outline"
                        className={`text-xs transition-all duration-300 cursor-pointer transform hover:scale-105 ${
                          isDark
                            ? "border-gray-600 text-gray-300 hover:bg-gray-300 hover:text-gray-800 hover:border-gray-300"
                            : "border-gray-300 text-gray-700 hover:bg-gray-700 hover:text-white hover:border-gray-700"
                        }`}
                      >
                        Creative thinker
                      </Badge>
                      <Badge
                        variant="outline"
                        className={`text-xs transition-all duration-300 cursor-pointer transform hover:scale-105 ${
                          isDark
                            ? "border-gray-600 text-gray-300 hover:bg-gray-300 hover:text-gray-800 hover:border-gray-300"
                            : "border-gray-300 text-gray-700 hover:bg-gray-700 hover:text-white hover:border-gray-700"
                        }`}
                      >
                        Detail-oriented
                      </Badge>
                      <Badge
                        variant="outline"
                        className={`text-xs transition-all duration-300 cursor-pointer transform hover:scale-105 ${
                          isDark
                            ? "border-gray-600 text-gray-300 hover:bg-gray-300 hover:text-gray-800 hover:border-gray-300"
                            : "border-gray-300 text-gray-700 hover:bg-gray-700 hover:text-white hover:border-gray-700"
                        }`}
                      >
                        Problem-solving
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Footer */}
          <div className={`text-center mt-3 text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
            © 2025 mohamadimranjiwa
          </div>
        </div>
      </div>
    </div>
  )
}
