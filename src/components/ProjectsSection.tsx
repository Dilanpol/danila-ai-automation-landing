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
  stack: string[];
  value: string;
  links: ProjectLink[];
  featured: boolean;
};

const projects: Project[] = [
  {
    title: "AI Lead Management & Qualification System",
    description:
      "AI-powered lead workflow that analyzes incoming leads, classifies priority and business category, creates summaries, and stores structured results.",
    stack: [
      "Node.js",
      "n8n",
      "Google Gemini",
      "Supabase",
      "REST APIs",
      "webhooks",
    ],
    value:
      "Helps teams reduce manual lead triage and respond to new opportunities faster.",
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
    title: "Agency Client Intake Automation Demo",
    description:
      "Production-like intake system that captures client requests, validates form data, generates AI-style lead analysis, stores structured leads in Supabase, sends Telegram notifications, and prepares draft replies.",
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Telegram Bot API",
      "Vercel",
      "API routes",
    ],
    value: "Helps agencies respond faster and reduce manual lead handling.",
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
    title: "Telegram Payment & Access Bot",
    description:
      "Telegram bot that automates user onboarding, payment confirmation, private group access, and basic access management.",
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
      <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-14 sm:px-8 sm:pb-28 sm:pt-20 lg:px-12 lg:pb-32 lg:pt-24">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Selected technical projects"
          description="A few practical projects that show how I build systems around real workflows, not just AI demos."
        />
        <div className="mt-8 grid items-stretch gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-8">
          {projects.map((project) => (
            <Card
              accent={project.featured}
              badge={project.featured ? "Most relevant for agencies" : undefined}
              className="lg:min-h-[34rem]"
              description={project.description}
              key={project.title}
              padding="spacious"
              spacing="spacious"
              title={project.title}
            >
              <div className="flex flex-1 flex-col">
                <dl className="space-y-5">
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold uppercase text-slate-500">
                      Tech stack
                    </dt>
                    <dd className="mt-3 flex flex-wrap gap-2">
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
                  <div className="min-w-0 rounded-md bg-teal-50/65 px-3.5 py-3 ring-1 ring-teal-100">
                    <dt className="text-xs font-semibold uppercase text-teal-700">
                      System value
                    </dt>
                    <dd className="mt-1 leading-6 text-slate-700">
                      {project.value}
                    </dd>
                  </div>
                </dl>
                <div className="mt-7 flex flex-wrap gap-2 md:mt-auto md:pt-7">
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
