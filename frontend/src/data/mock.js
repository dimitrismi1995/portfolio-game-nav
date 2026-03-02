// Mock data for portfolio

export const portfolioData = {
  personal: {
    name: "Dimitris Michailidis",
    title: "IT Professional & Solution Builder",
    tagline: "Experienced IT professional with a passion for building digital products. I combine technical expertise with creative thinking to design and develop practical solutions that solve real-world problems.",
    email: "wordpressdev225@gmail.com",
    location: "Nicosia, Cyprus",
    bio: "An experienced IT professional with a builder's mindset and creative approach to digital product development. I blend deep technical knowledge in IT infrastructure and security with product thinking to create innovative solutions. Skilled in transforming complex IT challenges into elegant, user-friendly products through system automation, smart workflows, and modern development practices. Passionate about building tools that make a difference."
  },

  skills: [
    {
      category: "Product & Development",
      items: ["Digital Product Design", "Solution Architecture", "API Development", "Full-Stack Development", "System Design"]
    },
    {
      category: "IT & Security Expertise",
      items: ["System Administration", "Network Security", "Malware Forensics", "Endpoint Protection", "Vulnerability Assessment"]
    },
    {
      category: "Creative & Innovation",
      items: ["Problem Solving", "Creative Thinking", "Product Strategy", "UX Mindset", "Innovation"]
    },
    {
      category: "Professional Skills",
      items: ["Fast Learner", "Team Collaboration", "Decision Making", "Adaptability", "Communication"]
    }
  ],

  projects: [
    {
      id: 1,
      title: "IT Asset Management SaaS Platform",
      description: "Cloud-based SaaS solution for managing IT assets, tracking equipment lifecycle, and automating procurement workflows. Features real-time monitoring, KPI dashboards, and automated compliance reporting.",
      technologies: ["React", "Python", "FastAPI", "MongoDB", "Cloud"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
      link: "#",
      category: "SaaS"
    },
    {
      id: 2,
      title: "Mobile Security Companion App",
      description: "Mobile application for monitoring network security status, receiving real-time threat alerts, and managing endpoint protection across devices. Built for IT administrators on-the-go.",
      technologies: ["React Native", "Node.js", "Real-time Sync"],
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80",
      link: "#",
      category: "Mobile App"
    },
    {
      id: 3,
      title: "Corporate IT Services Website",
      description: "Modern, responsive website for IT consulting services featuring service catalog, automated quote system, client portal, and integrated ticketing system with seamless user experience.",
      technologies: ["React", "Tailwind CSS", "FastAPI", "CMS"],
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80",
      link: "#",
      category: "Website"
    },
    {
      id: 4,
      title: "Network Monitoring & Analytics SaaS",
      description: "Real-time network monitoring SaaS with AI-powered anomaly detection, automated threat response, and comprehensive analytics dashboards for proactive IT infrastructure management.",
      technologies: ["Python", "AI/ML", "WebSockets", "PostgreSQL"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      link: "#",
      category: "SaaS"
    },
    {
      id: 5,
      title: "Automated IT Documentation SaaS",
      description: "Smart documentation platform that automatically generates and maintains IT system documentation, technical manuals, and compliance reports using AI-assisted workflows and version control.",
      technologies: ["React", "FastAPI", "AI APIs", "Cloud Storage"],
      image: "https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?w=800&q=80",
      link: "#",
      category: "SaaS"
    }
  ],

  experience: [
    {
      company: "Cyprus Public Transport",
      role: "IT Support Executive",
      period: "February 2021 — Present",
      description: "Managing IT infrastructure for school projects, WiFi_On_Bus systems, and ticketing automation. Overseeing asset management, developing workflows, implementing KPIs/SLAs, creating IT documentation, and coordinating IT procurement and compliance."
    },
    {
      company: "Panda Security",
      role: "Retail Support Engineer / Corporate Solutions Engineer",
      period: "May 2019 — September 2020",
      description: "Provided technical support for consumer and corporate IT security products including Panda Dome suite, endpoint protection, EDR technologies, and email security. Specialized in threat mitigation for corporate networks."
    },
    {
      company: "Complex & Strategic Information Services Ltd",
      role: "IT Security Engineer",
      period: "February 2019 — March 2019",
      description: "Trained in corporate IT network infrastructure and security protocols. Gained comprehensive understanding of corporate network threats and mitigation strategies."
    }
  ],

  education: [
    {
      degree: "BSc (Hons) Cyber Security and Forensic Computing",
      institution: "University of Portsmouth",
      location: "Portsmouth, UK",
      period: "September 2015 — July 2018",
      highlights: [
        "System Security & Vulnerability Assessment",
        "Malware Forensics & Analysis",
        "Network Fundamentals & Infrastructure",
        "Final Year Project: Email Phishing - Mechanisms, Societal Impact, and Prevention Strategies"
      ]
    }
  ],

  languages: [
    { language: "English", proficiency: "Professional" },
    { language: "Greek", proficiency: "Native" }
  ],

  contact: {
    email: "wordpressdev225@gmail.com",
    phone: "+357 XXX XXX XXXX",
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