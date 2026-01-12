import { domains } from '../data/domains'
import Card from '../components/Card'

export default function Domains() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">Our Domains</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Explore the different technical domains we focus on and find your passion
        </p>
      </div>

      <div className="space-y-16">
        {domains.map((domain, index) => (
          <div key={domain.id} className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}>
            <div className="flex-1">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{domain.name}</h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">{domain.description}</p>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Skills You'll Learn</h3>
                    <div className="flex flex-wrap gap-2">
                      {domain.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Tools You'll Use</h3>
                    <div className="flex flex-wrap gap-2">
                      {domain.tools.map((tool, toolIndex) => (
                        <span
                          key={toolIndex}
                          className="px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full text-sm font-medium"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </div>
            
            <div className="flex-1">
              <div className="w-full h-64 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-2xl flex items-center justify-center transition-colors duration-300">
                <div className="text-6xl text-gray-400 dark:text-gray-500">
                  {domain.name === 'Web Development' && '🌐'}
                  {domain.name === 'Machine Learning' && '🤖'}
                  {domain.name === 'Android App Development' && '📱'}
                  {domain.name === 'iOS App Development' && '🍎'}
                  {domain.name === 'SMGD (Social Media & Graphic Design)' && '🎨'}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
