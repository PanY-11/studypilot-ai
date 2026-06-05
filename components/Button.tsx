import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary";
};

export function Button({
  children,
  href,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const styles =
    variant === "primary"
      ? "bg-gradient-to-r from-ocean to-mint text-white shadow-glow hover:-translate-y-0.5 hover:shadow-blue-600/30"
      : "border border-slate-200 bg-white/90 text-ink shadow-sm hover:-translate-y-0.5 hover:border-blue-200 hover:bg-white hover:shadow-md";

  return (
    <Link
      className={`inline-flex min-h-12 items-center justify-center rounded-xl px-6 text-sm font-bold transition duration-200 ${styles} ${className}`}
      href={href}
      {...props}
    >
      {children}
    </Link>
  );
}
