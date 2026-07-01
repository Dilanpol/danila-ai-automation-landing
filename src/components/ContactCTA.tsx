import ButtonLink from "./ButtonLink";

const links = [
  {
    label: "Message me on LinkedIn",
    href: "https://www.linkedin.com/in/danila-barkar-6a4920362",
  },
  {
    label: "Email me",
    href: "mailto:Danila.Barkar@gmail.com",
  },
  {
    label: "View GitHub",
    href: "https://github.com/Dilanpol",
  },
];

export default function ContactCTA() {
  return (
    <section id="contact">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="relative overflow-hidden rounded-lg border border-teal-200 bg-[linear-gradient(135deg,_#ecfeff_0%,_#f8fafc_55%,_#eef2ff_100%)] p-5 shadow-xl shadow-teal-950/10 before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-gradient-to-r before:from-teal-500 before:via-sky-500 before:to-violet-500 before:content-[''] sm:p-8 lg:p-10">
          <h2 className="max-w-2xl text-2xl font-semibold leading-tight text-slate-950 sm:text-4xl">
            Have a repetitive workflow that eats too much time?
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Send me a workflow you want to simplify. I&apos;ll look at it and
            tell you what can be automated, what should stay manual, and where
            the quickest win might be.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {links.map((link, index) => (
              <ButtonLink
                href={link.href}
                key={link.href}
                variant={index === 0 ? "primary" : "secondary"}
              >
                {link.label}
              </ButtonLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
