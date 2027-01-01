// Central content file — edit text, links, and photo paths here without touching layout code
export const profile = {
  // Basic info used across the Navbar and Hero
  logo: 'PS.',
  badge: 'OPEN TO INTERNSHIP OPPORTUNITIES',
  location: 'Iloilo, Philippines',
  schoolShort: 'UP Visayas',
  course: 'BS Computer Science',
  githubUrl: 'https://github.com/perky-boo25',
  githubUser: '@perky-boo25',

  // Hero section copy, typewriter words, and profile photo
  hero: {
    greeting: "Hi, I'm Percie and I'm a",
    roles: ['student.', 'developer.', 'builder.', 'problem solver.', 'tinkerer.'],
    bio: 'A whimsical creature stuck in Computer Science, fueled by curiosity, unfinished projects, and questionable sleep schedules.',
    intro:
      "I mainly love software development and leading groups, whether it's bringing ideas to life through code or getting people together to make things happen.",
    status: 'Currently surviving my third year of BS Computer Science at UP Visayas. ♡',
    photo: '/images/profile-pic.jpg',
    photoAlt: 'Portrait of Percie Louise Y. Samaniego',
  },

  // About section bio, quote, status photo, and school summary table
  about: {
    label: 'ABOUT ME',
    title: 'A little about me.',
    paragraphs: [
      "I'm a Computer Science student who enjoys figuring out how things work and finding ways to make things happen. I like working with technology, but I'm not just interested in writing code. I also enjoy experimenting, building things from scratch, and learning through actual hands-on experience.",
      "Throughout my journey in Computer Science, I've had the chance to work on different projects, collaborate with people, and take on roles where I get to lead and contribute to a team. These experiences have helped me explore different areas of software development while learning how to approach problems and work with different perspectives.",
      "I'm still learning and figuring things out as I go. Whether it's developing a mobile app for a hackathon, working on projects that can help local communities, or building something from the ground up, I enjoy the process of turning an idea into something that actually works.",
    ],
    quote: 'Always curious, always learning, and always building something.',
    deskPhoto: '/images/status.jpg',
    deskAlt: 'Workspace with laptop, sketchbook, coffee, and a rose',
    details: [
      { label: 'University', value: 'University of the Philippines Visayas' },
      { label: 'Degree Program', value: 'Bachelor of Science in Computer Science' },
      { label: 'Current Standing', value: 'Third Year Undergraduate' },
      { label: 'Focus Areas', value: 'Web & Mobile Apps, Software Engineering, Collaborative Problem-Solving' },
    ],
  },
} as const;
