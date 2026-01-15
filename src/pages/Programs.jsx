import { Link } from 'react-router-dom'
import ProgramCard from '../components/ProgramCard'

const Programs = () => {
  const programs = [
    {
      title: 'Strength Training',
      description: 'Build muscle mass and increase your overall strength with our comprehensive strength training program. Perfect for beginners and advanced lifters.',
      duration: '12 weeks',
      difficulty: 'Intermediate',
      icon: '💪',
    },
    {
      title: 'Cardio Blast',
      description: 'High-intensity cardio workouts designed to burn calories, improve cardiovascular health, and boost your endurance levels.',
      duration: '8 weeks',
      difficulty: 'Beginner',
      icon: '🏃',
    },
    {
      title: 'Yoga & Flexibility',
      description: 'Improve flexibility, balance, and mental well-being with our yoga classes. Suitable for all levels, from beginners to advanced practitioners.',
      duration: 'Ongoing',
      difficulty: 'Beginner',
      icon: '🧘',
    },
    {
      title: 'CrossFit',
      description: 'Intense functional fitness workouts that combine strength training, cardio, and gymnastics. Push your limits and achieve peak performance.',
      duration: '16 weeks',
      difficulty: 'Advanced',
      icon: '🔥',
    },
    {
      title: 'Weight Loss',
      description: 'Structured program combining cardio, strength training, and nutrition guidance to help you achieve sustainable weight loss.',
      duration: '12 weeks',
      difficulty: 'Beginner',
      icon: '⚖️',
    },
    {
      title: 'Bodybuilding',
      description: 'Advanced training program for serious bodybuilders. Focus on muscle hypertrophy, symmetry, and competition preparation.',
      duration: '20 weeks',
      difficulty: 'Advanced',
      icon: '🏆',
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-500 to-primary-700 dark:from-dark-900 dark:via-dark-800 dark:to-dark-900 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Our <span className="text-white dark:text-primary-500">Programs</span>
            </h1>
            <p className="text-xl text-primary-100 dark:text-gray-300">
              Choose from a variety of programs designed to meet your fitness goals and experience level.
            </p>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 bg-white dark:bg-dark-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <ProgramCard key={index} {...program} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50 dark:bg-dark-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Not Sure Which Program is Right for You?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            Our trainers can help you choose the perfect program based on your goals, fitness level, and schedule.
          </p>
          <Link to="/contact" className="btn-primary">
            Get a Free Consultation
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Programs

