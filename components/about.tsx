"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Smartphone, Globe, Users } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"

export function About() {
  const highlights = [
    {
      icon: <Code className="h-6 w-6" />,
      title: "3+ Years Experience",
      description: "Specialized in Mobile and Web development with modern technologies",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: <Smartphone className="h-6 w-6" />,
      title: "Mobile First",
      description: "Expert in building cross-platform mobile applications",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Full Stack",
      description: "Proficient in both frontend and backend development",
      color: "from-pink-500 to-pink-600",
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Team Player",
      description: "Strong collaboration and communication skills",
      color: "from-green-500 to-green-600",
    },
  ]

  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 dark:from-purple-950/20 dark:via-blue-950/20 dark:to-pink-950/20"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Passionate developer with a strong foundation in mobile and web technologies
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="relative mb-8">
              <Image
                src="/placeholder.svg?height=300&width=500&text=Modern+Coding+Workspace"
                alt="Coding workspace"
                width={500}
                height={300}
                className="rounded-lg shadow-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg" />
            </div>

            <h3 className="text-2xl font-semibold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              My Journey
            </h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                I'm a dedicated Mobile/Web Developer with over 3 years of experience in creating high-quality mobile and
                web applications. My journey began with a strong foundation in Electronics and Communication
                Engineering, which gave me a unique perspective on problem-solving and technical innovation.
              </p>
              <p>
                Throughout my career, I've worked with both product-based and service-based companies, gaining valuable
                experience in different development environments. I specialize in React Native, JavaScript, TypeScript,
                and modern web technologies like React JS and Next JS.
              </p>
              <p>
                I'm passionate about creating user-friendly applications that solve real-world problems. My approach
                combines technical expertise with a deep understanding of user experience, ensuring that every
                application I build is both functional and delightful to use.
              </p>
            </div>

            <div className="mt-6">
              <h4 className="font-semibold mb-3">What I Bring:</h4>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-purple-100 text-purple-700 border-purple-200">
                  Problem Solving
                </Badge>
                <Badge variant="secondary" className="bg-blue-100 text-blue-700 border-blue-200">
                  Team Collaboration
                </Badge>
                <Badge variant="secondary" className="bg-pink-100 text-pink-700 border-pink-200">
                  Agile Development
                </Badge>
                <Badge variant="secondary" className="bg-green-100 text-green-700 border-green-200">
                  Code Quality
                </Badge>
                <Badge variant="secondary" className="bg-orange-100 text-orange-700 border-orange-200">
                  Performance Optimization
                </Badge>
                <Badge variant="secondary" className="bg-indigo-100 text-indigo-700 border-indigo-200">
                  UI/UX Focus
                </Badge>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {highlights.map((item, index) => (
              <Card
                key={index}
                className="p-6 hover:shadow-lg transition-all duration-300 hover:scale-105 border-0 bg-white/80 backdrop-blur-sm"
              >
                <CardContent className="p-0">
                  <div
                    className={`text-white mb-3 w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-r ${item.color}`}
                  >
                    {item.icon}
                  </div>
                  <h4 className="font-semibold mb-2">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
