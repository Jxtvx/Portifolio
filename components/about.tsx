"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Palette, Zap, Users } from "lucide-react"

export function About() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("sobre")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const skills = [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Python",
    "PostgreSQL",
    "Tailwind CSS",
    "Figma",
    "Git",
    "Docker",
    "AWS",
    "Vercel",
  ]

  const features = [
    {
      icon: Code,
      title: "Desenvolvimento",
      description: "Experiência em tecnologias modernas para criar aplicações robustas e escaláveis.",
    },
    {
      icon: Palette,
      title: "Design",
      description: "Foco em UX/UI para criar interfaces intuitivas e visualmente atrativas.",
    },
    {
      icon: Zap,
      title: "Performance",
      description: "Otimização constante para garantir aplicações rápidas e eficientes.",
    },
    {
      icon: Users,
      title: "Colaboração",
      description: "Trabalho em equipe e comunicação efetiva para entregar os melhores resultados.",
    },
  ]

  return (
    <section id="sobre" className="py-20 px-6">
      <div className="container mx-auto">
        <div className={`transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Sobre Mim</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
              Sou um desenvolvedor junior motivado e dedicado, em busca de oportunidades para crescer profissionalmente e contribuir com projetos inovadores. Tenho paixão por aprimorar aplicativos, sempre focando em desempenho, qualidade e evolução contínua. Valorizo o desenvolvimento pessoal e acredito que o trabalho em equipe é essencial para alcançar resultados excepcionais.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {features.map((feature, index) => (
              <Card
                key={index}
                className={`p-6 text-center hover:shadow-lg transition-all duration-300 delay-${index * 100}`}
              >
                <feature.icon className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-semibold text-foreground mb-8">Tecnologias & Ferramentas</h3>
            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              {skills.map((skill, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className={`px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground transition-colors cursor-default animate-fade-in-up liquid-badge`}
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <span className="liquid-text">{skill}</span>
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
