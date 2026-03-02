// Mock data for portfolio

export const portfolioData = {
  personal: {
    name: "Alex Morgan",
    title: "Full Stack Developer & Designer",
    tagline: "Crafting digital experiences through code and creativity",
    email: "alex.morgan@example.com",
    location: "San Francisco, CA",
    bio: "Passionate developer with 5+ years of experience building scalable web applications and intuitive user interfaces. I blend technical expertise with creative problem-solving to deliver exceptional digital solutions."
  },

  skills: [
    {
      category: "Frontend",
      items: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Vue.js"]
    },
    {
      category: "Backend",
      items: ["Node.js", "Python", "FastAPI", "PostgreSQL", "MongoDB"]
    },
    {
      category: "Tools & Others",
      items: ["Git", "Docker", "AWS", "Figma", "CI/CD"]
    },
    {
      category: "Design",
      items: ["UI/UX Design", "Responsive Design", "Prototyping", "User Research"]
    }
  ],

  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-featured online shopping platform with real-time inventory management and payment processing.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
      link: "#",
      category: "Web Development"
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Collaborative project management tool with real-time updates and team synchronization.",
      technologies: ["React", "Firebase", "Tailwind CSS"],
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
      link: "#",
      category: "SaaS"
    },
    {
      id: 3,
      title: "Portfolio Builder",
      description: "Drag-and-drop portfolio website builder with customizable templates and hosting.",
      technologies: ["Next.js", "TypeScript", "PostgreSQL"],
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80",
      link: "#",
      category: "Web Development"
    },
    {
      id: 4,
      title: "Analytics Dashboard",
      description: "Real-time data visualization dashboard for business intelligence and insights.",
      technologies: ["React", "D3.js", "Python", "FastAPI"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      link: "#",
      category: "Data Visualization"
    },
    {
      id: 5,
      title: "Social Media App",
      description: "Mobile-first social platform with instant messaging and content sharing features.",
      technologies: ["React Native", "Node.js", "Socket.io"],
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80",
      link: "#",
      category: "Mobile App"
    },
    {
      id: 6,
      title: "AI Content Generator",
      description: "AI-powered tool for generating marketing copy and creative content.",
      technologies: ["Python", "OpenAI API", "React", "FastAPI"],
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
      link: "#",
      category: "AI/ML"
    }
  ],

  experience: [
    {
      company: "Tech Innovators Inc.",
      role: "Senior Full Stack Developer",
      period: "2022 - Present",
      description: "Leading development of scalable web applications and mentoring junior developers."
    },
    {
      company: "Creative Digital Agency",
      role: "Full Stack Developer",
      period: "2020 - 2022",
      description: "Built custom web solutions for diverse clients across multiple industries."
    },
    {
      company: "StartUp Labs",
      role: "Junior Developer",
      period: "2019 - 2020",
      description: "Developed features for MVP products and assisted in product launches."
    }
  ],

  contact: {
    email: "alex.morgan@example.com",
    phone: "+1 (555) 123-4567",
    social: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      portfolio: "https://example.com"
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