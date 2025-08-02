"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar, Building } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"

export function Experience() {
  const experiences = [
    {
      title: "React Native Developer",
      company: "Paigeon",
      location: "Melbourne, Australia (Remote)",
      period: "01/2024 - Present",
      type: "Product Based Company",
      gradient: "from-purple-500 to-blue-500",
      achievements: [
        "Architecture: Building a main application with integrated sub-apps, leveraging shared code to keep it lightweight and efficient.",
        "Components: Creating reusable components with Nx workspace to speed up development and maintain consistency.",
        "Optimization: Using modular design for faster loading and smooth integration within the main super app.",
        "Integration: Built and integrated APIs to enhance functionality and improve user experience.",
        "Implementation: Converted Figma designs into fully functional, pixel-perfect user interfaces.",
        "Testing: Implemented comprehensive testing strategies using Jest and React Testing Library to ensure code quality and reliability.",
        "Payments: Integrated Razorpay for secure transactions and a seamless checkout experience.",
      ],
    },
    {
      title: "Associate Software Developer",
      company: "OpenSense Labs Pvt Ltd",
      location: "New Delhi, India",
      period: "04/2022 - 11/2023",
      type: "IT Service Company",
      gradient: "from-pink-500 to-orange-500",
      achievements: [
        "Development: Built mobile and web applications using React Native, JavaScript, React JS, and Next JS with Redux and Context API for state management.",
        "Collaboration: Worked closely with cross-functional teams including designers, backend developers, and product managers to deliver cohesive solutions.",
        "Payments: Implemented Stripe payment processing for global transactions and subscription management capabilities.",
        "Deployment: Successfully deployed applications to both Apple App Store and Google Play Store following platform guidelines.",
      ],
    },
  ]

  return (
    <section
      id="experience"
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
            Work Experience
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            My professional journey and key achievements in software development
          </p>

          <div className="flex justify-center">
            <Image
              src="/placeholder.svg?height=250&width=400&text=Team+Collaboration"
              alt="Team collaboration"
              width={400}
              height={250}
              className="rounded-lg shadow-lg"
            />
          </div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 to-pink-500 hidden md:block rounded-full"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  {/* Timeline dot */}
                  <div
                    className={`absolute left-6 w-6 h-6 rounded-full border-4 border-background hidden md:block bg-gradient-to-r ${exp.gradient}`}
                  ></div>

                  <Card className="md:ml-16 hover:shadow-xl transition-all duration-300 hover:scale-105 border-0 bg-white/90 backdrop-blur-sm overflow-hidden">
                    <div className={`h-2 bg-gradient-to-r ${exp.gradient}`} />

                    <CardHeader>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                          <CardTitle className="text-xl mb-2 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                            {exp.title}
                          </CardTitle>
                          <div className="flex items-center gap-2 text-muted-foreground mb-2">
                            <Building className="h-4 w-4 text-blue-600" />
                            <span className="font-medium">{exp.company}</span>
                          </div>
                          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4 text-green-600" />
                              {exp.location}
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4 text-purple-600" />
                              {exp.period}
                            </div>
                          </div>
                        </div>
                        <Badge variant="secondary" className={`bg-gradient-to-r ${exp.gradient} text-white border-0`}>
                          {exp.type}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {exp.achievements.map((achievement, achievementIndex) => (
                          <div key={achievementIndex} className="flex items-start gap-3">
                            <div
                              className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 bg-gradient-to-r ${exp.gradient}`}
                            ></div>
                            <p className="text-sm text-muted-foreground leading-relaxed">{achievement}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
