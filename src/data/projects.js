export const projects = {
  ios: [
    {
      id: 1,
      title: 'Campus Navigator',
      description: 'A beautiful iOS app to help students navigate campus buildings, find classes, and discover amenities.',
      tech: ['SwiftUI', 'MapKit', 'Core Location'],
      github: 'https://github.com/adg/campus-navigator',
      demo: 'https://apps.apple.com/app/campus-navigator',
    },
    {
      id: 2,
      title: 'StudyBuddy',
      description: 'Social learning app that connects students for group study sessions and study group formation.',
      tech: ['SwiftUI', 'Firebase', 'Combine'],
      github: 'https://github.com/adg/studybuddy',
      demo: 'https://apps.apple.com/app/studybuddy',
    },
    {
      id: 3,
      title: 'Local Eats',
      description: 'Discover and support local restaurants near campus with reviews, menus, and exclusive student discounts.',
      tech: ['UIKit', 'Core Data', 'Yelp API'],
      github: 'https://github.com/adg/local-eats',
      demo: null,
    },
  ],
  websites: [
    {
      id: 4,
      title: 'University Events Portal',
      description: 'Centralized platform for discovering and registering for university events and activities.',
      tech: ['Next.js', 'Tailwind CSS', 'Firebase'],
      github: 'https://github.com/adg/events-portal',
      demo: 'https://events.university.edu',
    },
    {
      id: 5,
      title: 'Student Resource Hub',
      description: 'Web portal aggregating academic resources, study materials, and helpful tools for students.',
      tech: ['React', 'Node.js', 'MongoDB'],
      github: 'https://github.com/adg/resource-hub',
      demo: 'https://resources.university.edu',
    },
  ],
  tools: [
    {
      id: 6,
      title: 'Class Schedule Generator',
      description: 'CLI tool to automatically generate optimal class schedules based on preferences and requirements.',
      tech: ['Swift', 'ArgumentParser'],
      github: 'https://github.com/adg/schedule-generator',
      demo: null,
    },
    {
      id: 7,
      title: 'Code Review Bot',
      description: 'GitHub bot that automates code review processes and enforces coding standards for iOS projects.',
      tech: ['Swift', 'GitHub API'],
      github: 'https://github.com/adg/code-review-bot',
      demo: null,
    },
  ],
}
