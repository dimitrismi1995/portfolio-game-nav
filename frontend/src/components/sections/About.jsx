import React from 'react';
import { Briefcase, MapPin, Mail } from 'lucide-react';
import { portfolioData } from '../../data/mock';
import { Card, CardContent } from '../ui/card';

const About = () => {
  const { personal, experience } = portfolioData;

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-950 py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Get to know more about my journey and experience
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Bio section */}
          <div>
            <Card className="bg-gray-900/50 border-gray-800 mb-8">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-white mb-4">Bio</h3>
                <p className="text-gray-300 leading-relaxed mb-6">
                  {personal.bio}
                </p>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-gray-300">
                    <MapPin size={20} className="text-cyan-400" />
                    <span>{personal.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <Mail size={20} className="text-cyan-400" />
                    <span>{personal.email}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <Card className="bg-gradient-to-br from-cyan-500/10 to-emerald-500/10 border-cyan-500/20">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-cyan-400 mb-1">8+</div>
                  <div className="text-sm text-gray-400">Years Exp</div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border-emerald-500/20">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-emerald-400 mb-1">100+</div>
                  <div className="text-sm text-gray-400">Projects</div>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-br from-cyan-500/10 to-emerald-500/10 border-cyan-500/20">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-cyan-400 mb-1">50+</div>
                  <div className="text-sm text-gray-400">Clients</div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Experience timeline */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <Briefcase size={24} className="text-cyan-400" />
              Experience
            </h3>
            <div className="space-y-6">
              {experience.map((exp, index) => (
                <div key={index} className="relative pl-8 before:absolute before:left-0 before:top-2 before:w-4 before:h-4 before:bg-cyan-500 before:rounded-full before:ring-4 before:ring-cyan-500/20">
                  <div className={`pb-6 ${
                    index !== experience.length - 1
                      ? 'border-l-2 border-gray-800 ml-2'
                      : ''
                  }`}>
                    <Card className="bg-gray-900/50 border-gray-800 hover:border-cyan-500/30 transition-all duration-300 ml-6">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="text-lg font-bold text-white">{exp.role}</h4>
                          <span className="text-xs text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded">
                            {exp.period}
                          </span>
                        </div>
                        <p className="text-emerald-400 font-medium mb-3">{exp.company}</p>
                        <p className="text-gray-400 text-sm">{exp.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;