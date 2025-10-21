"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Github, Linkedin, Mail, ExternalLink, ChevronDown, Moon, Sun, Award, X } from "lucide-react"

export default function Portfolio() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeSection, setActiveSection] = useState("hero")
  const [isDark, setIsDark] = useState(false)
  const [selectedCertificate, setSelectedCertificate] = useState<number | null>(null)

  useEffect(() => {
    setIsVisible(true)

    const handleScroll = () => {
      const sections = ["hero", "about", "skills", "certificates", "projects", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleTheme = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle("dark")
  }

  const programmingLanguages = [
    {
      name: "HTML",
      logo: (
        <svg viewBox="0 0 24 24" className="w-12 h-12">
          <path d="M3 2l1.5 17L12 22l7.5-3L21 2H3z" fill="#E34F26" />
          <path d="M12 4v16l5.5-2L19 4H12z" fill="#FF5722" />
          <path d="M6 8h12v2H8v2h8v2H8v2h10v2H6V8z" fill="white" />
        </svg>
      ),
    },
    {
      name: "CSS",
      logo: (
        <svg viewBox="0 0 24 24" className="w-12 h-12">
          <path d="M3 2l1.5 17L12 22l7.5-3L21 2H3z" fill="#1572B6" />
          <path d="M12 4v16l5.5-2L19 4H12z" fill="#33A9DC" />
          <path d="M6 8h12v2H8v2h8v2H8v2h10v2H6V8z" fill="white" />
        </svg>
      ),
    },
    {
      name: "JavaScript",
      logo: (
        <svg viewBox="0 0 24 24" className="w-12 h-12">
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <path
            d="M17.09 12.52c-.26-.4-.66-.49-1.07-.49-.4 0-.8.2-1.07.6-.26.4-.26 1.07 0 1.47.27.4.67.6 1.07.6.4 0 .8-.2 1.07-.6.26-.4.26-1.07 0-1.47zm-4.97 0c-.26-.4-.66-.49-1.07-.49-.4 0-.8.2-1.07.6-.26.4-.26 1.07 0 1.47.27.4.67.6 1.07.6.4 0 .8-.2 1.07-.6.26-.4.26-1.07 0-1.47z"
            fill="#000"
          />
        </svg>
      ),
    },
    {
      name: "Tailwind CSS",
      logo: (
        <svg viewBox="0 0 24 24" className="w-12 h-12">
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12z"
            fill="#06B6D4"
          />
        </svg>
      ),
    },
    {
      name: "Python",
      logo: (
        <svg viewBox="0 0 24 24" className="w-12 h-12">
          <path
            d="M12 2c-2.5 0-4.5 2-4.5 4.5v1h4.5v.5h-6c-1.5 0-2.5 1-2.5 2.5v3c0 1.5 1 2.5 2.5 2.5h1.5v-2c0-1.5-1-2.5-2.5-2.5h-4.5c-1.5 0-2.5 1-2.5 2.5v3c0 2.5-2 4.5-4.5 4.5h2z"
            fill="#3776AB"
          />
          <path
            d="M12 22c2.5 0 4.5-2 4.5-4.5v-1h-4.5v-.5h6c1.5 0 2.5-1 2.5-2.5v-3c0-1.5-1-2.5-2.5-2.5h-1.5v2h-1v1z"
            fill="#FFD43B"
          />
          <circle cx="9.5" cy="5.5" r="1" fill="#fff" />
          <circle cx="14.5" cy="18.5" r="1" fill="#fff" />
        </svg>
      ),
    },
    {
      name: "PHP",
      logo: (
        <svg viewBox="0 0 24 24" className="w-12 h-12">
          <ellipse cx="12" cy="12" rx="10" ry="6" fill="#777BB4" />
          <path d="M6 9h2c1 0 1.5.5 1.5 1.5S9 12 8 12H7v2H6V9zm1 2h1c.5 0 .5-.5.5-.5s0-.5-.5-.5H7v1z" fill="white" />
          <path
            d="M10 9h1v5h-1V9zm2 0h2c1 0 1.5.5 1.5 1.5S15 12 14 12h-1v2h-1V9zm1 2h1c.5 0 .5-.5.5-.5s0-.5-.5-.5H7v1z"
            fill="white"
          />
          <path
            d="M16 10h1v1h-1v-1zm0 2h1v1h-1v-1zm2-2h1v1h-1v-1zm0 2h1v1h-1v-1zm-2-1h1v1h-1v-1zm2 0h1v1h-1v-1z"
            fill="white"
          />
        </svg>
      ),
    },
    {
      name: "Java",
      logo: (
        <svg viewBox="0 0 24 24" className="w-12 h-12">
          <path d="M8.5 18c0 1.5 2.5 2 3.5 2s3.5-.5 3.5-2-2.5-2-3.5-2-3.5.5-3 2z" fill="#ED8B00" />
          <path d="M9 15c0 1 2 1.5 3 1.5s3-.5 3-1.5-2-1.5-3-1.5-3.5.5-3 1.5z" fill="#ED8B00" />
          <path d="M10 12c0 .5 1.5 1 2 1s2-.5 2-1-1.5-1-2-1-2 .5-2 1z" fill="#ED8B00" />
          <path d="M11 9c0 .5 1 .5 1 .5s1 0 1-.5-1-.5-1-.5-1 0-1 .5z" fill="#ED8B00" />
          <path d="M12 6c-.5 0-1 .5-1 1s.5 1 1 1 1-.5 1-1-.5-1-1-1z" fill="#5382A1" />
        </svg>
      ),
    },
    {
      name: "Django",
      logo: (
        <svg viewBox="0 0 24 24" className="w-12 h-12">
          <rect width="24" height="24" rx="4" fill="#092E20" />
          <path
            d="M8 6h2v8c0 2-1 3-3 3s-3-1-3-3h2c0 1 0 1 1 1s1 0 1-1V6zm4 0h2v12h-2V6zm4 0h2c2 0 3 1 3 3v6c0 2-1 3-3 3h-2V6zm2 2v8h0c1 0 1 0 1-1V9c0-1 0-1-1-1z"
            fill="white"
          />
        </svg>
      ),
    },
    {
      name: "React",
      logo: (
        <svg viewBox="0 0 24 24" className="w-12 h-12">
          <circle cx="12" cy="12" r="2" fill="#61DAFB" />
          <path
            d="M12 1c-1.5 0-3 .5-4.5 1.5C5 4 3.5 6 3.5 8.5s1.5 4.5 4 6c1.5 1 3 1.5 4.5 1.5s3-.5 4.5-1.5c2.5-1.5 4-3.5 4-6s-1.5-4.5-4-6C15 1.5 13.5 1 12 1z"
            stroke="#61DAFB"
            strokeWidth="1"
            fill="none"
          />
          <path
            d="M12 7c-1.5 0-3 .5-4.5 1.5-1.5 1-2.5 2.5-2.5 4s1 3 2.5 4c1.5 1 3 1.5 4.5 1.5s3-.5 4.5-1.5c1.5-1 2.5-2.5 2.5-4s-1-3-2.5-4C15 7.5 13.5 7 12 7z"
            stroke="#61DAFB"
            strokeWidth="1"
            fill="none"
            transform="rotate(60 12 12)"
          />
          <path
            d="M12 7c-1.5 0-3 .5-4.5 1.5-1.5 1-2.5 2.5-2.5 4s1 3 2.5 4c1.5 1 3 1.5 4.5 1.5s3-.5 4.5-1.5c1.5-1 2.5-2.5 2.5-4s-1-3-2.5-4C15 7.5 13.5 7 12 7z"
            stroke="#61DAFB"
            strokeWidth="1"
            fill="none"
            transform="rotate(-60 12 12)"
          />
        </svg>
      ),
    },
    {
      name: "Node.js",
      logo: (
        <svg viewBox="0 0 24 24" className="w-12 h-12">
          <path d="M12 2L2 7v10l10 5 10-5V7l-10-5z" fill="#339933" />
          <path d="M2 7l10 5 10-5" stroke="#fff" strokeWidth="0.5" fill="none" />
        </svg>
      ),
    },
    {
      name: "Express",
      logo: (
        <svg viewBox="0 0 24 24" className="w-12 h-12">
          <rect width="24" height="24" rx="4" fill="#000" />
          <path d="M4 8l8 4-8 4V8zm12 0v8l4-4-4-4z" fill="white" />
        </svg>
      ),
    },
    {
      name: "MySQL",
      logo: (
        <svg viewBox="0 0 24 24" className="w-12 h-12">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="#4479A1" />
          <path d="M8 8h8v2H8V8zm0 4h8v2H8v-2zm0 4h6v2H8v-2z" fill="white" />
        </svg>
      ),
    },
    {
      name: "C",
      logo: (
        <svg viewBox="0 0 24 24" className="w-12 h-12">
          <circle cx="12" cy="12" r="10" fill="#A8B9CC" />
          <path
            d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6c1.66 0 3.16-.67 4.24-1.76l-1.41-1.41C14.16 15.5 13.16 16 12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4c1.16 0 2.16.5 2.83 1.17l1.41-1.41C15.16 6.67 13.66 6 12 6z"
            fill="white"
          />
        </svg>
      ),
    },
    {
      name: "C#",
      logo: (
        <svg viewBox="0 0 24 24" className="w-12 h-12">
          <circle cx="12" cy="12" r="10" fill="#239120" />
          <path
            d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6c1.66 0 3.16-.67 4.24-1.76l-1.41-1.41C14.16 15.5 13.16 16 12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4c1.16 0 2.16.5 2.83 1.17l1.41-1.41C15.16 6.67 13.66 6 12 6z"
            fill="white"
          />
          <path
            d="M16 10h1v1h-1v-1zm0 2h1v1h-1v-1zm2-2h1v1h-1v-1zm0 2h1v1h-1v-1zm-2-1h1v1h-1v-1zm2 0h1v1h-1v-1z"
            fill="white"
          />
        </svg>
      ),
    },
    {
      name: "C++",
      logo: (
        <svg viewBox="0 0 24 24" className="w-12 h-12">
          <circle cx="12" cy="12" r="10" fill="#00599C" />
          <path
            d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6c1.66 0 3.16-.67 4.24-1.76l-1.41-1.41C14.16 15.5 13.16 16 12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4c1.16 0 2.16.5 2.83 1.17l1.41-1.41C15.16 6.67 13.66 6 12 6z"
            fill="white"
          />
          <path
            d="M16 10h1v1h-1v-1zm0 2h1v1h-1v-1zm2-2h1v1h-1v-1zm0 2h1v1h-1v-1zm-2-1h1v1h-1v-1zm2 0h1v1h-1v-1z"
            fill="white"
          />
        </svg>
      ),
    },
  ]

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A modern, responsive e-commerce solution built with Next.js and Stripe integration.",
      tech: ["Next.js", "TypeScript", "Stripe", "Tailwind CSS"],
      image: "/modern-ecommerce-interface.png",
      link: "#",
    },
    {
      title: "Task Management App",
      description: "Collaborative task management tool with real-time updates and team features.",
      tech: ["React", "Node.js", "Socket.io", "MongoDB"],
      image: "/task-management-dashboard.png",
      link: "#",
    },
    {
      title: "Portfolio Website",
      description: "A minimalistic portfolio showcasing creative work with smooth animations.",
      tech: ["Next.js", "Framer Motion", "Tailwind CSS"],
      image: "/minimalist-portfolio-website.png",
      link: "#",
    },
  ]

  const certificates = [
    {
      title: "AWS Certified Developer",
      issuer: "Amazon Web Services",
      date: "2024",
      credentialId: "AWS-DEV-2024-001",
      description: "Demonstrates expertise in developing and maintaining applications on AWS platform.",
      image: "/placeholder-vdeuy.png",
    },
    {
      title: "React Developer Certification",
      issuer: "Meta",
      date: "2023",
      credentialId: "META-REACT-2023-456",
      description: "Advanced React development skills including hooks, context, and performance optimization.",
      image: "/placeholder-lgwrj.png",
    },
    {
      title: "Full Stack Web Development",
      issuer: "freeCodeCamp",
      date: "2023",
      credentialId: "FCC-FULLSTACK-789",
      description: "Comprehensive full-stack development covering frontend, backend, and database technologies.",
      image: "/freecodecamp-full-stack-certificate.png",
    },
    {
      title: "JavaScript Algorithms and Data Structures",
      issuer: "freeCodeCamp",
      date: "2022",
      credentialId: "FCC-JS-2022-123",
      description: "Advanced JavaScript programming concepts, algorithms, and data structure implementations.",
      image: "/freecodecamp-javascript-certificate.png",
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="font-serif font-bold text-xl">Portfolio</div>
          <div className="hidden md:flex items-center gap-8">
            {["About", "Skills", "Certificates", "Projects", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`text-sm font-medium transition-colors hover:text-accent ${
                  activeSection === item.toLowerCase() ? "text-accent" : "text-muted-foreground"
                }`}
              >
                {item}
              </a>
            ))}
            <Button variant="ghost" size="sm" onClick={toggleTheme} className="ml-4">
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/20 to-background"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <div className={`transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground to-accent bg-clip-text text-transparent">
              Creative Developer
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 font-serif">
              Crafting digital experiences with passion and precision
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="animate-pulse-glow">
                View My Work
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
              <div className="flex gap-4">
                <Button variant="outline" size="icon" className="hover:scale-110 transition-transform bg-transparent">
                  <Github className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="hover:scale-110 transition-transform bg-transparent">
                  <Linkedin className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="hover:scale-110 transition-transform bg-transparent">
                  <Mail className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float">
          <ChevronDown className="h-6 w-6 text-muted-foreground" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a passionate full-stack developer with a keen eye for design and user experience. I specialize in
                creating modern, responsive web applications that not only look great but also provide exceptional
                functionality.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With expertise in React, Next.js, and modern web technologies, I bring ideas to life through clean code
                and thoughtful design decisions.
              </p>
              <div className="flex flex-wrap gap-2">
                {["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Tailwind CSS"].map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
                <img
                  src="/professional-developer-portrait.png"
                  alt="Profile"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Programming Languages</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8">
            {programmingLanguages.map((lang, index) => (
              <div
                key={lang.name}
                className="flex flex-col items-center group cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="p-4 rounded-2xl bg-background border border-border hover:border-accent transition-all duration-300 hover:scale-110 hover:shadow-lg group-hover:-translate-y-2">
                  <div className="transition-transform duration-300 group-hover:rotate-12">{lang.logo}</div>
                </div>
                <span className="mt-3 text-sm font-medium text-muted-foreground group-hover:text-accent transition-colors">
                  {lang.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Certificates & Achievements</h2>
          <div className="flex flex-wrap justify-center gap-6">
            {certificates.map((cert, index) => (
              <div
                key={index}
                onClick={() => setSelectedCertificate(index)}
                className="group flex items-center gap-3 px-6 py-4 rounded-full bg-background border border-border hover:border-accent hover:bg-accent/5 transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="p-2 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-colors">
                  <Award className="h-5 w-5 text-accent" />
                </div>
                <div className="text-center">
                  <h3 className="font-semibold text-sm group-hover:text-accent transition-colors">{cert.title}</h3>
                  <p className="text-xs text-muted-foreground">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Featured Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <Button
                    variant="ghost"
                    className="w-full group-hover:bg-accent group-hover:text-accent-foreground transition-colors"
                  >
                    View Project
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Let's Work Together</h2>
          <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
            Have a project in mind? I'd love to hear about it and discuss how we can bring your ideas to life.
          </p>
          <div className="space-y-6">
            <Button size="lg" className="animate-pulse-glow">
              <Mail className="mr-2 h-5 w-5" />
              Get In Touch
            </Button>
            <div className="flex justify-center gap-6">
              <Button variant="outline" size="icon" className="hover:scale-110 transition-transform bg-transparent">
                <Github className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon" className="hover:scale-110 transition-transform bg-transparent">
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon" className="hover:scale-110 transition-transform bg-transparent">
                <Mail className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Certificate Modal */}
      {selectedCertificate !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="relative max-w-4xl max-h-[90vh] mx-4 bg-background rounded-2xl overflow-hidden shadow-2xl">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 z-10 bg-background/80 hover:bg-background"
              onClick={() => setSelectedCertificate(null)}
            >
              <X className="h-4 w-4" />
            </Button>

            <div className="p-6">
              <div className="mb-4">
                <h3 className="text-2xl font-bold mb-2">{certificates[selectedCertificate].title}</h3>
                <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                  <span>{certificates[selectedCertificate].issuer}</span>
                  <span>•</span>
                  <span>{certificates[selectedCertificate].date}</span>
                  <span>•</span>
                  <span>ID: {certificates[selectedCertificate].credentialId}</span>
                </div>
              </div>

              <div className="aspect-[4/3] bg-muted rounded-lg overflow-hidden mb-4">
                <img
                  src={certificates[selectedCertificate].image || "/placeholder.svg"}
                  alt={certificates[selectedCertificate].title}
                  className="w-full h-full object-contain"
                />
              </div>

              <p className="text-muted-foreground leading-relaxed">{certificates[selectedCertificate].description}</p>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto text-center text-muted-foreground">
          <p>&copy; 2024 Portfolio. Crafted with passion and precision.</p>
        </div>
      </footer>
    </div>
  )
}
