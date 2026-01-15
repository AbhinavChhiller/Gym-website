const PricingCard = ({ name, price, period, features, popular = false }) => {
  return (
    <div className={`card relative ${popular ? 'border-2 border-primary-500 scale-105' : ''}`}>
      {popular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
          Most Popular
        </div>
      )}
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{name}</h3>
      <div className="mb-4">
        <span className="text-4xl font-bold text-primary-500">${price}</span>
        <span className="text-gray-600 dark:text-gray-400">/{period}</span>
      </div>
      <ul className="space-y-3 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <svg className="w-5 h-5 text-primary-500 mr-2 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-gray-700 dark:text-gray-300">{feature}</span>
          </li>
        ))}
      </ul>
      <button className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
        popular
          ? 'bg-primary-600 hover:bg-primary-700 text-white'
          : 'bg-gray-700 dark:bg-dark-700 hover:bg-gray-600 dark:hover:bg-dark-600 text-white'
      }`}>
        Choose Plan
      </button>
    </div>
  )
}

export default PricingCard

