const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="card text-center">
      <div className="text-5xl mb-4 text-primary-500">{icon}</div>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  )
}

export default FeatureCard

