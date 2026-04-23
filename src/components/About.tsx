export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-12">
      <div className="grid gap-6 md:grid-cols-[1.5fr_1fr]">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/30 hover:shadow-lg hover:shadow-cyan-500/10 md:p-10">
          <h2 className="text-3xl font-bold md:text-4xl">About Me</h2>
          <p className="mt-6 text-lg leading-9 text-slate-300">
            I am a results-driven AI-enabled software developer with strong experience in full-stack web development using PHP, Laravel, Yii2, and React.js. My work focuses on building practical systems such as OCR-driven workflows, intelligent document solutions, API-integrated platforms, and responsive dashboards. I enjoy creating scalable applications that reduce manual work and improve real-world business processes.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/30 hover:shadow-lg hover:shadow-cyan-500/10">
          <h3 className="text-xl font-semibold">Quick Info</h3>

          <div className="mt-6 space-y-4 text-slate-300">
            <p><span className="font-medium text-white">Focus:</span> AI Systems, OCR, Full-Stack Web Apps</p>
            <p><span className="font-medium text-white">Stack:</span> React.js, Laravel, Yii2, Python, REST APIs</p>
            <p><span className="font-medium text-white">Strength:</span> Intelligent workflows and practical system building</p>
          </div>
        </div>
      </div>
    </section>
  );
}