import { Link } from 'react-router-dom'
import FeatureCard from '../components/FeatureCard'

const Home = () => {
  const features = [
    {
      icon: '💪',
      title: 'Professional Training',
      description: 'Expert trainers to guide you through your fitness journey with personalized workout plans.',
    },
    {
      icon: '🏋️',
      title: 'Modern Equipment',
      description: 'State-of-the-art fitness equipment to help you achieve your goals efficiently.',
    },
    {
      icon: '🥗',
      title: 'Nutrition Guidance',
      description: 'Comprehensive nutrition plans tailored to your fitness goals and dietary preferences.',
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-dark-900 dark:via-dark-800 dark:to-dark-900 py-20 md:py-32 transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Transform Your Body,
              <span className="text-primary-500"> Transform Your Life</span>
            </h1>
            <p className="text-xl text-gray-700 dark:text-gray-300 mb-8">
              Join thousands of members achieving their fitness goals at FitZone. 
              Your journey to a healthier, stronger you starts today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/pricing" className="btn-primary">
                Get Started
              </Link>
              <Link to="/about" className="btn-secondary">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 dark:bg-dark-800 transition-colors duration-300">
        <div className="container mx-auto px-4">
          <h2 className="section-title">Why Choose FitZone?</h2>
          <p className="section-subtitle">
            We provide everything you need to achieve your fitness goals in one place.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-linear-to-r from-primary-600 to-primary-700">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Ready to Start Your Fitness Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join FitZone today and get access to world-class facilities, expert trainers, and a supportive community.
          </p>
          <Link to="/contact" className="btn-secondary bg-white text-primary-600 hover:bg-gray-100 border-white">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home

