import ButtonLink from "./ButtonLink";
import Card from "./Card";
import SectionHeading from "./SectionHeading";

type ProjectLink = {
  href: string;
  label: string;
  variant: "primary" | "secondary";
};

type Project = {
  title: string;
  description: string;
  automates: string;
  stack: string[];
  value: string;
  links: ProjectLink[];
  featured: boolean;
};

const projects: Project[] = [
  {
    title: "Agency Client Intake Automation Demo",
    description:
      "A production-like demo for agencies that automates client request intake: form validation, AI-style analysis, Supabase lead storage, Telegram team notifications and draft reply generation.",
    automates:
      "Client intake, validation, service type, priority and lead quality detection, lead storage, team notifications, and draft replies.",
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Telegram Bot API",
      "Vercel",
      "API routes",
    ],
    value:
      "Helps agencies capture requests, notify teams, and prepare replies without manual copy-paste.",
    links: [
      {
        href: "https://agency-client-intake-automation-dem.vercel.app",
        label: "Live demo",
        variant: "primary",
      },
      {
        href: "https://github.com/Dilanpol/agency-client-intake-automation-demo",
        label: "GitHub",
        variant: "secondary",
      },
    ],
    featured: true,
  },
  {
    title: "AI Lead Management & Qualification System",
    description:
      "AI-powered lead management system that analyzes incoming leads, classifies priority and business category, creates AI summaries, and stores structured lead data in Supabase.",
    automates:
      "Lead triage, priority scoring, categorization, summaries, and structured storage.",
    stack: [
      "Node.js",
      "n8n",
      "Google Gemini",
      "Supabase",
      "REST APIs",
      "webhooks",
    ],
    value:
      "Reduces manual lead triage and helps sales teams handle new opportunities faster.",
    links: [
      {
        href: "https://github.com/Dilanpol/ai-lead-management-system",
        label: "GitHub",
        variant: "secondary",
      },
    ],
    featured: false,
  },
  {
    title: "Telegram Payment & Access Bot",
    description:
      "Telegram bot that automates user onboarding, payment flow, access confirmation and private group invite delivery for communities, courses or digital products.",
    automates:
      "Payment checks, onboarding, access confirmation, user status updates, and invite delivery.",
    stack: [
      "Python",
      "Aiogram",
      "SQLite",
      "Telegram Bot API",
      "payment integrations",
    ],
    value:
      "Reduces manual payment verification and access management work.",
    links: [
      {
        href: "https://github.com/Dilanpol/telegram-payment-access-bot",
        label: "GitHub",
        variant: "secondary",
      },
    ],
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
                <div className="mt-5 flex flex-wrap gap-2 md:mt-auto">
                  {project.links.map((link) => (
                    <ButtonLink
                      href={link.href}
                      key={link.href}
                      variant={link.variant}
                    >
                      {link.label}
                    </ButtonLink>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
