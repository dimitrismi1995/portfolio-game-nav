// Mock data for portfolio

export const portfolioData = {
  personal: {
    name: "Dimitris Michailidis",
    title: "IT Support Executive",
    tagline: "Experienced IT professional with a strong background in managing, maintaining, and optimizing IT infrastructure. Skilled in IT project management, technical troubleshooting, system automation, and security.",
    email: "wordpressdev225@gmail.com",
    location: "Nicosia, Cyprus",
    bio: "An experienced IT Support Executive with a strong background in managing, maintaining, and optimizing IT infrastructure to ensure seamless operations. Skilled in IT project management, technical troubleshooting, system automation, and documentation. Proven ability to enhance efficiency through workflow automation, asset management, and KPI monitoring. Adept at coordinating IT procurement, compliance, and vendor management while providing high-level technical support for enterprise systems."
  },

  skills: [
    {
      category: "Technical Skills",
      items: ["System Administration", "Network Security", "IT Asset Management", "Malware Forensics", "Wireshark"]
    },
    {
      category: "IT Security",
      items: ["Endpoint Protection", "Firewall Management", "Email Security", "Vulnerability Assessment", "EDR Technologies"]
    },
    {
      category: "Professional Skills",
      items: ["Problem Solving", "Decision Making", "Time Management", "Adaptability", "Customer Service"]
    },
    {
      category: "Soft Skills",
      items: ["Fast Learner", "Team Collaboration", "Communication", "Work Under Pressure", "Multitasking"]
    }
  ],

  projects: [
    {
      id: 1,
      title: "Email Phishing Research Project",
      description: "Final year university project analyzing phishing attacks, their societal impact, and prevention strategies. Utilized data sets to analyze patterns and features related to phishing attacks.",
      technologies: ["Security Research", "Data Analysis", "Phishing Prevention"],
      image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=800&q=80",
      link: "#",
      category: "Research"
    },
    {
      id: 2,
      title: "IT Ticketing System & Automation",
      description: "Developed automated workflows for IT asset management, implemented KPIs and SLAs monitoring to optimize IT service delivery and efficiency at Cyprus Public Transport.",
      technologies: ["Process Automation", "Asset Management", "KPI Monitoring"],
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
      link: "#",
      category: "IT Management"
    },
    {
      id: 3,
      title: "Network Infrastructure Design",
      description: "Led team project to design comprehensive network infrastructure for building deployment. Demonstrated leadership through task delegation and technical planning.",
      technologies: ["Network Design", "Team Leadership", "Infrastructure"],
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
      link: "#",
      category: "Infrastructure"
    },
    {
      id: 4,
      title: "Security Vulnerability Assessment",
      description: "Conducted comprehensive security analysis of supermarket information system. Identified vulnerabilities, designed SQL injection for research, and recommended preventive measures.",
      technologies: ["Security Auditing", "SQL Injection", "Vulnerability Testing"],
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
      link: "#",
      category: "Security"
    },
    {
      id: 5,
      title: "Malware Forensics Investigation",
      description: "Analyzed network intrusion using advanced forensic techniques, reverse engineering, and network monitoring tools like Wireshark during university coursework.",
      technologies: ["Malware Analysis", "Wireshark", "Reverse Engineering"],
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
      link: "#",
      category: "Security"
    },
    {
      id: 6,
      title: "WiFi On Bus Platform Support",
      description: "Coordinated service integration into hosting environment, managed system developments, and provided technical support for Wi-Fi connectivity on buses.",
      technologies: ["System Integration", "Wi-Fi", "Technical Support"],
      image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80",
      link: "#",
      category: "Infrastructure"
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