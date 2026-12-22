import { motion } from 'framer-motion'
import { Heart, ArrowUp } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold gradient-text mb-4">
              Thivya Sathananthan
            </h3>
            <p className="text-gray-400">
              Computer Science Student & Full-Stack Developer passionate about creating 
              beautiful and functional web applications.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Skills', 'Projects', 'Education', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-400 hover:text-lavender-400 transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Connect</h4>
            <div className="space-y-2">
              <a
                href="mailto:s.thivya31@gmail.com"
                className="block text-gray-400 hover:text-lavender-400 transition-colors duration-300"
              >
                s.thivya31@gmail.com
              </a>
              <a
                href="https://github.com/thivi777"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-400 hover:text-lavender-400 transition-colors duration-300"
              >
                GitHub: thivi777
              </a>
              <a
                href="https://linkedin.com/in/thivya-sathananthan"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-400 hover:text-lavender-400 transition-colors duration-300"
              >
                LinkedIn: thivya-sathananthan
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm flex items-center gap-2">
              © {new Date().getFullYear()} Thivya Sathananthan. Made with{' '}
              <Heart size={16} className="text-red-500 fill-current animate-pulse" />
            </p>

            {/* Back to Top */}
            <motion.button
              onClick={scrollToTop}
              className="p-3 rounded-full bg-gradient-to-r from-lavender-600 to-purple-600 text-white hover:shadow-lg transition-shadow duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Scroll to top"
            >
              <ArrowUp size={20} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
