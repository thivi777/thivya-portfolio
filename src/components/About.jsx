import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code2, Heart, Lightbulb, Target } from 'lucide-react'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  const highlights = [
    {
      icon: <Code2 className="w-8 h-8" />,
      title: 'Full-Stack Development',
      description: 'Building end-to-end web applications with modern technologies',
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'User-Centric Design',
      description: 'Creating responsive and intuitive user experiences',
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Problem Solving',
      description: 'Turning complex challenges into elegant solutions',
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Career Goal',
      description: 'Aspiring to become a professional Software Engineer',
    },
  ]

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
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
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-lavender-600 to-purple-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div variants={itemVariants} className="space-y-6">
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              I'm a passionate <span className="font-semibold text-lavender-600 dark:text-lavender-400">computer science student</span> and aspiring{' '}
              <span className="font-semibold text-purple-600 dark:text-purple-400">full-stack developer</span> with a strong interest in web development, 
              software engineering, and modern technologies.
            </p>
            
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              I enjoy building <span className="font-semibold">responsive, user-friendly applications</span> that solve real problems, 
              including e-commerce platforms, AI-powered applications, and interactive websites. 
              Every project is an opportunity to learn something new and push the boundaries of what's possible with code.
            </p>
            
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              I'm always learning and sharpening my <span className="font-semibold text-pink-600 dark:text-pink-400">problem-solving skills</span>, 
              staying up-to-date with the latest technologies and best practices in web development. 
              My goal is to become a professional Software Engineer and contribute to meaningful projects that make a difference.
            </p>
          </motion.div>

          {/* Highlights Grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-2 gap-6"
          >
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="card-gradient p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-lavender-200 dark:border-lavender-800"
                whileHover={{ y: -5 }}
              >
                <div className="text-lavender-600 dark:text-lavender-400 mb-4">
                  {highlight.icon}
                </div>
                <h3 className="font-bold text-lg mb-2 text-gray-800 dark:text-gray-200">
                  {highlight.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {highlight.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

export default About
