import React from 'react';
import { portfolioData } from '../../data/mock';
import { Card, CardContent } from '../ui/card';
import { Progress } from '../ui/progress';

const Skills = () => {
  const { skills } = portfolioData;

  const skillLevels = {
    'Digital Product Design': 88,
    'Solution Architecture': 90,
    'API Development': 87,
    'Full-Stack Development': 85,
    'System Design': 90,
    'System Administration': 92,
    'Network Security': 90,
    'Malware Forensics': 87,
    'Endpoint Protection': 92,
    'Vulnerability Assessment': 90,
    'Problem Solving': 95,
    'Creative Thinking': 88,
    'Product Strategy': 87,
    'UX Mindset': 85,
    'Innovation': 90,
    'Fast Learner': 95,
    'Team Collaboration': 92,
    'Decision Making': 90,
    'Adaptability': 93,
    'Communication': 90
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Skills & Expertise
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skillGroup, groupIndex) => (
            <Card
              key={groupIndex}
              className="bg-gray-900/50 border-gray-800 hover:border-cyan-500/30 transition-all duration-300"
            >
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <div className="w-2 h-8 bg-gradient-to-b from-cyan-500 to-emerald-500 rounded-full"></div>
                  {skillGroup.category}
                </h3>
                
                <div className="space-y-6">
                  {skillGroup.items.map((skill, index) => (
                    <div key={index} className="group">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-300 font-medium group-hover:text-cyan-400 transition-colors duration-300">
                          {skill}
                        </span>
                        <span className="text-sm text-gray-500">
                          {skillLevels[skill] || 80}%
                        </span>
                      </div>
                      <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-full transition-all duration-1000 ease-out"
                          style={{
                            width: `${skillLevels[skill] || 80}%`,
                            animation: `growWidth 1.5s ease-out ${index * 0.1}s forwards`
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional competencies */}
        <div className="mt-12">
          <Card className="bg-gradient-to-br from-cyan-500/5 to-emerald-500/5 border-cyan-500/20">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-white mb-4">Core Competencies</h3>
              <div className="flex flex-wrap gap-3">
                {[
                  'IT Infrastructure Management',
                  'Network Security',
                  'System Administration',
                  'Security Auditing',
                  'Malware Forensics',
                  'Process Automation',
                  'Vulnerability Assessment',
                  'Technical Troubleshooting',
                  'IT Documentation',
                  'Team Leadership',
                  'KPI & SLA Monitoring',
                  'Compliance Management'
                ].map((competency, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-gray-800/50 border border-gray-700 text-gray-300 rounded-lg hover:border-cyan-500 hover:text-cyan-400 transition-all duration-300 cursor-default"
                  >
                    {competency}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <style jsx>{`
        @keyframes growWidth {
          from {
            width: 0;
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;