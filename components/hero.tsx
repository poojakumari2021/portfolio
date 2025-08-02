"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Github, Linkedin, Mail, MapPin, Phone, ArrowDown } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"
import  profilePhoto from '../public/images/ profile-photo.jpg'

export function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={profilePhoto}
          alt="Hero background"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-pink-500/10" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <div className="w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-2xl">
              <Image
                src={profilePhoto}
                alt="Pooja Kumari - Mobile/Web Developer"
                width={160}
                height={160}
                className="object-cover w-full h-full"
                priority
              />
            </div>
            <Badge
              variant="secondary"
              className="mb-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0"
            >
              Available for Remote/Hybrid Work
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
          >
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              Pooja Kumari
            </span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl sm:text-2xl text-muted-foreground mb-6"
          >
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-semibold">
              Mobile/Web Developer
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            Mobile/Web Developer with 3+ years of expertise, skilled in building high-quality applications with
            JavaScript, TypeScript, React Native, React JS, and Next JS. Strong problem-solver and team player, staying
            current with modern workflows and industry trends.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4 mb-8"
          >
            <div className="flex items-center gap-2 text-muted-foreground bg-white/80 backdrop-blur-sm px-3 py-2 rounded-full">
              <MapPin className="h-4 w-4 text-purple-600" />
              New Delhi, India
            </div>
            <div className="flex items-center gap-2 text-muted-foreground bg-white/80 backdrop-blur-sm px-3 py-2 rounded-full">
              <Phone className="h-4 w-4 text-blue-600" />
              8521610724
            </div>
            <div className="flex items-center gap-2 text-muted-foreground bg-white/80 backdrop-blur-sm px-3 py-2 rounded-full">
              <Mail className="h-4 w-4 text-pink-600" />
              poojakumari.ec2021@gmail.com
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            <Button
              onClick={() => scrollToSection("#contact")}
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              Get In Touch
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => scrollToSection("#projects")}
              className="border-purple-300 text-purple-700 hover:bg-purple-50"
            >
              View My Work
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={() => window.open("https://www.linkedin.com/in/pooja-kumari04", "_blank")}
              className="text-blue-600 hover:bg-blue-50"
            >
              <Linkedin className="h-5 w-5 mr-2" />
              LinkedIn
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={() => window.open("https://github.com/poojakumari", "_blank")}
              className="text-gray-700 hover:bg-gray-50"
            >
              <Github className="h-5 w-5 mr-2" />
              GitHub
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="animate-bounce"
          >
            <Button
              variant="ghost"
              size="sm"
              onClick={() => scrollToSection("#about")}
              className="rounded-full text-purple-600 hover:bg-purple-50"
            >
              <ArrowDown className="h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
