import TrainerCard from '../components/TrainerCard'

const Trainers = () => {
  const trainers = [
    {
      name: 'Mike Johnson',
      specialization: 'Strength Training & Bodybuilding',
      experience: 10,
    },
    {
      name: 'Sarah Williams',
      specialization: 'Yoga & Flexibility',
      experience: 8,
    },
    {
      name: 'David Chen',
      specialization: 'CrossFit & Functional Training',
      experience: 12,
    },
    {
      name: 'Emily Rodriguez',
      specialization: 'Cardio & Weight Loss',
      experience: 7,
    },
    {
      name: 'James Wilson',
      specialization: 'Powerlifting',
      experience: 15,
    },
    {
      name: 'Lisa Anderson',
      specialization: 'Pilates & Core Strength',
      experience: 9,
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-500 to-primary-700 dark:from-dark-900 dark:via-dark-800 dark:to-dark-900 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Our <span className="text-white dark:text-primary-500">Trainers</span>
            </h1>
            <p className="text-xl text-primary-100 dark:text-gray-300">
              Meet our team of certified fitness professionals dedicated to helping you achieve your goals.
            </p>
          </div>
        </div>
      </section>

      {/* Trainers Grid */}
      <section className="py-20 bg-white dark:bg-dark-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainers.map((trainer, index) => (
              <TrainerCard key={index} {...trainer} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Trainers */}
      <section className="py-20 bg-gray-50 dark:bg-dark-900">
        <div className="container mx-auto px-4">
          <h2 className="section-title">Why Work With Our Trainers?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="card">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Certified Professionals</h3>
              <p className="text-gray-600 dark:text-gray-400">
                All our trainers hold nationally recognized certifications and continuously update their knowledge 
                with the latest fitness science and techniques.
              </p>
            </div>
            <div className="card">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Personalized Approach</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Each trainer takes time to understand your goals, limitations, and preferences to create 
                a customized workout plan just for you.
              </p>
            </div>
            <div className="card">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Motivation & Support</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Our trainers are not just instructors—they're your partners in fitness, providing motivation, 
                accountability, and support throughout your journey.
              </p>
            </div>
            <div className="card">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Proven Results</h3>
              <p className="text-gray-600 dark:text-gray-400">
                With years of experience and hundreds of success stories, our trainers have the expertise 
                to help you achieve real, lasting results.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Trainers

