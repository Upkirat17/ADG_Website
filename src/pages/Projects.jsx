import { projects } from '../data/projects'
import Card from '../components/Card'
import Button from '../components/Button'

export default function Projects() {
  const projectCategories = [
    { title: 'iOS Apps', key: 'ios', emoji: '📱' },
    { title: 'Websites', key: 'websites', emoji: '🌐' },
    { title: 'Tools', key: 'tools', emoji: '🛠️' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">Our Projects</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Explore the innovative projects built by our members
        </p>
      </div>

      <div className="space-y-20">
        {projectCategories.map((category) => (
          <section key={category.key}>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-3">
              <span>{category.emoji}</span>
              {category.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects[category.key].map((project) => (
                <Card key={project.id} className="p-6 flex flex-col">
                  <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">{project.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 flex-grow leading-relaxed">{project.description}</p>
                  
                  <div className="mb-4">
                    <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">Tech Stack:</div>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    {project.github && (
                      <Button
                        href={project.github}
                        variant="outline"
                        size="sm"
                        className="flex-1"
                      >
                        GitHub
                      </Button>
                    )}
                    {project.demo && (
                      <Button
                        href={project.demo}
                        variant="primary"
                        size="sm"
                        className="flex-1"
                      >
                        Demo
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
