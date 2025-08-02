"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Calendar, MapPin } from "lucide-react"
import { motion } from "framer-motion"

export function Education() {
  return (
    <section id="education" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Education</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My academic background and foundation in engineering
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="text-primary">
                    <GraduationCap className="h-8 w-8" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2">Electronics and Communication Engineering</CardTitle>
                    <h3 className="text-lg font-semibold text-muted-foreground mb-3">
                      Madhav Institute of Technology and Science
                    </h3>
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        08/2018 - 05/2022
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        India
                      </div>
                    </div>
                  </div>
                  <Badge variant="secondary">Bachelor's Degree</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Completed Bachelor's degree in Electronics and Communication Engineering, which provided a strong
                    foundation in problem-solving, analytical thinking, and technical innovation. This background has
                    been instrumental in my transition to software development and understanding of complex systems.
                  </p>

                  <div>
                    <h4 className="font-semibold mb-2">Key Areas of Study:</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">Digital Systems</Badge>
                      <Badge variant="outline">Programming</Badge>
                      <Badge variant="outline">Signal Processing</Badge>
                      <Badge variant="outline">Mathematics</Badge>
                      <Badge variant="outline">Problem Solving</Badge>
                      <Badge variant="outline">System Design</Badge>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Skills Developed:</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        Strong analytical and problem-solving abilities
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        Mathematical foundation for algorithm development
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        Understanding of digital systems and logic design
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        Project management and teamwork experience
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
