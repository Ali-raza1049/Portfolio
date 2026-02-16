import React from "react";
import { skillsData, techStack } from "../data/Data";

const Skills = () => {
  return (
    <section id="skills" className="bg-slate-900 text-white py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Skills & <span className="text-purple-400">Expertise</span>
          </h2>
        </div>

        {/* Skill Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {skillsData.map((skill, index) => {
            const Icon = skill.icon; // Grab the component
            return (
              <div
                key={index}
                className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-lg hover:scale-105 transition transform duration-300"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-purple-500/20 mb-4 text-purple-400">
                  <Icon size={24} /> {/* Render as JSX */}
                </div>
                <h3 className="text-xl font-semibold mb-2">{skill.title}</h3>
                <p className="text-gray-400 text-sm">{skill.description}</p>
              </div>
            );
          })}
        </div>

        {/* Tech Stack */}
        <div>
          <h3 className="text-3xl font-semibold mb-6">Tech Stack I Work With</h3>
          <div className="flex flex-wrap gap-4">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className="px-4 py-2 bg-purple-500/20 text-purple-400 rounded-lg font-medium hover:bg-purple-500 hover:text-white transition"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
