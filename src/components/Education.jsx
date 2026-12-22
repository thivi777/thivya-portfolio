import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, BookOpen, Award } from 'lucide-react'

const Education = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const educationData = [
    {
      icon: <GraduationCap className="w-6 h-6" />,
      title: 'Computer Science Student',
      institution: 'University/College Name',
      period: '2020 - Present',
      description: 'Pursuing a degree in Computer Science with focus on software engineering, algorithms, and web technologies.',
      highlights: [
        'Software Engineering & Design Patterns',
        'Data Structures & Algorithms',
        'Web Development & Technologies',
        'Database Management Systems',
      ],
      color: 'from-lavender-500 to-purple-500',
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: 'Full-Stack Development Training',
      institution: 'Professional Development',
      period: '2023 - Present',
      description: 'Intensive training in modern full-stack development, focusing on MERN stack and industry best practices.',
      highlights: [
        'React & Next.js Development',
        'Node.js & Express Backend',
        'MongoDB & Database Design',
        'RESTful API Development',
      ],
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: 'IT Qualifications',
      institution: 'Various Certifications',
      period: '2021 - Present',
      description: 'Completed various IT certifications and professional development courses to enhance technical skills.',
      highlights: [
        'MongoDB University Certification',
        'Web Development Fundamentals',
        'Software Development Practices',
        'Cloud Computing Basics',
      ],
      color: 'from-pink-500 to-lavender-500',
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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="education" className="py-20 gradient-bg">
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
            Education & <span className="gradient-text">Training</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-lavender-600 to-purple-600 mx-auto rounded-full" />
          <p className="mt-6 text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            My academic journey and professional development path
          </p>
        </motion.div>

        {/* Education Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-lavender-500 via-purple-500 to-pink-500 rounded-full" />

          <div className="space-y-12">
            {educationData.map((edu, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`flex flex-col md:flex-row gap-8 items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Content Card */}
                <div className="w-full md:w-5/12">
                  <motion.div
                    className="card-gradient p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-lavender-200 dark:border-lavender-800"
                    whileHover={{ y: -5, scale: 1.02 }}
                  >
                    {/* Header */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`p-3 rounded-lg bg-gradient-to-r ${edu.color} text-white flex-shrink-0`}>
                        {edu.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-gray-200 mb-1">
                          {edu.title}
                        </h3>
                        <p className="text-lavender-600 dark:text-lavender-400 font-medium">
                          {edu.institution}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {edu.period}
                        </p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                      {edu.description}
                    </p>

                    {/* Highlights */}
                    <div className="space-y-2">
                      {edu.highlights.map((highlight, highlightIndex) => (
                        <div
                          key={highlightIndex}
                          className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300"
                        >
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${edu.color}`} />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Timeline Node */}
                <div className="hidden md:flex w-2/12 justify-center">
                  <motion.div
                    className={`w-6 h-6 rounded-full bg-gradient-to-r ${edu.color} border-4 border-white dark:border-gray-900 shadow-lg z-10`}
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.4 }}
                  />
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Additional Note */}
        <motion.div
          variants={itemVariants}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 dark:text-gray-400 italic">
            Committed to continuous learning and professional growth in the ever-evolving field of technology
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Education
