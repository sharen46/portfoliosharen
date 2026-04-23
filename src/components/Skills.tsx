const skills = [
  'PHP',
  'Laravel',
  'Yii2',
  'React.js',
  'JavaScript',
  'Python',
  'HTML5',
  'CSS',
  'Tailwind CSS',
  'jQuery',
  'AJAX',
  'REST APIs',
  'OCR',
  'Intelligent Document Processing',
  'MySQL',
  'Git',
  'Postman',
  'Figma',
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-14">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-lg backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30">
        <h2 className="text-3xl font-bold">Skills</h2>

        <div className="mt-8 flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-400/30 hover:bg-cyan-400/10 hover:text-cyan-200"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}