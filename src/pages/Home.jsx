import { Link } from 'react-router-dom'
import Button from '../components/Button'
import Card from '../components/Card'
import { upcomingEvents } from '../data/events'
import { domains } from '../data/domains'

export default function Home() {
  const highlights = [
    {
      title: 'Workshops',
      description: 'Learn new skills through hands-on workshops led by industry experts and experienced members.',
      icon: '🎓',
    },
    {
      title: 'Hackathons',
      description: 'Participate in exciting hackathons and build amazing projects with your peers.',
      icon: '💻',
    },
    {
      title: 'Projects',
      description: 'Work on real-world projects and build your portfolio with cutting-edge technologies.',
      icon: '🚀',
    },
    {
      title: 'Community',
      description: 'Join a vibrant community of developers passionate about the Apple ecosystem.',
      icon: '👥',
    },
  ]

  const previewEvents = upcomingEvents.slice(0, 3)
  const previewDomains = domains.slice(0, 5)

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6 animate-fade-in">
          Apple Developers' Group
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-10 max-w-3xl mx-auto animate-slide-up">
          Building the future of Apple development on campus
        </p>
        <Button to="/join-us" size="lg" className="animate-scale-in">
          Join the Group
        </Button>
      </section>

      {/* About Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">About Us</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            Apple Developers' Group is a student-run technical club focused on iOS, macOS, Swift, UI/UX and Apple ecosystem development.
          </p>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="bg-gray-100 dark:bg-gray-800/50 py-20 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white text-center mb-12">What We Offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((highlight, index) => (
              <Card key={index} className="p-6 text-center">
                <div className="text-4xl mb-4">{highlight.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{highlight.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{highlight.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Domains Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white">Our Domains</h2>
            <Link to="/domains" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors font-medium">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {previewDomains.map((domain) => (
              <Card key={domain.id} className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{domain.name}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{domain.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events Preview */}
      <section className="bg-gray-100 dark:bg-gray-800/50 py-20 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white">Upcoming Events</h2>
            <Link to="/events" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors font-medium">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {previewEvents.map((event) => (
              <Card key={event.id} className="p-6">
                <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                  {new Date(event.date).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{event.name}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{event.description}</p>
                <Button variant="outline" size="sm">
                  Register
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
