import React from "react";
import clsx from "clsx";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "underline" | "golden" | "outline";
  size?: "md" | "sm";
  className?: string;
}

/**
 * Reusable Button.
 * - `primary`: solid deep blue (default action on light backgrounds)
 * - `golden`: gold gradient (the main call to action, used on dark backgrounds)
 * - `outline`: blue outline on light backgrounds
 * - `secondary`: light outline for dark backgrounds
 * - `underline`: text link with a gold underline
 *
 * The same looks are available as plain classes (`btn btn-gold`, `btn btn-blue`,
 * `btn btn-outline`, `btn btn-outline-light`) for links that should look like buttons.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", children, ...props }, ref) => {
    const variants = {
      primary: "btn btn-blue",
      golden: "btn btn-gold",
      outline: "btn btn-outline",
      secondary: "btn btn-outline-light",
      underline: "link-underline cursor-pointer bg-transparent",
    };
    const classes = clsx(variants[variant], size === "sm" && variant !== "underline" && "btn-sm", className);
    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export default Button;
