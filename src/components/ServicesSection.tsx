import Card from "./Card";
import SectionHeading from "./SectionHeading";

const services = [
  {
    title: "Workflow automation",
    description:
      "Connect tools with n8n, APIs, webhooks, and backend logic to reduce manual work.",
  },
  {
    title: "API integrations",
    description:
      "Connect CRMs, databases, forms, payment tools, AI services, and messaging platforms.",
  },
  {
    title: "Telegram bots",
    description:
      "Build bots for payments, access delivery, alerts, lead handling, and customer workflows.",
  },
  {
    title: "AI-assisted workflows",
    description:
      "Use AI for summaries, classification, draft replies, lead scoring, and repetitive information processing.",
  },
  {
    title: "Internal tools",
    description:
      "Create lightweight dashboards, forms, admin tools, and backend utilities for operational tasks.",
  },
];

export default function ServicesSection() {
  return (
    <section id="work">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-8 sm:py-20 lg:px-12">
        <SectionHeading
          eyebrow="What I Build"
          title="Automation, integrations and internal tools"
          description="I focus on practical systems that connect tools, automate repetitive tasks, and support real operational workflows."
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
