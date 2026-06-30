"use client";

import { useState } from "react";

export default function Projects() {
  const [open, setOpen] = useState<number | null>(null);

  const projects = [
    {
      title: "VRGen",
      operation: "OP-001",
      tech: ["Python", "OpenCV", "Three.js", "Blender"],
      description:
        "Transforms 2D floor plans into immersive 3D virtual environments using AI and computer vision.",
      github: "#",
      demo: "#",
    },
    {
      title: "AQI Prediction",
      operation: "OP-002",
      tech: ["Python", "Pandas", "Scikit-Learn"],
      description:
        "Predicts Air Quality Index using machine learning on environmental datasets.",
      github: "#",
      demo: "#",
    },
    {
      title: "AI Quiz Generator",
      operation: "OP-003",
      tech: ["Gemini", "Python", "NLP"],
      description:
        "Automatically generates quizzes using Generative AI.",
      github: "#",
      demo: "#",
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen bg-[#050505] text-white py-24 px-8"
    >
      <div className="max-w-6xl mx-auto">

        <p className="tracking-[6px] uppercase text-green-400">
          Mission Archive
        </p>

        <h2 className="text-6xl font-black mt-4 mb-16">
          PROJECT DOSSIERS
        </h2>

        <div className="space-y-8">

          {projects.map((project, index) => (

            <div
              key={index}
              className="border border-green-500/20 rounded-xl overflow-hidden bg-black/40 backdrop-blur-md"
            >

              <button
                onClick={() =>
                  setOpen(open === index ? null : index)
                }
                className="w-full text-left px-8 py-6 flex justify-between items-center hover:bg-white/5 transition"
              >

                <div>

                  <p className="text-green-400 text-sm tracking-[4px]">
                    {project.operation}
                  </p>

                  <h3 className="text-3xl font-bold mt-2">
                    {project.title}
                  </h3>

                </div>

                <div className="text-red-400 text-3xl">
                  {open === index ? "−" : "+"}
                </div>

              </button>

              {open === index && (

                <div className="px-8 pb-8 border-t border-green-500/10">

                  <p className="mt-8 text-gray-300 leading-8">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-3 mt-8">

                    {project.tech.map((tech) => (

                      <span
                        key={tech}
                        className="border border-green-500 px-4 py-2 rounded-full text-sm"
                      >
                        {tech}
                      </span>

                    ))}

                  </div>

                  <div className="flex gap-5 mt-10">

                    <a
                      href={project.github}
                      className="border border-green-500 px-6 py-3 rounded-lg hover:bg-green-600 transition"
                    >
                      GitHub
                    </a>

                    <a
                      href={project.demo}
                      className="border border-red-500 px-6 py-3 rounded-lg hover:bg-red-600 transition"
                    >
                      Live Demo
                    </a>

                  </div>

                </div>

              )}

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}