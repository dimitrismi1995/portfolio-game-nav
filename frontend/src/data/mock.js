// Mock data for portfolio

export const portfolioData = {
  personal: {
    name: "Dimitris Michailidis",
    title: "Technical Problem Solver",
    tagline: "Building modern web and AI-powered solutions. I combine IT infrastructure knowledge with digital product thinking to create practical tools that solve real business problems.",
    email: "wordpressdev225@gmail.com",
    location: "Greece",
    bio: "Technical problem solver specializing in modern web development and AI-powered solutions. I leverage my IT infrastructure expertise and digital product thinking to build practical tools that address real business challenges. Passionate about creating innovative solutions that bridge technology and business needs."
  },

  skills: [
    {
      category: "Modern Web Development",
      items: ["React", "Node.js", "Python", "FastAPI", "JavaScript"]
    },
    {
      category: "AI-Powered Solutions",
      items: ["OpenAI Integration", "AI APIs", "Machine Learning", "Prompt Engineering"]
    },
    {
      category: "IT Infrastructure",
      items: ["Cloud Services", "Docker", "Server Management", "Deployment", "Monitoring"]
    },
    {
      category: "Digital Product Thinking",
      items: ["Problem Analysis", "Solution Design", "Product Strategy", "Business Logic"]
    }
  ],

  projects: [
    {
      id: 1,
      title: "AI-Powered Analytics Platform",
      description: "Enterprise analytics solution leveraging AI for predictive insights and automated reporting with real-time data processing.",
      technologies: ["Python", "FastAPI", "React", "TensorFlow"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      link: "#",
      category: "AI/ML"
    },
    {
      id: 2,
      title: "Cloud Infrastructure Manager",
      description: "Automated infrastructure management tool for deploying and scaling cloud resources across multiple providers.",
      technologies: ["Python", "AWS", "Docker", "Kubernetes"],
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
      link: "#",
      category: "Infrastructure"
    },
    {
      id: 3,
      title: "Business Process Automation",
      description: "Workflow automation platform that streamlines business operations and integrates with existing enterprise systems.",
      technologies: ["Node.js", "React", "PostgreSQL", "Redis"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
      link: "#",
      category: "Automation"
    },
    {
      id: 4,
      title: "Modern Web Application",
      description: "Scalable web platform with modern architecture, optimized performance, and seamless user experience.",
      technologies: ["React", "TypeScript", "FastAPI", "MongoDB"],
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80",
      link: "#",
      category: "Web Development"
    },
    {
      id: 5,
      title: "AI Content Management System",
      description: "CMS enhanced with AI capabilities for content optimization, SEO recommendations, and automated workflows.",
      technologies: ["WordPress", "Python", "OpenAI API", "MySQL"],
      image: "https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?w=800&q=80",
      link: "#",
      category: "AI/ML"
    },
    {
      id: 6,
      title: "DevOps Dashboard",
      description: "Unified monitoring and deployment dashboard for managing CI/CD pipelines and infrastructure health.",
      technologies: ["React", "Node.js", "Docker", "Grafana"],
      image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&q=80",
      link: "#",
      category: "DevOps"
    }
  ],

  experience: [
    {
      company: "Freelance / Independent Projects",
      role: "Technical Problem Solver & Developer",
      period: "2020 - Present",
      description: "Building modern web applications and AI-powered solutions for clients. Specializing in infrastructure optimization and digital product development."
    },
    {
      company: "IT Infrastructure & Development",
      role: "Full Stack Developer",
      period: "2018 - 2020",
      description: "Developed and maintained enterprise web applications while managing IT infrastructure and deployment pipelines."
    },
    {
      company: "Web Development & WordPress",
      role: "WordPress Developer",
      period: "2016 - 2018",
      description: "Created custom WordPress solutions, themes, and plugins for diverse business requirements."
    }
  ],

  contact: {
    email: "wordpressdev225@gmail.com",
    phone: "+30 XXX XXX XXXX",
    social: {
      github: "https://github.com/dimitrismi1995",
      linkedin: "https://www.linkedin.com/in/dimitris-michailidis-97919a134",
      twitter: "https://twitter.com",
      portfolio: "https://dimitrismichailidis.com"
    }
  },

  navigation: {
    sections: [
      { id: 'home', name: 'Home', arrow: '↑' },
      { id: 'works', name: 'Works', arrow: '→' },
      { id: 'about', name: 'About', arrow: '↓' },
      { id: 'skills', name: 'Skills', arrow: '←' },
      { id: 'contact', name: 'Contact', arrow: 'Space' }
    ]
  }
};