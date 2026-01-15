import { Link } from 'react-router-dom'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-50 dark:bg-dark-800 border-t border-gray-200 dark:border-dark-700 mt-auto transition-colors duration-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold text-primary-500 mb-4">FitZone</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Your journey to fitness starts here. Transform your body, transform your life.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gray-900 dark:text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-600 dark:text-gray-400 hover:text-primary-500 transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-600 dark:text-gray-400 hover:text-primary-500 transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/programs" className="text-gray-600 dark:text-gray-400 hover:text-primary-500 transition-colors text-sm">
                  Programs
                </Link>
              </li>
              <li>
                <Link to="/trainers" className="text-gray-600 dark:text-gray-400 hover:text-primary-500 transition-colors text-sm">
                  Trainers
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-gray-900 dark:text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/programs" className="text-gray-600 dark:text-gray-400 hover:text-primary-500 transition-colors text-sm">
                  Strength Training
                </Link>
              </li>
              <li>
                <Link to="/programs" className="text-gray-600 dark:text-gray-400 hover:text-primary-500 transition-colors text-sm">
                  Cardio Programs
                </Link>
              </li>
              <li>
                <Link to="/programs" className="text-gray-600 dark:text-gray-400 hover:text-primary-500 transition-colors text-sm">
                  Yoga Classes
                </Link>
              </li>
              <li>
                <Link to="/programs" className="text-gray-600 dark:text-gray-400 hover:text-primary-500 transition-colors text-sm">
                  CrossFit
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-gray-900 dark:text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400 text-sm">
              <li>123 Fitness Street</li>
              <li>City, State 12345</li>
              <li>Phone: (555) 123-4567</li>
              <li>Email: info@fitzone.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-dark-700 mt-8 pt-8 text-center text-gray-600 dark:text-gray-400 text-sm">
          <p>&copy; {currentYear} FitZone. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

