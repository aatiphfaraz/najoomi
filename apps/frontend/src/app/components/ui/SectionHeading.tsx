import React from "react";
import Link from "next/link";
import clsx from "clsx";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  /** Optional link shown at the right of the heading row. On phones it shortens to "View all". */
  action?: { href: string; label: string };
  align?: "left" | "center";
  as?: "h1" | "h2";
  onDark?: boolean;
  className?: string;
}

/** Serif heading with an optional eyebrow, lead line and "view all" link. The lead is hidden on phones to save scroll depth. */
export default function SectionHeading({
  eyebrow,
  title,
  lead,
  action,
  align = "left",
  as: Tag = "h2",
  onDark = false,
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={clsx("mb-5 md:mb-7", centered && "flex flex-col items-center text-center", className)}>
      {eyebrow && <div className={clsx("eyebrow mb-2", onDark && "eyebrow-on-dark")}>{eyebrow}</div>}
      <div className={clsx("flex items-end gap-4", !centered && "justify-between")}>
        <Tag className={clsx("h-section", onDark && "!text-white")}>{title}</Tag>
        {action && (
          <Link
            href={action.href}
            className={clsx("link-underline mb-1 shrink-0 whitespace-nowrap text-sm md:text-[0.95rem]", onDark && "!text-white")}
          >
            <span className="sm:hidden">View all</span>
            <span className="hidden sm:inline">{action.label}</span>
          </Link>
        )}
      </div>
      {lead && <p className={clsx("lead mt-2 hidden max-w-xl md:block", onDark && "!text-[#b9cbd6]")}>{lead}</p>}
    </div>
  );
}
