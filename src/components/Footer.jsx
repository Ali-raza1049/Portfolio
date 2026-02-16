import React from "react";
import { Github, Linkedin, Twitter, Instagram, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-linear-to-b from-slate-900 to-slate-950 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">

          <div>
            <h2 className="text-2xl font-bold text-purple-500 mb-4">
              Ali Raza <span className="text-white">✨</span>
            </h2>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Crafting beautiful digital experiences with passion and precision.
            </p>

            {/* Social Icons */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#"
                className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-purple-500/20 transition"
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/ali-raza-9bbb85372/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-purple-500/20 transition"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="#"
                className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-purple-500/20 transition"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-purple-500/20 transition"
              >
                <Instagram size={18} />
              </a>
              <a
                href="mailto:maliksham0317@gmail.com"
                className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-purple-500/20 transition"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li><a href="#home" className="hover:text-purple-400 transition">Home</a></li>
              <li><a href="#about" className="hover:text-purple-400 transition">About</a></li>
              <li><a href="#skills" className="hover:text-purple-400 transition">Skills</a></li>
              <li><a href="#projects" className="hover:text-purple-400 transition">Projects</a></li>
              <li><a href="#contact" className="hover:text-purple-400 transition">Contact</a></li>
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Stay Updated
            </h3>
            <p className="text-gray-400 mb-6">
              Subscribe to get the latest updates on my projects and articles.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500"
              />
              <button className="px-6 py-3 bg-linear-to-r from-purple-500 to-indigo-500 rounded-xl font-medium hover:opacity-90 transition">
                Join
              </button>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">

          <p className="text-center md:text-left">
            © 2026 Malik Sham • Made with ❤️ in Lahore, Pakistan
          </p>

          <div className="flex gap-6">
            <a href="#" className="hover:text-purple-400 transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-purple-400 transition">
              Terms of Service
            </a>
            <a href="#" className="hover:text-purple-400 transition">
              Cookies
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
