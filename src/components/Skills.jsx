import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code, Server, Database, Wrench, Download } from 'lucide-react'

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const skillCategories = [
    {
      title: 'Frontend',
      icon: <Code className="w-6 h-6" />,
      skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive UI'],
      color: 'from-lavender-500 to-purple-500',
    },
    {
      title: 'Backend',
      icon: <Server className="w-6 h-6" />,
      skills: ['Node.js', 'Express.js', 'REST APIs', 'Secure Data Handling'],
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Database',
      icon: <Database className="w-6 h-6" />,
      skills: ['MongoDB', 'MySQL', 'Data Modeling'],
      color: 'from-pink-500 to-lavender-500',
    },
    {
      title: 'Tools',
      icon: <Wrench className="w-6 h-6" />,
      skills: ['Git', 'GitHub', 'Figma', 'Postman', 'Docker', 'Canva', 'Google Workspace'],
      color: 'from-lavender-600 to-purple-600',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="skills" className="py-20 gradient-bg">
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
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-lavender-600 to-purple-600 mx-auto rounded-full" />
          <p className="mt-6 text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable web applications
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              variants={itemVariants}
              className="card-gradient p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-lavender-200 dark:border-lavender-800"
              whileHover={{ y: -10, scale: 1.02 }}
            >
              {/* Category Header */}
              <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${category.color} text-white mb-6`}>
                {category.icon}
              </div>
              <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-200">
                {category.title}
              </h3>

              {/* Skills List */}
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    className="flex items-center gap-3 group"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                  >
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color} group-hover:scale-150 transition-transform duration-300`} />
                    <span className="text-gray-700 dark:text-gray-300 group-hover:text-lavender-600 dark:group-hover:text-lavender-400 transition-colors duration-300 font-medium">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          variants={itemVariants}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 dark:text-gray-400 italic">
            Continuously learning and exploring new technologies to stay at the forefront of web development
          </p>
          <motion.a
            href="/cv.pdf"
            download
            className="btn-primary inline-flex items-center gap-2 mt-6"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Download CV
            <Download size={20} />
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Skills
