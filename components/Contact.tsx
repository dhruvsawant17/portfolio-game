export default function Contact() {
  return (
    <section
     id="contact"
     className="min-h-screen bg-[#050505] text-white flex items-center justify-center px-8">
      <div className="max-w-5xl w-full">

        <p className="text-green-400 tracking-[6px] uppercase">
          Headquarters
        </p>

        <h2 className="text-6xl font-black mt-4">
          CONTACT HQ
        </h2>

        <div className="mt-6 h-1 w-28 bg-red-600"></div>

        <div className="mt-16 grid md:grid-cols-2 gap-8">

          <div className="border border-green-500 rounded-xl p-8">
            <h3 className="text-2xl font-bold">EMAIL</h3>
            <p className="mt-4 text-gray-300">
              your@email.com
            </p>
          </div>

          <div className="border border-green-500 rounded-xl p-8">
            <h3 className="text-2xl font-bold">LINKEDIN</h3>
            <p className="mt-4 text-gray-300">
              linkedin.com/in/yourprofile
            </p>
          </div>

          <div className="border border-green-500 rounded-xl p-8">
            <h3 className="text-2xl font-bold">GITHUB</h3>
            <p className="mt-4 text-gray-300">
              github.com/yourusername
            </p>
          </div>

          <div className="border border-red-500 rounded-xl p-8">
            <h3 className="text-2xl font-bold">STATUS</h3>
            <p className="mt-4 text-green-400">
              AVAILABLE FOR WORK
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}