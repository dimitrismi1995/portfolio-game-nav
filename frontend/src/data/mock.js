// Mock data for portfolio

export const portfolioData = {
  personal: {
    name: "Dimitris Michailidis",
    title: "Technical Problem Solver",
    tagline: "Building modern web and AI-powered solutions. I combine IT infrastructure knowledge with digital product thinking to create practical tools that solve real business problems.",
    email: "wordpressdev225@gmail.com",
    location: "Greece",
    bio: "IT infrastructure specialist and technical problem solver with expertise in network security, system administration, and malware forensics. I leverage modern web development skills alongside deep IT security knowledge to build practical solutions. Experienced in vulnerability assessment, endpoint protection, process automation, and network infrastructure design."
  },

  skills: [
    {
      category: "IT Infrastructure & Systems",
      items: ["System Administration", "Network Infrastructure", "IT Asset Management", "Server Management", "System Monitoring"]
    },
    {
      category: "IT Security",
      items: ["Endpoint Protection", "Network Security", "Email Security", "Firewall Management", "Vulnerability Assessment"]
    },
    {
      category: "Security Analysis & Forensics",
      items: ["Malware Analysis", "Reverse Engineering", "Wireshark", "SQL Injection Testing", "Security Auditing"]
    },
    {
      category: "Modern Web & AI Development",
      items: ["React", "Python", "FastAPI", "AI Integration", "API Development"]
    }
  ],

  projects: [
    {
      id: 1,
      title: "IT Ticketing System & Automation",
      description: "Developed automated workflows for IT asset management, implemented KPIs and SLAs monitoring to optimize IT service delivery and efficiency.",
      technologies: ["Process Automation", "Asset Management", "KPI Monitoring"],
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
      link: "#",
      category: "IT Management"
    },
    {
      id: 2,
      title: "Network Infrastructure Design",
      description: "Led team project to design comprehensive network infrastructure for building deployment. Demonstrated leadership through task delegation and technical planning.",
      technologies: ["Network Design", "Team Leadership", "Infrastructure"],
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
      link: "#",
      category: "Infrastructure"
    },
    {
      id: 3,
      title: "Security Vulnerability Assessment",
      description: "Conducted comprehensive security analysis of supermarket information system. Identified vulnerabilities and recommended preventive measures.",
      technologies: ["Security Auditing", "SQL Injection", "Vulnerability Testing"],
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
      link: "#",
      category: "Security"
    },
    {
      id: 4,
      title: "Malware Forensics Investigation",
      description: "Analyzed network intrusion using advanced forensic techniques, reverse engineering, and network monitoring tools like Wireshark.",
      technologies: ["Malware Analysis", "Wireshark", "Reverse Engineering"],
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
      link: "#",
      category: "Security"
    },
    {
      id: 5,
      title: "Corporate Network Security",
      description: "Implemented endpoint protection, email security, and firewall solutions. Managed threats on Microsoft Exchange Servers and EDR technologies.",
      technologies: ["Endpoint Protection", "Firewall", "Email Security"],
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
      link: "#",
      category: "Security"
    },
    {
      id: 6,
      title: "WiFi On Bus Platform",
      description: "Coordinated service integration into hosting environment, managed system developments, and provided technical support for Wi-Fi connectivity.",
      technologies: ["System Integration", "Wi-Fi", "Technical Support"],
      image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80",
      link: "#",
      category: "Infrastructure"
    }
  ],

  experience: [
    {
      company: "IT Infrastructure & Security Projects",
      role: "IT Systems Administrator & Security Specialist",
      period: "2020 - Present",
      description: "Managing IT infrastructure, security systems, and process automation. Expertise in endpoint protection, network security, malware forensics, and vulnerability assessment using advanced tools and methodologies."
    },
    {
      company: "WiFi_On_Bus & Peplink Support",
      role: "Technical Support & System Integration",
      period: "2019 - 2020",
      description: "Coordinated service integration into hosting environments, managed system developments, and provided technical support for Wi-Fi connectivity on buses and platform systems."
    },
    {
      company: "School Project IT Management",
      role: "IT Support & Equipment Management",
      period: "2018 - 2019",
      description: "Prepared, installed, and maintained IT equipment for school projects. Acted as liaison for troubleshooting technical issues, ensuring seamless system functionality."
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