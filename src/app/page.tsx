import Image from "next/image";

const Page = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white">

      {/* ===== Navbar ===== */}
      <nav className="fixed top-0 left-0 w-full backdrop-blur bg-black/50 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-xl font-bold text-indigo-400">Tehreem.dev</h1>
          <div className="space-x-6 text-sm">
            <a href="#about" className="hover:text-indigo-400">About</a>
            <a href="#skills" className="hover:text-indigo-400">Skills</a>
            <a href="#projects" className="hover:text-indigo-400">Projects</a>
            <a href="#contact" className="hover:text-indigo-400">Contact</a>
          </div>
        </div>
      </nav>

      {/* ===== Hero Section ===== */}
      <section className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 px-6">
        <div className="text-center md:text-left max-w-xl">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Hi, I’m <span className="text-indigo-400">Tehreem</span> 👋
          </h2>
          <p className="mt-4 text-zinc-400">
            Frontend Developer specializing in Next.js, TypeScript & Tailwind CSS.
            I build modern, fast & beautiful web experiences.
          </p>

          <div className="mt-6 flex gap-4 justify-center md:justify-start">
            <a
              href="#projects"
              className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 rounded-xl font-semibold"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border border-indigo-500 rounded-xl hover:bg-indigo-500/10"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-indigo-500">
          <Image
            src="/tehreem.jpeg"   // public/profile.jpg
            alt="Tehreem Ashraf"
            fill
            className="object-cover"
          />
        </div>
      </section>

      {/* ===== About ===== */}
      <section id="about" className="max-w-5xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold mb-6 text-indigo-400">About Me</h3>
        <p className="text-zinc-400 leading-relaxed">
          I’m a passionate frontend developer who loves turning ideas into
          interactive user interfaces. My focus is writing clean, scalable
          and performance-optimized code using modern technologies.
        </p>
      </section>

      {/* ===== Skills ===== */}
      <section id="skills" className="bg-zinc-900/50 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-10 text-indigo-400">Skills</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              "Next.js",
              "React",
              "TypeScript",
              "Tailwind CSS",
              "JavaScript",
              "HTML",
              "CSS",
              "Git",
            ].map((skill) => (
              <div
                key={skill}
                className="p-4 rounded-xl bg-black/60 border border-zinc-700 text-center hover:border-indigo-400 transition"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Projects ===== */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold mb-10 text-indigo-400">Projects</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="p-6 rounded-2xl bg-zinc-900 border border-zinc-700 hover:border-indigo-400 transition"
            >
              <h4 className="text-xl font-semibold mb-2">
                Project {item}
              </h4>
              <p className="text-zinc-400 text-sm mb-4">
                Modern responsive website built with Next.js & Tailwind CSS.
              </p>
              <button className="text-indigo-400 hover:underline">
                View Project →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Contact ===== */}
      <section id="contact" className="bg-zinc-900/50 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-6 text-indigo-400">
            Contact Me
          </h3>
          <p className="text-zinc-400 mb-8">
            Have a project in mind or want to collaborate?
          </p>

          <form className="space-y-4 max-w-md mx-auto">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 rounded-xl bg-black border border-zinc-700 focus:outline-none focus:border-indigo-400"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-3 rounded-xl bg-black border border-zinc-700 focus:outline-none focus:border-indigo-400"
            />
            <textarea
              placeholder="Your Message"
              className="w-full px-4 py-3 rounded-xl bg-black border border-zinc-700 focus:outline-none focus:border-indigo-400"
              rows={4}
            />
            <button
              type="submit"
              className="w-full py-3 bg-indigo-500 hover:bg-indigo-600 rounded-xl font-semibold"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="text-center py-6 text-zinc-500 text-sm">
        © {new Date().getFullYear()} Tehreem. All rights reserved.
      </footer>
    </main>
  );
};

export default Page;
