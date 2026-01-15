import TrainerCard from '../components/TrainerCard'

const About = () => {
  const featuredTrainers = [
    {
      name: 'Mike Johnson',
      specialization: 'Strength Training',
      experience: 10,
    },
    {
      name: 'Sarah Williams',
      specialization: 'Yoga & Flexibility',
      experience: 8,
    },
    {
      name: 'David Chen',
      specialization: 'CrossFit',
      experience: 12,
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-500 to-primary-700 dark:from-dark-900 dark:via-dark-800 dark:to-dark-900 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              About <span className="text-white dark:text-primary-500">FitZone</span>
            </h1>
            <p className="text-xl text-primary-100 dark:text-gray-300">
              We're more than just a gym. We're a community dedicated to helping you achieve your fitness goals.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white dark:bg-dark-800">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="section-title">Our Mission</h2>
            <div className="space-y-6 text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              <p>
                At FitZone, our mission is to empower individuals to lead healthier, more active lives. 
                We believe that fitness is not just about physical strength, but about building confidence, 
                discipline, and a positive mindset that extends beyond the gym walls.
              </p>
              <p>
                We've created an inclusive environment where everyone, regardless of their fitness level, 
                can feel welcome and supported. Our state-of-the-art facilities, expert trainers, and 
                comprehensive programs are designed to help you reach your goals, whatever they may be.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50 dark:bg-dark-900">
        <div className="container mx-auto px-4">
          <h2 className="section-title">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="card text-center">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Commitment</h3>
              <p className="text-gray-600 dark:text-gray-400">
                We're committed to your success and provide the support you need every step of the way.
              </p>
            </div>
            <div className="card text-center">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Community</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Building a supportive community where members motivate and inspire each other.
              </p>
            </div>
            <div className="card text-center">
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Excellence</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Maintaining the highest standards in facilities, equipment, and training programs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trainers Section */}
      <section className="py-20 bg-white dark:bg-dark-800">
        <div className="container mx-auto px-4">
          <h2 className="section-title">Meet Our Expert Trainers</h2>
          <p className="section-subtitle">
            Our certified trainers bring years of experience and passion to help you succeed.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {featuredTrainers.map((trainer, index) => (
              <TrainerCard key={index} {...trainer} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About

