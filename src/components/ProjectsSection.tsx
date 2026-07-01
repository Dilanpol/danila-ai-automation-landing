import Card from "./Card";
import SectionHeading from "./SectionHeading";

const projects = [
  {
    title: "Telegram Payment & Access Bot",
    description:
      "Automates payment confirmation and access delivery for private communities or digital products.",
    automates:
      "Payment checks, access approval, user status updates, and Telegram delivery flows.",
    stack: [
      "Python",
      "Aiogram",
      "SQLite",
      "Telegram Bot API",
      "payment integrations",
    ],
    value:
      "Reduces manual payment verification and access management work.",
    href: "https://github.com/Dilanpol/telegram-payment-access-bot",
    featured: false,
  },
  {
    title: "AI Lead Management System",
    description:
      "Analyzes incoming leads, classifies priority and category, creates AI summaries, and stores structured data in Supabase.",
    automates:
      "Lead triage, priority scoring, categorization, summaries, and structured storage.",
    stack: [
      "Node.js",
      "n8n",
      "Google Gemini AI",
      "Supabase",
      "webhooks",
      "backend/API integration",
    ],
    value:
      "Reduces manual lead triage and helps sales teams handle new opportunities faster.",
    href: "https://github.com/Dilanpol/ai-lead-management-system",
    featured: true,
  },
  {
    title: "AI Resume Analyzer",
    description:
      "Compares resumes with job descriptions, finds gaps, suggests improvements, and generates cover letters.",
    automates:
      "Resume review, job matching, improvement suggestions, and cover letter generation.",
    stack: ["JavaScript", "Node.js", "REST APIs", "AI integrations", "PDF export"],
    value:
      "Helps users review applications faster and improve job-specific materials.",
    href: "https://github.com/Dilanpol/ai-resume-analyzer",
    featured: false,
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-8 sm:py-20 lg:px-12">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Selected automation projects"
          description="A few practical projects that show how I build systems around real workflows, not just AI demos."
        />
        <div className="mt-6 grid items-stretch gap-4 sm:mt-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card
              accent={project.featured}
              badge={project.featured ? "Most relevant for agencies" : undefined}
              description={project.description}
              href={project.href}
              key={project.title}
              title={project.title}
            >
              <div className="flex flex-1 flex-col">
                <dl className="space-y-3.5">
                  <div className="min-w-0 border-l-2 border-teal-200 pl-3">
                    <dt className="text-xs font-semibold uppercase text-slate-500">
                      Automates
                    </dt>
                    <dd className="mt-1 leading-6 text-slate-600">
                      {project.automates}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold uppercase text-slate-500">
                      Tech stack
                    </dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {project.stack.map((tool) => (
                        <span
                          className="max-w-full break-words rounded-md border border-slate-200 bg-slate-50/80 px-2 py-1 text-xs font-medium text-slate-700"
                          key={tool}
                        >
                          {tool}
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div className="min-w-0 rounded-md bg-teal-50/65 px-3 py-2.5 ring-1 ring-teal-100">
                    <dt className="text-xs font-semibold uppercase text-teal-700">
                      Business value
                    </dt>
                    <dd className="mt-1 leading-6 text-slate-700">
                      {project.value}
                    </dd>
                  </div>
                </dl>
                <span className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-md border border-slate-300 bg-white px-3 py-2 font-semibold text-slate-950 shadow-sm shadow-slate-950/5 group-hover:border-teal-300 sm:w-fit md:mt-auto">
                  View repository
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
