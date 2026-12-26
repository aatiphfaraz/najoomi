import React from "react";
import Link from "next/link";
import clsx from "clsx";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  /** Optional link shown on the right (desktop) / below (mobile). */
  action?: { href: string; label: string };
  align?: "left" | "center";
  as?: "h1" | "h2";
  onDark?: boolean;
  className?: string;
}

/** Eyebrow + serif heading + optional lead line, with an optional "view all" link. */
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
    <div
      className={clsx(
        "mb-8 md:mb-11 flex flex-col gap-5",
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <div className={clsx(centered && "flex flex-col items-center")}>
        {eyebrow && <div className={clsx("eyebrow mb-3", onDark && "eyebrow-on-dark")}>{eyebrow}</div>}
        <Tag className={clsx("h-section", onDark && "!text-white")}>{title}</Tag>
        {lead && <p className={clsx("lead mt-3 max-w-xl", onDark && "!text-[#b9cbd6]")}>{lead}</p>}
      </div>
      {action && (
        <Link href={action.href} className={clsx("link-underline self-start md:self-auto whitespace-nowrap", onDark && "!text-white")}>
          {action.label}
        </Link>
      )}
    </div>
  );
}
