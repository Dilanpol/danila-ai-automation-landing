import ButtonLink from "./ButtonLink";

const linkedInUrl = "https://www.linkedin.com/in/danila-barkar-6a4920362";
const workflowItems = [
  "Capture requests, leads, payments or workflow events",
  "Process data with APIs, AI or workflow rules",
  "Store, route or notify the right person/tool",
  "Automate the next step or prepare a response",
];

const toolItems = [
  "n8n",
  "OpenAI",
  "Claude",
  "Supabase",
  "Telegram Bot API",
  "APIs / Webhooks",
];

export default function Hero() {
  return (
    <section>
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-10 lg:px-12 lg:py-24">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/80 px-3 py-1 text-sm font-semibold uppercase text-teal-700 shadow-sm shadow-slate-950/5">
            <span className="h-2 w-2 rounded-full bg-teal-500" />
            Danila Barkar
          </div>
          <div className="mt-5 max-w-3xl">
            <h1 className="text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl xl:text-6xl">
              Automation &amp; Integration Developer
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
              I build practical automation systems, API integrations, Telegram
              bots, AI-assisted workflows, and internal tools for teams that
              need reliable operational workflows.
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={linkedInUrl}>Message me on LinkedIn</ButtonLink>
            <ButtonLink href="#projects" variant="secondary">
              View projects
            </ButtonLink>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-lg border border-slate-300 bg-white p-4 shadow-xl shadow-slate-950/12 before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-gradient-to-r before:from-teal-500 before:via-sky-500 before:to-violet-500 before:content-[''] sm:p-6">
          <div className="flex flex-col items-start gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-semibold text-slate-950">
              Automation system flow
            </p>
            <span className="rounded-md border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700">
              Practical workflow
            </span>
          </div>
          <div className="mt-5 space-y-3">
            {workflowItems.map((item, index) => (
              <div
                className="flex items-center gap-3 rounded-md border border-slate-200 bg-slate-50 px-3 py-3 shadow-sm shadow-slate-950/5 sm:px-4"
                key={item}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-teal-200 bg-teal-50 text-xs font-semibold text-teal-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-medium text-slate-700">
                  {item}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {toolItems.map((tool) => (
              <span
                className="rounded-md border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 shadow-sm shadow-slate-950/5"
                key={tool}
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
