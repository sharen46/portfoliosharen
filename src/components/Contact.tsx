export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-14 pb-20">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-lg backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30">
        <h2 className="text-3xl font-bold">Contact</h2>
        <p className="mt-4 max-w-2xl text-slate-300">
          Feel free to reach out for collaboration, internship, or full-time opportunities.
        </p>

        <div className="mt-8 space-y-3 text-slate-200">
          <p>Email: sharen.vengu@outlook.com</p>
        <p>
  LinkedIn:{' '}
  <a
    href="https://www.linkedin.com/in/sharen-vengu-120784208/"
    target="_blank"
    rel="noopener noreferrer"
    className="text-cyan-300 transition hover:text-cyan-200 hover:underline"
  >
    sharen-vengu-120784208
  </a>
</p>
          <p>Phone Number: 0166363432</p>
        </div>
      </div>
    </section>
  );
}
