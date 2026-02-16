import React from "react";
import { Code, Eye } from "lucide-react";

const projectsData = [
  {
    title: "Yumify",
    description:
      "A multi-vendor food platform like FoodPanda, with cart, checkout, and payment integration.",
    tech: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    viewLink: "#", // replace with live site URL
    codeLink: "#", // replace with GitHub URL
  },
  {
    title: "Online Garments Store",
    description:
      "E-commerce store for garments with product catalog, shopping cart, and responsive design.",
    tech: ["React", "TypeScript", "Tailwind CSS"],
    viewLink: "#",
    codeLink: "#",
  },
  {
    title: "Restaurant Management System",
    description:
      "Web application for restaurants to manage orders, menus, and staff efficiently.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    viewLink: "#",
    codeLink: "#",
  },
  {
    title: "Salon Booking Website",
    description:
      "Salon website with online booking system, service management, and customer dashboard.",
    tech: ["Next.js", "Tailwind CSS", "UI/UX Design"],
    viewLink: "#",
    codeLink: "#",
  },
];

const Projects = () => {
  return (
    <section id="projects"  className="bg-slate-900 text-white py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            My Work / <span className="text-purple-400">Featured Projects</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Explore my latest work showcasing creativity, technical excellence, and innovative solutions.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {projectsData.map((project, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-lg hover:scale-105 transition transform duration-300 flex flex-col justify-between"
            >
              {/* Project Info */}
              <div>
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{project.description}</p>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 text-xs bg-purple-500/20 text-purple-400 rounded font-medium hover:bg-purple-500 hover:text-white transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* View & Code Buttons */}
              <div className="flex gap-2 mt-auto flex-wrap">
                <a
                  href={project.viewLink}
                  className="flex items-center gap-1 px-4 py-2 bg-linear-to-r from-purple-500 to-indigo-500 rounded-lg font-medium shadow hover:scale-105 transition transform"
                >
                  <Eye size={16} /> View
                </a>
                <a
                  href={project.codeLink}
                  className="flex items-center gap-1 px-4 py-2 border border-purple-500 rounded-lg text-purple-400 hover:bg-purple-500 hover:text-white transition transform"
                >
                  <Code size={16} /> Code
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects */}
        <div className="mt-12 text-center">
          <a
            href="#"
            className="inline-block px-8 py-3 bg-purple-500/20 text-purple-400 font-medium rounded-lg hover:bg-purple-500 hover:text-white transition transform"
          >
            View All Projects
          </a>
        </div>

      </div>
    </section>
  );
};

export default Projects;
