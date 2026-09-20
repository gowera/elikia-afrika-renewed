import type { AnchorHTMLAttributes, MouseEvent } from "react";

export function navigate(to: string): void {
  window.location.hash = to === "/" ? "/" : to;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { to: string };

export function Link({ to, onClick, ...props }: LinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(to);
  }

  return <a {...props} href={`#${to}`} onClick={handleClick} />;
}