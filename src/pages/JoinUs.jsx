import Button from '../components/Button'
import Card from '../components/Card'

export default function JoinUs() {
  const benefits = [
    {
      title: 'Learn Cutting-Edge Technologies',
      description: 'Master the latest tools and frameworks in the Apple ecosystem and beyond.',
      icon: '📚',
    },
    {
      title: 'Build Real Projects',
      description: 'Work on meaningful projects that enhance your portfolio and solve real problems.',
      icon: '💼',
    },
    {
      title: 'Network with Peers',
      description: 'Connect with like-minded students and build lasting professional relationships.',
      icon: '🤝',
    },
    {
      title: 'Access Resources',
      description: 'Get access to workshops, mentorship, and exclusive learning materials.',
      icon: '🎯',
    },
    {
      title: 'Career Opportunities',
      description: 'Discover internship and job opportunities through our industry connections.',
      icon: '🚀',
    },
    {
      title: 'Make an Impact',
      description: 'Contribute to projects that make a difference in the university community.',
      icon: '✨',
    },
  ]

  const whatYouLearn = [
    'iOS and macOS app development with Swift and SwiftUI',
    'Web development with modern frameworks and tools',
    'Machine Learning and AI fundamentals',
    'Android app development with Kotlin',
    'UI/UX design principles and best practices',
    'Social media strategy and graphic design',
    'Collaborative development and version control',
    'Project management and agile methodologies',
  ]

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6">
          Join Apple Developers' Group
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-10 max-w-3xl mx-auto">
          Start your journey in Apple development and become part of an innovative community
        </p>
        <Button
          href="https://forms.gle/placeholder"
          size="lg"
          className="mb-8"
        >
          Apply Now
        </Button>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Applications open year-round. We review submissions on a rolling basis.
        </p>
      </section>

      {/* Benefits Section */}
      <section className="bg-gray-100 dark:bg-gray-800/50 py-20 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white text-center mb-12">Why Join Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="p-6">
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{benefit.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What You Learn Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white text-center mb-12">What You'll Learn</h2>
          <Card className="p-8">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {whatYouLearn.map((item, index) => (
                <li key={index} className="flex items-start">
                  <svg
                    className="w-6 h-6 text-gray-900 dark:text-white mr-3 mt-0.5 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-gray-700 dark:text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      {/* How Domains Work Section */}
      <section className="bg-gray-100 dark:bg-gray-800/50 py-20 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white text-center mb-12">How Domains Work</h2>
          <Card className="p-8">
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
              When you join Apple Developers' Group, you'll have the opportunity to join one or more of our five specialized domains:
            </p>
            <div className="space-y-4 mb-6">
              <div className="flex items-start">
                <span className="text-2xl mr-4">🌐</span>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Web Development</h3>
                  <p className="text-gray-600 dark:text-gray-400">Build modern web applications and learn full-stack development.</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-2xl mr-4">🤖</span>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Machine Learning</h3>
                  <p className="text-gray-600 dark:text-gray-400">Explore AI and ML, from data science to model deployment.</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-2xl mr-4">📱</span>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Android App Development</h3>
                  <p className="text-gray-600 dark:text-gray-400">Create powerful Android apps with Kotlin and modern practices.</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-2xl mr-4">🍎</span>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">iOS App Development</h3>
                  <p className="text-gray-600 dark:text-gray-400">Build elegant iOS apps using Swift and SwiftUI.</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-2xl mr-4">🎨</span>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">SMGD (Social Media & Graphic Design)</h3>
                  <p className="text-gray-600 dark:text-gray-400">Create stunning visuals and manage social media presence.</p>
                </div>
              </div>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              Each domain has its own projects, workshops, and mentors. You can explore multiple domains or focus deeply on one that interests you most.
            </p>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Ready to Join?</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-10">
            Take the first step towards building amazing projects and advancing your career
          </p>
          <Button
            href="https://forms.gle/placeholder"
            size="lg"
          >
            Apply Now
          </Button>
        </div>
      </section>
    </div>
  )
}
