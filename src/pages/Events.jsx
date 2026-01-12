import { upcomingEvents, pastEvents } from '../data/events'
import Card from '../components/Card'
import Button from '../components/Button'

export default function Events() {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">Events</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Join us for workshops, hackathons, and community events
        </p>
      </div>

      {/* Upcoming Events */}
      {upcomingEvents.length > 0 && (
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Upcoming Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <Card key={event.id} className="p-6">
                <div className="text-sm text-gray-500 dark:text-gray-400 mb-3">{formatDate(event.date)}</div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">{event.name}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">{event.description}</p>
                <Button variant="primary" size="md">
                  Register
                </Button>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Past Events */}
      {pastEvents.length > 0 && (
        <section>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Past Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastEvents.map((event) => (
              <Card key={event.id} className="p-6 opacity-75">
                <div className="text-sm text-gray-500 dark:text-gray-400 mb-3">{formatDate(event.date)}</div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">{event.name}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{event.description}</p>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
