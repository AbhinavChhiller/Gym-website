import PricingCard from '../components/PricingCard'

const Pricing = () => {
  const plans = [
    {
      name: 'Basic',
      price: 29,
      period: 'month',
      features: [
        'Access to gym facilities',
        'Free weights & cardio equipment',
        'Locker room access',
        'Basic fitness assessment',
      ],
    },
    {
      name: 'Premium',
      price: 59,
      period: 'month',
      features: [
        'Everything in Basic',
        'Group fitness classes',
        'Personal trainer consultation',
        'Nutrition guidance',
        'Priority booking',
        'Towel service',
      ],
      popular: true,
    },
    {
      name: 'Elite',
      price: 99,
      period: 'month',
      features: [
        'Everything in Premium',
        'Unlimited personal training',
        'Custom meal plans',
        '24/7 gym access',
        'Guest passes (2/month)',
        'Recovery & spa access',
        'Progress tracking app',
      ],
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 via-primary-500 to-primary-700 dark:from-dark-900 dark:via-dark-800 dark:to-dark-900 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Membership <span className="text-white dark:text-primary-500">Plans</span>
            </h1>
            <p className="text-xl text-primary-100 dark:text-gray-300">
              Choose the plan that fits your fitness goals and lifestyle. All plans include access to our world-class facilities.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-white dark:bg-dark-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <PricingCard key={index} {...plan} />
            ))}
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-20 bg-gray-50 dark:bg-dark-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Can I change my plan later?</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Yes! You can upgrade or downgrade your membership plan at any time. Changes will be reflected 
                  in your next billing cycle.
                </p>
              </div>
              <div className="card">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Is there a contract?</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Our Basic and Premium plans are month-to-month with no long-term contract. The Elite plan 
                  offers discounted annual rates for those who prefer to commit.
                </p>
              </div>
              <div className="card">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Do you offer student discounts?</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Yes! Students with valid ID receive 20% off all membership plans. Contact us for more details.
                </p>
              </div>
              <div className="card">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">What payment methods do you accept?</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  We accept all major credit cards, debit cards, and bank transfers. Payments are processed 
                  securely and automatically each month.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Pricing

