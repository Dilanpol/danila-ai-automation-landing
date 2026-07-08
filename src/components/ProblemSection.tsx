import SectionHeading from "./SectionHeading";

export default function ProblemSection() {
  const pains = [
    "Leads or requests are handled manually",
    "CRM or database updates get forgotten",
    "Payments, access or notifications need manual work",
    "Data moves between tools by copy-paste",
    "Reports or summaries take too much time",
    "Internal workflows depend on scattered tools",
  ];

  return (
    <section id="problem">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-8 sm:py-20 lg:px-12">
        <SectionHeading
          eyebrow="Problem"
          title="Where automation and integrations help"
          description="Many teams do not need a huge AI system. They need reliable workflows, cleaner handoffs, connected tools, and fewer repetitive manual steps."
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
            Build the smallest reliable system that removes repetitive work and
            can be improved after real usage.
          </p>
        </div>
      </div>
    </section>
  );
}
