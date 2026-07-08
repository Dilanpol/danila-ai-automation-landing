import SectionHeading from "./SectionHeading";

const techGroups = [
  {
    title: "Automation",
    tools: ["n8n", "webhooks", "REST APIs"],
  },
  {
    title: "AI",
    tools: ["OpenAI", "Claude", "Google Gemini"],
  },
  {
    title: "Backend",
    tools: ["Node.js", "Python", "Supabase"],
  },
  {
    title: "Bots",
    tools: ["Telegram Bot API"],
  },
  {
    title: "Deployment",
    tools: ["Railway", "Vercel"],
  },
];

export default function TechStackSection() {
  return (
    <section id="stack">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-8 sm:py-20 lg:px-12">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Tools I use to build automations, integrations and internal tools"
          description="I use practical tools for workflows, bots, AI integrations, backend logic, and deployment."
        />
        <div className="mt-6 grid items-stretch gap-4 sm:mt-8 sm:grid-cols-2 lg:grid-cols-5">
          {techGroups.map((group) => (
            <div
              className="rounded-lg border border-slate-300 bg-white p-5 shadow-md shadow-slate-950/8"
              key={group.title}
            >
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-teal-500" />
                <h3 className="text-sm font-semibold text-slate-950">
                  {group.title}
                </h3>
              </div>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.tools.map((tool) => (
                  <li
                    className="max-w-full break-words rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800"
                    key={tool}
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
