import Card from "./Card";
import SectionHeading from "./SectionHeading";

const services = [
  {
    title: "Lead management systems",
    description:
      "Capture, qualify, summarize, and route incoming leads so sales teams can respond faster.",
  },
  {
    title: "Telegram bots",
    description:
      "Automate payments, access delivery, alerts, and simple customer interactions inside Telegram.",
  },
  {
    title: "AI assistants",
    description:
      "AI assistants for customer questions, internal knowledge, document review, and repetitive support workflows.",
  },
  {
    title: "Workflow automation",
    description:
      "Connect tools with n8n, APIs, webhooks, and backend logic to reduce copy-paste work.",
  },
  {
    title: "Custom internal tools",
    description:
      "Create lightweight dashboards, scripts, and admin tools for workflows that do not fit off-the-shelf software.",
  },
];

export default function ServicesSection() {
  return (
    <section id="work">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-8 sm:py-20 lg:px-12">
        <SectionHeading
          eyebrow="What I Build"
          title="Automation systems for real business workflows"
          description="I focus on small, useful systems that connect tools, handle repetitive tasks, and make daily operations easier to manage."
        />
        <div className="mt-6 grid items-stretch gap-4 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div key={service.title}>
              <Card
                accent={index === 0}
                badge={index === 0 ? "Core workflow" : undefined}
                description={service.description}
                title={service.title}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
