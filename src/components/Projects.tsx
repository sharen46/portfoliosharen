import ProjectCard from './ProjectCard';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-14">
      <div className="mb-8">
        <h2 className="text-3xl font-bold">Projects</h2>
        <p className="mt-3 text-slate-300">
          A few projects that show my interest in AI systems, dashboards, and practical web applications.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}