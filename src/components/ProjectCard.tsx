type ProjectCardProps = {
  title: string;
  description: string;
  tech: string[];
  live: string;
  github: string;
};

export default function ProjectCard({
  title,
  description,
  tech,
  live,
  github,
}: ProjectCardProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/30 hover:shadow-cyan-500/10">
      <h3 className="text-2xl font-semibold">{title}</h3>
      <p className="mt-4 leading-7 text-slate-300">{description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {tech.map((item) => (
          <span
            key={item}
            className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="mt-6 flex gap-4">
        <a
          href={live}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl bg-cyan-400 px-4 py-2 font-medium text-slate-950 transition hover:opacity-90"
        >
          Live Demo
        </a>

        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 font-medium transition hover:bg-white/10"
        >
          GitHub
        </a>
      </div>
    </div>
  );
}