import React, { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { portfolioData } from '../../data/mock';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';

const Works = () => {
  const { projects } = portfolioData;
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-gray-950 to-gray-900 py-20 px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Featured Works
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A selection of projects that showcase my skills and experience
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="bg-gray-900/50 border-gray-800 hover:border-cyan-500/50 transition-all duration-300 overflow-hidden group cursor-pointer"
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Project image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                
                {/* Hover overlay */}
                <div className={`absolute inset-0 flex items-center justify-center gap-3 transition-opacity duration-300 ${
                  hoveredId === project.id ? 'opacity-100' : 'opacity-0'
                }`}>
                  <button className="p-3 bg-cyan-500 hover:bg-cyan-600 rounded-full transition-colors duration-300">
                    <ExternalLink size={20} className="text-white" />
                  </button>
                  <button className="p-3 bg-gray-800 hover:bg-gray-700 rounded-full transition-colors duration-300">
                    <Github size={20} className="text-white" />
                  </button>
                </div>
              </div>

              <CardContent className="p-6">
                {/* Category badge */}
                <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20 mb-3 hover:bg-cyan-500/20">
                  {project.category}
                </Badge>

                {/* Project title */}
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="text-xs px-2 py-1 bg-gray-800 text-gray-300 rounded border border-gray-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Works;