import React from "react";
import { Award, Target, Zap } from "lucide-react";

const About = () => {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf"; 
    link.download = "My_CV.pdf";
    link.click();
  };

  return (
    <section id="about" className="bg-slate-900 text-white py-24 relative overflow-hidden">

      <div className="absolute w-96 h-96 bg-purple-600/20 rounded-full blur-3xl left-10 top-20"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        <div className="text-center mb-16">
          <p className="text-purple-400 font-medium">About Me</p>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Turning Ideas Into <br />
            <span className="text-purple-400">Digital Reality</span>
          </h2>
        </div>

        <div className="flex flex-col md:flex-row md:items-start md:gap-16">

          <div className="md:w-1/2">
            <p className="text-gray-400 mb-6 leading-relaxed">
              I'm a passionate MERN Stack Developer with 1 year of experience 
              building responsive and scalable web applications using MongoDB, 
              Express, React, and Node.js.
            </p>

            <p className="text-gray-400 leading-relaxed">
              I focus on developing modern frontend interfaces and powerful 
              backend systems. My goal is to create digital experiences that 
              are clean, efficient, and user-friendly while continuously 
              improving my skills and learning new technologies.
            </p>

            <button
              onClick={handleDownload}
              className="mt-8 bg-linear-to-r from-purple-500 to-indigo-500 px-6 py-3 rounded-xl font-medium shadow-lg hover:scale-105 transition"
            >
              Download CV
            </button>
          </div>

          <div className="md:w-1/2 grid gap-6 mt-10 md:mt-0">
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-lg hover:scale-105 transition transform duration-300">
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-purple-500/20 mb-4">
                <Award className="text-purple-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold">Quality Focused</h3>
              <p className="text-gray-400 text-sm mt-2">
                Writing clean and maintainable code
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-lg hover:scale-105 transition transform duration-300">
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-purple-500/20 mb-4">
                <Target className="text-purple-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold">Problem Solver</h3>
              <p className="text-gray-400 text-sm mt-2">
                Strong logical and analytical thinking
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-lg hover:scale-105 transition transform duration-300">
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-purple-500/20 mb-4">
                <Zap className="text-purple-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold">Fast Learner</h3>
              <p className="text-gray-400 text-sm mt-2">
                Quick to adapt to new technologies
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
