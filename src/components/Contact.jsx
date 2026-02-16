import React from "react";
import { Mail, Phone, MapPin, Linkedin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="relative bg-linear-to-b from-slate-900 to-slate-950 text-white py-20 md:py-28">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* TOP HEADER SECTION */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-sm uppercase tracking-widest text-purple-400 mb-4">
            Get In Touch
          </h2>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Let's Work <span className="text-purple-500">Together</span>
          </h1>

          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Have a project in mind? Let's discuss how we can work together
            to bring your ideas to life.
          </p>
        </div>

        {/* GRID SECTION */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">

          {/* LEFT SIDE - CONTACT INFO */}
          <div className="space-y-6">

            {/* Email */}
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-5 sm:p-6 rounded-2xl">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-purple-500/20 text-purple-400">
                <Mail size={22} />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Email</p>
                <p className="font-semibold break-all">
                  maliksham0317@gmail.com
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-5 sm:p-6 rounded-2xl">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-purple-500/20 text-purple-400">
                <Phone size={22} />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Phone</p>
                <p className="font-semibold">03176083924</p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-5 sm:p-6 rounded-2xl">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-pink-500/20 text-pink-400">
                <MapPin size={22} />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Location</p>
                <p className="font-semibold">Lahore, Pakistan</p>
              </div>
            </div>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/ali-raza-9bbb85372/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-white/5 border border-white/10 p-5 sm:p-6 rounded-2xl hover:bg-purple-500/10 transition duration-300"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-blue-500/20 text-blue-400">
                <Linkedin size={22} />
              </div>
              <div>
                <p className="text-gray-400 text-sm">LinkedIn</p>
                <p className="font-semibold">Visit My Profile</p>
              </div>
            </a>

          </div>

          {/* RIGHT SIDE - CONTACT FORM */}
          <div className="bg-white/5 border border-white/10 p-6 sm:p-8 md:p-10 rounded-3xl backdrop-blur-xl">
            <form className="space-y-6">

              <div>
                <label className="block mb-2 text-sm text-gray-400">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm text-gray-400">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="your.email@example.com"
                  className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm text-gray-400">
                  Message
                </label>
                <textarea
                  rows="5"
                  placeholder="Tell me about your project..."
                  className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-linear-to-r from-purple-500 to-indigo-500 rounded-xl font-medium hover:opacity-90 transition duration-300"
              >
                Send Message
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
