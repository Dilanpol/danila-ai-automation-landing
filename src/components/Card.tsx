import type { ReactNode } from "react";

type CardProps = {
  title: string;
  description?: string;
  children?: ReactNode;
  href?: string;
  accent?: boolean;
  badge?: string;
};

export default function Card({
  title,
  description,
  children,
  href,
  accent = false,
  badge,
}: CardProps) {
  const content = (
    <div className="flex h-full flex-col">
      {badge ? (
        <span className="mb-4 inline-flex w-fit rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
          {badge}
        </span>
      ) : null}
      <h3 className="text-xl font-semibold text-slate-950">{title}</h3>
      {description ? (
        <p className="mt-3 leading-7 text-slate-600">{description}</p>
      ) : null}
      {children ? (
        <div className="mt-5 flex flex-1 flex-col text-sm text-slate-500">
          {children}
        </div>
      ) : null}
    </div>
  );

  const className = [
    "group relative block h-full overflow-hidden rounded-lg border bg-white p-5 shadow-md transition-[border-color,box-shadow] hover:border-teal-400 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 sm:p-6",
    accent
      ? "border-teal-300 shadow-teal-950/10 before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-gradient-to-r before:from-teal-500 before:via-sky-500 before:to-violet-500 before:content-['']"
      : "border-slate-300 shadow-slate-950/10 hover:shadow-slate-950/15",
  ].join(" ");

  if (href) {
    const isExternal = href.startsWith("http");

    return (
      <a
        className={className}
        href={href}
        rel={isExternal ? "noreferrer" : undefined}
        target={isExternal ? "_blank" : undefined}
      >
        {content}
      </a>
    );
  }

  return <article className={className}>{content}</article>;
}
