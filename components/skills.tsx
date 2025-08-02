"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import Image from "next/image"

export function Skills() {
  const skillCategories = [
    {
      title: "Languages & Frameworks",
      color: "from-purple-500 to-purple-600",
      skills: [
        { name: "React Native", level: 95, color: "bg-purple-500" },
        { name: "JavaScript", level: 90, color: "bg-yellow-500" },
        { name: "TypeScript", level: 85, color: "bg-blue-500" },
        { name: "React JS", level: 90, color: "bg-cyan-500" },
        { name: "Next JS", level: 80, color: "bg-gray-800" },
      ],
    },
    {
      title: "State Management & Styling",
      color: "from-blue-500 to-blue-600",
      skills: [
        { name: "Redux", level: 95, color: "bg-purple-600" },
        { name: "HTML", level: 95, color: "bg-orange-500" },
        { name: "CSS", level: 90, color: "bg-blue-600" },
        { name: "Tailwind CSS", level: 95, color: "bg-teal-500" },
        { name: "Material UI", level: 80, color: "bg-blue-500" },
      ],
    },
    {
      title: "Tools & Technologies",
      color: "from-pink-500 to-pink-600",
      skills: [
        { name: "Git", level: 95, color: "bg-orange-600" },
        { name: "JIRA", level: 90, color: "bg-blue-600" },
        { name: "Postman", level: 95, color: "bg-orange-500" },
        { name: "Docker", level: 70, color: "bg-blue-500" },
        { name: "Figma", level: 85, color: "bg-purple-500" },
      ],
    },
  ]

  const additionalSkills = [
    { name: "Ant Design", color: "bg-blue-100 text-blue-700 border-blue-200" },
    { name: "React Testing Library", color: "bg-red-100 text-red-700 border-red-200" },
    { name: "Bitbucket", color: "bg-blue-100 text-blue-700 border-blue-200" },
    { name: "X-Code", color: "bg-gray-100 text-gray-700 border-gray-200" },
    { name: "Android Studio", color: "bg-green-100 text-green-700 border-green-200" },
    { name: "Confluence", color: "bg-blue-100 text-blue-700 border-blue-200" },
    { name: "Prompt Engineering", color: "bg-purple-100 text-purple-700 border-purple-200" },
    { name: "nx", color: "bg-indigo-100 text-indigo-700 border-indigo-200" },
    { name: "npm", color: "bg-red-100 text-red-700 border-red-200" },
  ]

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-white to-pink-50 dark:from-purple-950/10 dark:via-background dark:to-pink-950/10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and proficiency levels
          </p>

          <div className="mt-8 flex justify-center">
            <Image
              src="/placeholder.svg?height=200&width=300&text=Mobile+Development+Illustration"
              alt="Mobile Development"
              width={300}
              height={200}
              className="rounded-lg opacity-80"
            />
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 hover:scale-105 border-0 bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className={`text-lg bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <motion.div
                          className={`h-2 rounded-full ${skill.color}`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: skillIndex * 0.1 }}
                          viewport={{ once: true }}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-xl font-semibold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Additional Technologies
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {additionalSkills.map((skill, index) => (
              <Badge
                key={index}
                variant="outline"
                className={`text-sm py-2 px-4 hover:scale-105 transition-transform ${skill.color}`}
              >
                {skill.name}
              </Badge>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
