import SectionHeading from "./SectionHeading";

const steps = [
  {
    title: "Map the workflow",
    description:
      "Understand inputs, outputs, tools, people, data, and where work gets stuck.",
  },
  {
    title: "Find repetitive steps",
    description:
      "Identify repeated actions, manual handoffs, copy-paste work, and fragile processes.",
  },
  {
    title: "Build a small reliable system",
    description: "Create the simplest useful automation or integration first.",
  },
  {
    title: "Test with real data",
    description:
      "Check edge cases, broken inputs, permissions, and how the system behaves in practice.",
  },
  {
    title: "Improve after feedback",
    description:
      "Refine the workflow after seeing how it works in real usage.",
  },
];

export default function ProcessSection() {
  return (
    <section id="process">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-8 sm:py-20 lg:px-12">
        <SectionHeading
          eyebrow="How I Work"
          title="I start with the workflow, not the buzzword"
          description="Before building anything, I look at how the process actually moves between people, tools, data, and decisions."
        />
        <ol className="mt-6 grid items-stretch gap-4 sm:mt-8 sm:grid-cols-2 lg:grid-cols-6">
          {steps.map((step, index) => (
            <li
              className={`relative rounded-lg border border-slate-300 bg-white p-5 shadow-md shadow-slate-950/8 sm:p-6 ${
                index > 2 ? "lg:col-span-3" : "lg:col-span-2"
              }`}
              key={step.title}
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-teal-200 bg-teal-50 text-sm font-semibold text-teal-700 shadow-sm shadow-teal-950/5">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-semibold text-slate-950">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
