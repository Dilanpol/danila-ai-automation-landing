import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
};

const variantClasses = {
  primary: "bg-slate-950 !text-white shadow-sm shadow-slate-950/10 hover:bg-slate-800",
  secondary:
    "border border-slate-300 bg-white !text-slate-950 shadow-sm shadow-slate-950/5 hover:border-slate-400 hover:bg-slate-50",
};

export default function ButtonLink({
  href,
  children,
  variant = "primary",
}: ButtonLinkProps) {
  const isExternal = href.startsWith("http");

  return (
    <a
      className={`inline-flex min-h-11 w-full items-center justify-center rounded-md px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 sm:w-auto ${variantClasses[variant]}`}
      href={href}
      rel={isExternal ? "noreferrer" : undefined}
      target={isExternal ? "_blank" : undefined}
    >
      {children}
    </a>
  );
}
