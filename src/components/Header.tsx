const navItems = [
  { label: "Work", href: "#work", mobileClassName: "max-[360px]:hidden" },
  { label: "Projects", href: "#projects", mobileClassName: "" },
  { label: "Process", href: "#process", mobileClassName: "max-[430px]:hidden" },
  { label: "Contact", href: "#contact", mobileClassName: "" },
];

const linkedInUrl = "https://www.linkedin.com/in/danila-barkar-6a4920362";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 shadow-sm shadow-slate-950/5 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8 sm:py-4 lg:px-12">
        <a
          className="text-base font-semibold text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
          href="#top"
        >
          Danila Barkar
        </a>
        <div className="flex items-center gap-4">
          <nav aria-label="Main navigation">
            <ul className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium text-slate-600 sm:gap-x-5">
              {navItems.map((item) => (
                <li className={item.mobileClassName} key={item.href}>
                  <a
                    className="inline-flex min-h-10 items-center hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
                    href={item.href}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            className="hidden min-h-10 items-center rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-950 shadow-sm shadow-slate-950/5 hover:border-teal-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 md:inline-flex"
            href={linkedInUrl}
            rel="noreferrer"
            target="_blank"
          >
            Message me
          </a>
        </div>
      </div>
    </header>
  );
}
