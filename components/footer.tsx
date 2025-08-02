"use client"

import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, Heart } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              Pooja Kumari
            </h3>
            <p className="text-muted-foreground mb-4">
              React Native Developer passionate about creating high-quality mobile and web applications.
            </p>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => window.open("https://www.linkedin.com/in/pooja-kumari04", "_blank")}
              >
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => window.open("https://github.com/poojakumari", "_blank")}>
                <Github className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => window.open("mailto:poojakumari.ec2021@gmail.com", "_blank")}
              >
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              {[
                { href: "#about", label: "About" },
                { href: "#skills", label: "Skills" },
                { href: "#experience", label: "Experience" },
                { href: "#projects", label: "Projects" },
                { href: "#contact", label: "Contact" },
              ].map((link) => (
                <button
                  key={link.href}
                  onClick={() => {
                    const element = document.querySelector(link.href)
                    element?.scrollIntoView({ behavior: "smooth" })
                  }}
                  className="block text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Get In Touch</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>New Delhi, India</p>
              <p>poojakumari.ec2021@gmail.com</p>
              <p>8521610724</p>
            </div>
            <Button
              className="mt-4"
              onClick={() => {
                const element = document.querySelector("#contact")
                element?.scrollIntoView({ behavior: "smooth" })
              }}
            >
              Let's Work Together
            </Button>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm flex items-center justify-center gap-1">
            © {currentYear} Pooja Kumari. Made with <Heart className="h-4 w-4 text-red-500" /> using Next.js
          </p>
        </div>
      </div>
    </footer>
  )
}
