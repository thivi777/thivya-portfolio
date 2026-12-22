import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Award, Database, Sparkles, Trophy, CheckCircle } from 'lucide-react'

const Certifications = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const certifications = [
    {
      icon: <Database className="w-8 h-8" />,
      title: 'MongoDB University Certification',
      issuer: 'MongoDB University',
      date: '2024',
      description: 'Comprehensive certification in MongoDB database design, administration, and best practices.',
      skills: ['MongoDB', 'Database Design', 'Query Optimization', 'Data Modeling'],
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Prompt Engineering Certification',
      issuer: 'Coursera',
      date: 'Completed',
      description: 'Advanced certification in AI prompt engineering and working with large language models.',
      skills: ['AI/ML', 'Prompt Engineering', 'LLM Integration', 'GPT Models'],
      color: 'from-lavender-500 to-purple-500',
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: 'Diploma in English',
      issuer: 'Academy of Literature & Communication Skills',
      date: 'Completed',
      description: 'Advanced proficiency in the English language and professional communication.',
      skills: ['English', 'Communication', 'Presentation', 'Writing'],
      color: 'from-purple-500 to-pink-500',
    },
  ]

  const achievements = [
    'Prime Minister Award - Girl Guide (SLGGA)',
    'Winner - English Day Competition',
    'Public Speaking Training - American Corner Jaffna',
    'MongoDB University Certification',
    'Prompt Engineering Certification - Coursera',
    'Diploma in English - Academy of Literature & Communication Skills',
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="certifications" className="py-20 bg-white dark:bg-gray-900">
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
            Certifications & <span className="gradient-text">Achievements</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-lavender-600 to-purple-600 mx-auto rounded-full" />
          <p className="mt-6 text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            Professional certifications and notable achievements in my development journey
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="card-gradient p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-lavender-200 dark:border-lavender-800"
              whileHover={{ y: -10, scale: 1.02 }}
            >
              {/* Icon */}
              <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${cert.color} text-white mb-6 shadow-lg`}>
                {cert.icon}
              </div>

              {/* Title and Info */}
              <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                {cert.title}
              </h3>
              <p className="text-sm text-lavender-600 dark:text-lavender-400 font-medium mb-1">
                {cert.issuer}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400 mb-4">
                {cert.date}
              </p>

              {/* Description */}
              <p className="text-gray-700 dark:text-gray-300 text-sm mb-4 leading-relaxed">
                {cert.description}
              </p>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {cert.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1 bg-lavender-100 dark:bg-lavender-900/30 text-lavender-700 dark:text-lavender-300 rounded-full text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievements Section */}
        <motion.div
          variants={containerVariants}
          className="card-gradient p-8 md:p-12 rounded-2xl shadow-xl border border-lavender-200 dark:border-lavender-800"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 rounded-lg bg-gradient-to-r from-lavender-600 to-purple-600 text-white">
              <Award className="w-8 h-8" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-200">
              Key Achievements
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex items-start gap-4 group"
              >
                <CheckCircle className="w-6 h-6 text-green-500 dark:text-green-400 flex-shrink-0 mt-1 group-hover:scale-110 transition-transform duration-300" />
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {achievement}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          variants={itemVariants}
          className="mt-12 text-center"
        >
          <p className="text-gray-600 dark:text-gray-400 italic mb-6">
            Continuously pursuing new certifications and expanding my skill set
          </p>
          <motion.a
            href="#contact"
            className="btn-primary inline-flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Let's Work Together
            <Award size={20} />
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Certifications
