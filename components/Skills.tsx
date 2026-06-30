export default function Skills() {
  const skills = [
    "Python",
    "C++",
    "Java",
    "SQL",
    "Next.js",
    "React",
    "Tailwind CSS",
    "Git",
    "Machine Learning",
    "Deep Learning",
    "Generative AI",
    "Prompt Engineering",
    "OpenCV",
    "TensorFlow",
    "Scikit-Learn",
    "FastAPI",
  ];

  return (
    <section
      id="skills"
      className="min-h-screen bg-[#070707] text-white py-24 px-8"
    >
      <div className="max-w-7xl mx-auto">

        <p className="text-green-400 tracking-[6px] uppercase">
          Weapon Arsenal
        </p>

        <h2 className="text-6xl font-black mt-4">
          TECH STACK
        </h2>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {skills.map((skill) => (

            <div
              key={skill}
              className="group rounded-xl border border-green-500/30 bg-black/40 p-8 text-center hover:border-red-500 hover:scale-105 transition-all duration-300"
            >

              <div className="text-4xl mb-4">
                ⚡
              </div>

              <h3 className="text-xl font-bold">
                {skill}
              </h3>

              <div className="mt-5 h-[2px] w-0 bg-red-500 group-hover:w-full transition-all duration-500"></div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}