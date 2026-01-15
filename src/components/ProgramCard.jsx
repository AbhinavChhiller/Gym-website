const ProgramCard = ({ title, description, duration, difficulty, icon }) => {
  return (
    <div className="card">
      <div className="text-4xl mb-4 text-primary-500">{icon}</div>
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400 mb-4">{description}</p>
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-600 dark:text-gray-500">Duration: {duration}</span>
        <span className={`px-3 py-1 rounded-full ${
          difficulty === 'Beginner' ? 'bg-green-500/20 text-green-400' :
          difficulty === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
          'bg-red-500/20 text-red-400'
        }`}>
          {difficulty}
        </span>
      </div>
    </div>
  )
}

export default ProgramCard

