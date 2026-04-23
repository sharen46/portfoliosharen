export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-14">
      <div className="mb-8">
        <h2 className="text-3xl font-bold">Experience</h2>
        <p className="mt-3 text-slate-300">
          My experience includes AI automation, full-stack development, OCR workflows, API integration, and practical business system development.
        </p>
      </div>

      <div className="grid gap-6">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/30 hover:shadow-cyan-500/10">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <h3 className="text-2xl font-semibold">AI Automation Engineer — SRKK</h3>
            <span className="text-sm text-cyan-300">Current</span>
          </div>

          <ul className="mt-6 space-y-3 text-slate-300">
            <li>• Assist in delivering customer solutions using SharePoint, Power Apps, Power Automate, Copilot Studio, and other Microsoft tools.</li>
            <li>• Create and maintain documentation for workflows, automation processes, and project progress.</li>
            <li>• Support testing and quality activities for applications and automation flows.</li>
            <li>• Contribute to custom solutions using SPFx, JavaScript, ReactJS, TypeScript, and jQuery.</li>
            <li>• Explore and implement AI enhancements using Azure Cognitive Services, Azure OpenAI, and OpenAI APIs for chatbots, document processing, and NLP-related features.</li>
            <li>• Participate in client workshops and meetings while contributing ideas to improve project outcomes.</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/30 hover:shadow-cyan-500/10">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <h3 className="text-2xl font-semibold">Junior Software Developer — BusinessBoosters Sdn Bhd</h3>
            <span className="text-sm text-cyan-300">Oct 2024 – March 2026</span>
          </div>

          <ul className="mt-6 space-y-3 text-slate-300">
            <li>• Automated receipt and invoice processing using OCR, reducing manual data entry by more than 70%.</li>
            <li>• Built secure file upload systems with validation, previews, and API integration.</li>
            <li>• Converted legacy frontends into React.js for better maintainability and scalability.</li>
            <li>• Built responsive dashboards using React.js and REST APIs.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}