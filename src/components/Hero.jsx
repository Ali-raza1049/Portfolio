import React from "react";
import { motion } from "framer-motion";
import profile from "../assets/images/profile.jpeg";

const Hero = () => {
  // Text animation variants for staggered entrance
  const textVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.3,
        type: "spring",
        stiffness: 50,
      },
    }),
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-slate-900 relative overflow-hidden"
    >
      {/* Background Glows */}
      <motion.div
        className="absolute w-96 h-96 bg-purple-600/30 rounded-full blur-3xl right-10 top-20"
        animate={{
          rotate: 360,
          scale: [1, 1.1, 1],
          x: [0, 10, -10, 0],
          y: [0, 5, -5, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 20,
          ease: "linear",
        }}
      />

      <motion.div
        className="absolute w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl top-10 left-20"
        animate={{
          rotate: -360,
          scale: [1, 1.05, 1],
          x: [0, -8, 8, 0],
          y: [0, 4, -4, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 25,
          ease: "linear",
        }}
      />

      <motion.div
        className="absolute w-72 h-72 bg-pink-500/20 rounded-full blur-3xl bottom-10 right-20"
        animate={{
          rotate: 360,
          scale: [1, 1.08, 1],
          x: [0, 5, -5, 0],
          y: [0, -5, 5, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 30,
          ease: "linear",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT CONTENT */}
        <div>
          <motion.h1
            className="text-5xl md:text-6xl font-bold text-white leading-tight"
            custom={1}
            variants={textVariant}
            initial="hidden"
            animate="visible"
          >
            Ali Raza
          </motion.h1>

          <motion.h2
            className="text-3xl md:text-4xl font-semibold mt-4 text-gray-300"
            custom={2}
            variants={textVariant}
            initial="hidden"
            animate="visible"
          >
            MERN Stack Developer
          </motion.h2>

          <motion.p
            className="text-gray-400 mt-6 max-w-lg"
            custom={3}
            variants={textVariant}
            initial="hidden"
            animate="visible"
          >
            I build modern, scalable web applications using MongoDB, Express, 
            React, and Node.js. I specialize in creating high-performance 
            frontend interfaces and robust backend systems.
          </motion.p>

          {/* Buttons */}
          <motion.div
            className="mt-8 flex gap-4 flex-wrap"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
          >
            <motion.button
              className="bg-linear-to-r from-purple-500 to-indigo-500 px-6 py-3 rounded-xl text-white font-medium shadow-lg"
              whileHover={{ scale: 1.1, boxShadow: "0px 10px 20px rgba(128,0,255,0.4)" }}
            >
              View Projects →
            </motion.button>

            <motion.button
              className="border border-purple-500 px-6 py-3 rounded-xl text-purple-400"
              whileHover={{ scale: 1.05, backgroundColor: "rgba(128,0,255,0.2)", color: "#fff" }}
            >
              Contact Me
            </motion.button>
          </motion.div>
        </div>

        {/* RIGHT IMAGE */}
        <motion.div
          className="flex justify-center items-center relative"
          animate={{
            y: [0, -10, 5, 0],    // up & down floating
            x: [0, 5, -5, 0],     // left & right drift
            rotate: [0, 1, -1, 0], // subtle rotation
          }}
          transition={{
            repeat: Infinity,
            duration: 6,
            ease: "easeInOut",
          }}
        >
          {/* Glow behind image */}
          <motion.div
            className="absolute w-80 md:w-96 aspect-square bg-purple-500/20 rounded-full blur-3xl"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          />

          <motion.img
            src={profile}
            alt="Ali Raza"
            className="relative w-50 md:w-96 max-h-110 object-contain rounded-3xl shadow-2xl"
            whileHover={{ scale: 1.08, rotate: 3, boxShadow: "0px 20px 40px rgba(128,0,255,0.4)" }}
            transition={{ type: "spring", stiffness: 300 }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
