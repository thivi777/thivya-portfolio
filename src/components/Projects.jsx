import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Github, ShoppingCart, Sparkles, Heart } from 'lucide-react'

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const projects = [
    {
      title: 'Kailash Kitchen',
      subtitle: 'Full-Stack E-Commerce Platform',
      description: 'A comprehensive spice store featuring complete e-commerce functionality with secure payment integration, real-time inventory management, and an intuitive admin dashboard for business operations.',
      features: [
        'Product catalog with advanced filtering',
        'Shopping cart and checkout system',
        'Stripe payment integration',
        'Order tracking and management',
        'Admin dashboard with analytics',
        'Inventory management system',
        'Email notifications',
        'WhatsApp integration for customer support',
      ],
      technologies: ['Next.js', 'React', 'Node.js', 'Express', 'MongoDB'],
      icon: <ShoppingCart className="w-6 h-6" />,
      gradient: 'from-orange-500 to-red-500',
      demoLink: '#', // Add actual link when available
      githubLink: '#', // Add actual link when available
    },
    {
      title: 'Kailash Fashion',
      subtitle: 'Fashion E-Commerce Website',
      description: 'An elegant fashion e-commerce platform delivering a seamless shopping experience with modern design, intuitive navigation, and responsive layouts across all devices.',
      features: [
        'Modern and responsive design',
        'Product showcase and galleries',
        'Shopping cart functionality',
        'User-friendly interface',
        'Mobile-optimized experience',
      ],
      technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
      icon: <Heart className="w-6 h-6" />,
      gradient: 'from-pink-500 to-purple-500',
      demoLink: '#', // Add actual link when available
      githubLink: '#', // Add actual link when available
    },
    {
      title: 'Sentira Wellness',
      subtitle: 'AI-Powered Wellness Application',
      description: 'An intelligent wellness companion leveraging AI to provide personalized mental health support, emotional analysis, and stress management tools with seamless cross-platform integration.',
      features: [
        'AI-powered emotional analysis',
        'Stress level prediction using machine learning',
        'Personalized wellness reminders',
        'Chrome extension for quick access',
        'Daily mood tracking',
        'Wellness insights and recommendations',
      ],
      technologies: ['MongoDB', 'Express', 'React', 'Node.js', 'AI/ML'],
      icon: <Sparkles className="w-6 h-6" />,
      gradient: 'from-cyan-500 to-blue-500',
      demoLink: '#', // Add actual link when available
      githubLink: '#', // Add actual link when available
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <motion.div
        ref={ref}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-lavender-600 to-purple-600 mx-auto rounded-full" />
          <p className="mt-6 text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            Showcasing real-world applications built with modern technologies
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`card-gradient rounded-2xl shadow-xl overflow-hidden border border-lavender-200 dark:border-lavender-800 hover:shadow-2xl transition-all duration-300 ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
              whileHover={{ y: -5 }}
            >
              <div className="grid lg:grid-cols-2 gap-8 p-8">
                {/* Project Info */}
                <div className="flex flex-col justify-between">
                  <div>
                    {/* Icon and Title */}
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`p-3 rounded-lg bg-gradient-to-r ${project.gradient} text-white`}>
                        {project.icon}
                      </div>
                      <div>
                        <h3 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-200">
                          {project.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-lavender-100 dark:bg-lavender-900/30 text-lavender-700 dark:text-lavender-300 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <motion.a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 btn-primary flex items-center justify-center gap-2"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ExternalLink size={18} />
                      Live Demo
                    </motion.a>
                    <motion.a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 btn-secondary flex items-center justify-center gap-2"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github size={18} />
                      Source Code
                    </motion.a>
                  </div>
                </div>

                {/* Features List */}
                <div className="bg-white/50 dark:bg-gray-800/50 rounded-xl p-6">
                  <h4 className="text-lg font-bold mb-4 text-gray-800 dark:text-gray-200">
                    Key Features
                  </h4>
                  <ul className="space-y-3">
                    {project.features.map((feature, featureIndex) => (
                      <motion.li
                        key={featureIndex}
                        className="flex items-start gap-3 text-gray-700 dark:text-gray-300"
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                        transition={{ delay: index * 0.1 + featureIndex * 0.05 }}
                      >
                        <div className={`mt-1 w-2 h-2 rounded-full bg-gradient-to-r ${project.gradient} flex-shrink-0`} />
                        <span>{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Projects
