"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-[#070707] text-white flex items-center justify-center px-8 py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-6xl w-full"
      >
        <p className="text-green-400 tracking-[6px] uppercase">
          Mission Briefing
        </p>

        <h2 className="text-6xl font-black mt-4">
          ABOUT ME
        </h2>

        <div className="w-28 h-1 bg-red-600 mt-5"></div>

        <div className="grid lg:grid-cols-2 gap-16 mt-16">

          <div>

            <p className="text-gray-300 leading-9 text-lg">
              I'm a Computer Science Engineer specializing in Artificial
              Intelligence and Machine Learning.
            </p>

            <p className="mt-8 text-gray-400 leading-9">
              My passion is building AI products that automate work,
              improve productivity and solve real-world problems using
              Generative AI, Machine Learning and modern web technologies.
            </p>

            <button className="mt-12 border border-green-500 px-8 py-4 rounded-lg hover:bg-green-600 transition">
              DOWNLOAD RESUME
            </button>

          </div>

          <div className="space-y-8">

            <div className="glass rounded-xl p-6 border border-green-500/30">
              <h3 className="text-green-400 text-xl font-bold">
                EXPERIENCE
              </h3>

              <p className="mt-4 text-gray-300">
                AI • Machine Learning • Full Stack Development
              </p>
            </div>

            <div className="glass rounded-xl p-6 border border-red-500/30">
              <h3 className="text-red-400 text-xl font-bold">
                EDUCATION
              </h3>

              <p className="mt-4 text-gray-300">
                B.E Computer Science (AI & ML)
              </p>
            </div>

            <div className="glass rounded-xl p-6 border border-green-500/30">
              <h3 className="text-green-400 text-xl font-bold">
                CURRENT GOAL
              </h3>

              <p className="mt-4 text-gray-300">
                Become a Generative AI Engineer building world-class AI
                applications.
              </p>
            </div>

          </div>

        </div>
      </motion.div>
    </section>
  );
}