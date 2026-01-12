import Card from '../components/Card'

export default function MeetTheTeam() {
  const teamCategories = [
    {
      title: 'Board',
      description: 'Leading the club with vision and strategy',
      slots: 10,
    },
    {
      title: 'Managing Committee',
      description: 'Overseeing day-to-day operations and initiatives',
      slots: 4,
    },
    {
      title: 'Working Committee',
      description: 'Executing projects and supporting club activities',
      slots: 6,
    },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">Meet the Team</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Our passionate team of students dedicated to advancing Apple development on campus
        </p>
      </div>

      {teamCategories.map((category, categoryIndex) => (
        <div key={categoryIndex} className="mb-20">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{category.title}</h2>
            <p className="text-gray-600 dark:text-gray-400">{category.description}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: category.slots }).map((_, index) => (
              <Card key={index} className="p-8 text-center">
                <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center transition-colors duration-300">
                  <svg
                    className="w-12 h-12 text-gray-400 dark:text-gray-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <div className="text-gray-400 dark:text-gray-500 font-medium">Coming Soon</div>
                <div className="text-gray-300 dark:text-gray-600 text-sm mt-2">Member Slot</div>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
