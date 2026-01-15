const TrainerCard = ({ name, specialization, experience, image }) => {
  return (
    <div className="card text-center">
      <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-4xl text-white font-bold">
        {image || name.charAt(0)}
      </div>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{name}</h3>
      <p className="text-primary-500 mb-2">{specialization}</p>
      <p className="text-gray-600 dark:text-gray-400 text-sm">{experience} years of experience</p>
    </div>
  )
}

export default TrainerCard

