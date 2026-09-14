import type { ButtonHTMLAttributes } from "react";

export function ActionButton({ className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`rounded-full bg-cyan px-6 py-3.5 font-semibold text-night transition-colors hover:bg-cream disabled:cursor-not-allowed disabled:opacity-60 ${className}`} {...props} />;
}