"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"

export function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="container mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Foto de perfil */}
            <div
                className={`transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"} order-2 lg:order-1 mt-8`}
            >
              <div className="relative mx-auto lg:mx-0 w-64 h-64 md:w-80 md:h-80">
                {/* Círculo decorativo de fundo */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent/5 rounded-full blur-3xl"></div>

                {/* Container da foto */}
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-accent/20 shadow-2xl">
                  <img
                    src="/fotojean2.png"
                    alt="Foto de perfil"
                    className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                  />

                  {/* Overlay sutil */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent"></div>
                </div>

                {/* Elemento decorativo */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/10 rounded-full blur-xl"></div>
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent/5 rounded-full blur-2xl"></div>
              </div>
            </div>

            {/* Conteúdo textual */}
            <div className="text-center lg:text-left order-1 lg:order-2">
              <div
                className={`transition-all duration-1000 delay-200 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
              >
                <p className="text-accent text-lg mb-4 font-mono">Olá, eu sou Jean</p>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 text-balance">
                  Desenvolvedor
                  <span className="block text-accent">Full Stack</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0 text-pretty leading-relaxed">
                  Apaixonado por criar experiências digitais incríveis e soluções inovadoras que conectam design e
                  tecnologia.
                </p>
              </div>

              <div
                className={`transition-all duration-1000 delay-400 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
              >
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mb-8">
                  <Button
                    size="lg"
                    onClick={() => scrollToSection("projetos")}
                    className="bg-accent hover:bg-accent/90 text-accent-foreground px-8"
                  >
                    Ver Projetos
                  </Button>
                  <Button variant="outline" size="lg" onClick={() => scrollToSection("contato")} className="px-8">
                    Entre em Contato
                  </Button>
                </div>

                <div className="flex justify-center lg:justify-start space-x-6 mb-8">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-accent transition-colors"
                  >
                    <Github className="h-6 w-6" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-accent transition-colors"
                  >
                    <Linkedin className="h-6 w-6" />
                  </a>
                  <a href="mailto:seu@email.com" className="text-muted-foreground hover:text-accent transition-colors">
                    <Mail className="h-6 w-6" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Seta para rolar */}
          <div
            className={`text-center mt-16 transition-all duration-1000 delay-600 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
          >
            <button
              onClick={() => scrollToSection("sobre")}
              className="text-muted-foreground hover:text-accent transition-colors animate-bounce"
            >
              <ArrowDown className="h-6 w-6 mx-auto" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
