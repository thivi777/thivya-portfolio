import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Mail, Github, Linkedin, Send, MapPin, Phone, CheckCircle } from 'lucide-react'

const Contact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [formStatus, setFormStatus] = useState({ type: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormStatus({ type: '', message: '' })

    // Validation
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setFormStatus({ type: 'error', message: 'Please fill in all fields.' })
      return
    }

    if (!validateEmail(formData.email)) {
      setFormStatus({ type: 'error', message: 'Please enter a valid email address.' })
      return
    }

    setIsSubmitting(true)

    // Simulate form submission (replace with actual backend call)
    setTimeout(() => {
      setFormStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully. I\'ll get back to you soon!',
      })
      setFormData({ name: '', email: '', subject: '', message: '' })
      setIsSubmitting(false)
    }, 1500)
  }

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone',
      value: '(077) 187-6046',
      link: 'tel:+94771876046',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      value: 's.thivya31@gmail.com',
      link: 'mailto:s.thivya31@gmail.com',
      color: 'from-red-500 to-orange-500',
    },
    {
      icon: <Github className="w-6 h-6" />,
      title: 'GitHub',
      value: 'thivi777',
      link: 'https://github.com/thivi777',
      color: 'from-gray-700 to-gray-900',
    },
    {
      icon: <Linkedin className="w-6 h-6" />,
      title: 'LinkedIn',
      value: 'thivya-sathananthan',
      link: 'https://linkedin.com/in/thivya-sathananthan',
      color: 'from-blue-600 to-blue-800',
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
    <section id="contact" className="py-20 gradient-bg">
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
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-lavender-600 to-purple-600 mx-auto rounded-full" />
          <p className="mt-6 text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            variants={itemVariants}
            className="card-gradient p-8 rounded-2xl shadow-xl border border-lavender-200 dark:border-lavender-800"
          >
            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-white dark:bg-gray-800 border border-lavender-300 dark:border-lavender-700 focus:border-lavender-500 dark:focus:border-lavender-500 focus:ring-2 focus:ring-lavender-200 dark:focus:ring-lavender-900 outline-none transition-all duration-300 text-gray-800 dark:text-gray-200"
                  placeholder="John Doe"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Your Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-white dark:bg-gray-800 border border-lavender-300 dark:border-lavender-700 focus:border-lavender-500 dark:focus:border-lavender-500 focus:ring-2 focus:ring-lavender-200 dark:focus:ring-lavender-900 outline-none transition-all duration-300 text-gray-800 dark:text-gray-200"
                  placeholder="john@example.com"
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-white dark:bg-gray-800 border border-lavender-300 dark:border-lavender-700 focus:border-lavender-500 dark:focus:border-lavender-500 focus:ring-2 focus:ring-lavender-200 dark:focus:ring-lavender-900 outline-none transition-all duration-300 text-gray-800 dark:text-gray-200"
                  placeholder="Project Inquiry"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Your Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  className="w-full px-4 py-3 rounded-lg bg-white dark:bg-gray-800 border border-lavender-300 dark:border-lavender-700 focus:border-lavender-500 dark:focus:border-lavender-500 focus:ring-2 focus:ring-lavender-200 dark:focus:ring-lavender-900 outline-none transition-all duration-300 resize-none text-gray-800 dark:text-gray-200"
                  placeholder="Tell me about your project..."
                />
              </div>

              {/* Status Message */}
              {formStatus.message && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-lg flex items-center gap-3 ${
                    formStatus.type === 'success'
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                      : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
                  }`}
                >
                  {formStatus.type === 'success' && <CheckCircle className="w-5 h-5" />}
                  <p className="text-sm">{formStatus.message}</p>
                </motion.div>
              )}

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                whileTap={!isSubmitting ? { scale: 0.98 } : {}}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={20} />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Cards */}
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.link}
                target="_blank"
                rel="noopener noreferrer"
                variants={itemVariants}
                className="block card-gradient p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-lavender-200 dark:border-lavender-800 group"
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${info.color} text-white group-hover:scale-110 transition-transform duration-300`}>
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 dark:text-gray-200 mb-1">
                      {info.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 group-hover:text-lavender-600 dark:group-hover:text-lavender-400 transition-colors duration-300">
                      {info.value}
                    </p>
                  </div>
                </div>
              </motion.a>
            ))}

            {/* Additional Info Card */}
            <motion.div
              variants={itemVariants}
              className="card-gradient p-8 rounded-2xl shadow-xl border border-lavender-200 dark:border-lavender-800"
            >
              <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-4">
                Let's Create Something Amazing!
              </h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                I'm always excited to work on new projects and collaborate with talented individuals. 
                Whether you have a question, a project idea, or just want to connect, feel free to reach out!
              </p>
              <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                <MapPin size={18} className="text-lavender-600 dark:text-lavender-400" />
                <span>Pannagam, Chulipuram, Jaffna, Sri Lanka</span>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Contact
