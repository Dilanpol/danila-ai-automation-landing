const links = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/danila-barkar-6a4920362",
  },
  {
    label: "GitHub",
    href: "https://github.com/Dilanpol",
  },
  {
    label: "Email",
    href: "mailto:Danila.Barkar@gmail.com",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/70 bg-white/35 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <div>
          <p className="font-semibold text-slate-950">Danila Barkar</p>
          <p className="mt-1 text-slate-500">
            Automation &amp; Integration Developer
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-slate-600">
            {links.map((link) => {
              const isExternal = link.href.startsWith("http");

              return (
                <li key={link.href}>
                  <a
                    className="inline-flex min-h-10 items-center hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
                    href={link.href}
                    rel={isExternal ? "noreferrer" : undefined}
                    target={isExternal ? "_blank" : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
