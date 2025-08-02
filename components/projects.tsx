"use client"
import { Smartphone, TrendingUp, Users, ShoppingCart } from "lucide-react"

export function Projects() {
  const projects = [
    {
      title: "Edredo App",
      description:
        "Translated design specifications provided in Figma into a fully functional and aesthetically pleasing user interface. Integrated APIs seamlessly into the application, enhancing its functionality and user experience.",
      icon: <Smartphone className="h-6 w-6" />,
      image:
        "https://play-lh.googleusercontent.com/8ddL1kuoNUB5vUvgDVjYY5DWHQ8p9rAmORbGjHzjN2pM8Nkpz9pQDn7n8v8FjOQqVhM=w240-h480-rw",
      link: "https://play.google.com/store/search?q=Edredo&c=apps&hl=en",
      technologies: ["React Native", "JavaScript", "Figma", "API Integration"],
      achievements: [
        "Pixel-perfect UI implementation from Figma designs",
        "Seamless API integration for enhanced functionality",
      ],
      gradient: "from-purple-500 to-blue-500",
    },
    {
      title: "Tana Yami App",
      description:
        "Designed and implemented a feature-rich mobile app to boost customer engagement with personalized content and interactive interfaces. Worked with UX/UI designers to deliver a user-friendly design aligned with brand guidelines.",
      icon: <Users className="h-6 w-6" />,
      image: "https://play-lh.googleusercontent.com/proxy/tana-yami-app-icon",
      link: "https://play.google.com/store/apps/details?id=com.pro.tanayami40799tm&pcampaignid=web_share&pli=1",
      technologies: ["React Native", "UX/UI Design", "Google Play Store"],
      achievements: [
        "Feature-rich mobile app with personalized content",
        "Streamlined issue resolution workflows with QA",
        "Successful Google Play Store deployment",
      ],
      gradient: "from-pink-500 to-orange-500",
    },
    {
      title: "Songlap Dr. Rajdeep Roy App",
      description:
        "Improved app performance by 30% through optimizing code and effectively utilizing React Native frameworks. Independently managed the deployment of the application on the Google Play Store.",
      icon: <TrendingUp className="h-6 w-6" />,
      image: "https://play-lh.googleusercontent.com/proxy/doctor-app-icon",
      link: "https://play.google.com/store/apps/details?id=com.pro.drrajdeeproy28993tm&pcampaignid=web_share&pli=1",
      technologies: ["React Native", "Performance Optimization", "Google Play Store"],
      achievements: [
        "30% performance improvement through code optimization",
        "Independent Google Play Store deployment management",
      ],
      gradient: "from-green-500 to-teal-500",
    },
    {
      title: "Rawcult B2B Ecommerce App",
      description:
        "Enhanced UI/UX with responsive designs and secure Gmail authentication using Node.js. Designed B2B shopping app features for product details, images, pricing, and a robust approval system.",
      icon: <ShoppingCart className="h-6 w-6" />,
      image: "https://play-lh.googleusercontent.com/proxy/rawcult-app-icon",
      link: "https://play.google.com/store/apps/details?id=com.rawcult.b2b",
      technologies: ["React Native", "Node.js", "Gmail Authentication", "UI/UX Design"],
      achievements: [
        "Enhanced UI/UX with responsive designs",
        "Secure Gmail authentication implemented",
        "Designed B2B shopping app features",
      ],
      gradient: "from-yellow-500 to-yellow-700",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project, index) => (
        <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className={`h-48 bg-gradient-to-r ${project.gradient}`}>
            <img src={project.image || "/placeholder.svg"} alt={project.title} className="w-full h-full object-cover" />
          </div>
          <div className="p-4">
            <div className="flex items-center mb-2">
              {project.icon}
              <h3 className="ml-2 text-lg font-semibold">{project.title}</h3>
            </div>
            <p className="text-gray-600 mb-4">{project.description}</p>
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-gray-700">Technologies:</h4>
              <ul className="list-disc list-inside text-sm text-gray-600">
                {project.technologies.map((tech, index) => (
                  <li key={index}>{tech}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-700">Achievements:</h4>
              <ul className="list-disc list-inside text-sm text-gray-600">
                {project.achievements.map((achievement, index) => (
                  <li key={index}>{achievement}</li>
                ))}
              </ul>
            </div>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded text-center"
            >
              Learn More
            </a>
          </div>
        </div>
      ))}
    </div>
  )
}
