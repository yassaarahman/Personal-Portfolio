/**
 * Centralized portfolio data for Muhammad Yassa Rahman.
 * Edit this file to update bio, skills, projects, or timeline entries.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: 'Muhammad Yassa Rahman',
    role: 'Back-end Developer | Aspiring Software Engineer',
    tagline: 'I build scalable APIs and efficient databases.',
    location: 'Remote',
    availability: 'Open to backend & full-stack roles',
    email: 'yassaarahman@gmail.com',
    github: 'https://github.com/yassaarahman',
    linkedin: 'https://www.linkedin.com/in/yassaarahman',
  },

  stackCategories: [
    {
      tier: '01 // CORE',
      layer: 'Server & APIs',
      title: 'Backend & APIs',
      description:
        'Designing clean RESTful endpoints, MVC server architecture, request routing, and scalable business logic.',
      skills: [
        { name: 'Node.js', primary: true },
        { name: 'Express.js', primary: true },
        { name: 'REST APIs', primary: true },
        { name: 'MVC Architecture', primary: false },
      ],
    },
    {
      tier: '02 // DATA & CLOUD',
      layer: 'Persistence & Infra',
      title: 'Databases & Infrastructure',
      description:
        'Structuring relational and document schemas for fast queries, data integrity, and cloud-ready deployment.',
      skills: [
        { name: 'PostgreSQL', primary: true },
        { name: 'MongoDB', primary: true },
        { name: 'AWS', primary: true },
        { name: 'Schema Modeling', primary: false },
      ],
    },
    {
      tier: '03 // CLIENT',
      layer: 'Full-Stack UI',
      title: 'Frontend Delivery',
      description:
        'Connecting backend services to responsive, component-driven web interfaces with modern React workflows.',
      skills: [
        { name: 'React', primary: true },
        { name: 'Next.js', primary: true },
        { name: 'HTML5 / CSS3', primary: false },
        { name: 'JavaScript (ES6+)', primary: false },
      ],
    },
  ],

  projects: [
    {
      id: 'aa-farmings',
      badge: 'FEATURED SYSTEM',
      architecture: 'MVC Architecture',
      title: 'AA Farmings',
      description:
        'A custom e-commerce web application engineered around the Model-View-Controller (MVC) pattern, separating data models, business controllers, and storefront views for maintainable backend scaling.',
      highlights: [
        'Structured server codebase with dedicated MVC layers for models, controllers, and routes.',
        'Built RESTful backend endpoints using Node.js and Express.js for e-commerce operations.',
        'Modeled persistent catalog and application records with MongoDB.',
      ],
      tech: ['Node.js', 'Express.js', 'MongoDB', 'MVC'],
      githubUrl: 'https://github.com/yassaarahman/AA-Farmings-MongoDB',
      featured: true,
    },
    /*
     * To add more projects later, copy the template below:
     * {
     *   id: 'project-slug',
     *   badge: 'BACKEND SERVICE',
     *   architecture: 'REST API',
     *   title: 'Project Name',
     *   description: 'Short description of what the system does.',
     *   highlights: ['Key backend or database achievement.'],
     *   tech: ['Node.js', 'PostgreSQL', 'AWS'],
     *   githubUrl: 'https://github.com/yassaarahman/repo-name',
     *   featured: false,
     * },
     */
  ],

  experience: [
    {
      role: 'Front-end Developer Intern',
      organization: 'Developers Hub Corporation',
      period: 'March 2026 - June 2026',
      summary:
        'Contributed to front-end web interfaces and collaborated on responsive user experiences, strengthening full-stack integration skills.',
    },
  ],

  education: [
    {
      degree: 'Bachelor of Science in Computer Science',
      institution: 'The University of Agriculture Peshawar',
      period: 'September 2023 - June 2027',
      summary:
        'Pursuing core computer science coursework spanning data structures, database systems, software engineering, and web development.',
    },
  ],
};
