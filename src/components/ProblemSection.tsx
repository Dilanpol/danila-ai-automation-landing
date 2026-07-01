import SectionHeading from "./SectionHeading";

export default function ProblemSection() {
  const pains = [
    "Leads are handled manually",
    "CRM updates get forgotten",
    "Client messages are repeated again and again",
    "Team notifications are scattered across tools",
    "Reports take too much time",
    "Routine admin takes time from actual client work",
  ];

  return (
    <section id="problem">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-8 sm:py-20 lg:px-12">
        <SectionHeading
          eyebrow="Problem"
          title="Most businesses do not need a giant AI agent"
          description="They need fewer manual steps, cleaner handoffs, and tools that stop wasting team time."
        />
        <div className="mt-8 h-px w-20 bg-gradient-to-r from-teal-500 to-transparent" />
        <ul className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {pains.map((pain) => (
            <li
              className="flex items-start gap-3 rounded-lg border border-slate-300 bg-white p-4 text-sm leading-6 text-slate-700 shadow-md shadow-slate-950/8 sm:text-base"
              key={pain}
            >
              <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-50 ring-1 ring-teal-200">
                <span className="h-2 w-2 rounded-full bg-teal-600" />
              </span>
              <span>{pain}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 max-w-3xl rounded-lg border border-teal-200 bg-gradient-to-r from-teal-50 to-sky-50 px-4 py-4 shadow-md shadow-teal-950/5 sm:mt-8 sm:px-5">
          <p className="text-sm font-semibold uppercase text-teal-700">
            Working principle
          </p>
          <p className="mt-2 leading-7 text-slate-700">
            The goal is simple: remove repetitive steps before they turn into
            bottlenecks.
          </p>
        </div>
      </div>
    </section>
  );
}
