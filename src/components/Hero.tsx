export default function Hero() {
  return (
    <section className="mx-auto flex min-h-[72vh] max-w-6xl flex-col justify-center px-6 pt-16 pb-10">
      <p className="mb-4 text-sm uppercase tracking-[0.3em] text-cyan-300">
        AI Developer | Full-Stack & Intelligent Systems
      </p>

      <h1 className="max-w-5xl text-4xl font-bold leading-tight md:text-6xl">
        I build practical AI and web systems that solve real-world problems.
      </h1>

      <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
        I create intelligent applications, dashboards, and automation tools with a focus on clean user experience and useful backend logic.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href="#projects"
          className="rounded-2xl bg-cyan-400 px-6 py-3 font-medium text-slate-950 transition hover:opacity-90"
        >
          View Projects
        </a>

        <a
          href="/resume.pdf"
          download
          className="rounded-2xl border border-cyan-400/30 bg-cyan-400/10 px-6 py-3 font-medium text-cyan-200 transition hover:bg-cyan-400/20"
        >
          Download Resume
        </a>

        <a
          href="#contact"
          className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-medium transition hover:bg-white/10"
        >
          Contact Me
        </a>
      </div>
    </section>
  );
}