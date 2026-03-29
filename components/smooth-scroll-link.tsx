"use client";

import { type AnchorHTMLAttributes, type MouseEvent, useRef } from "react";

import { cn } from "@/lib/utils";

interface SmoothScrollLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: `#${string}`;
  offset?: number;
  highlightTarget?: boolean;
}

function easeInOutCubic(value: number) {
  return value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2;
}

export function SmoothScrollLink({
  href,
  offset = 92,
  highlightTarget = true,
  className,
  onClick,
  children,
  ...props
}: SmoothScrollLinkProps) {
  const focusTimeoutRef = useRef<number | null>(null);

  function animateScroll(targetTop: number) {
    const start = window.scrollY;
    const distance = targetTop - start;
    const duration = Math.min(920, Math.max(520, Math.abs(distance) * 0.55));
    const startTime = performance.now();

    const step = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutCubic(progress);

      window.scrollTo({
        top: start + distance * eased,
        behavior: "auto",
      });

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);

    if (event.defaultPrevented) {
      return;
    }

    const id = href.slice(1);
    const target = document.getElementById(id);

    if (!target) {
      return;
    }

    event.preventDefault();

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = window.scrollY + target.getBoundingClientRect().top - offset;

    window.history.pushState(null, "", href);

    if (prefersReducedMotion) {
      window.scrollTo({ top, behavior: "auto" });
    } else {
      animateScroll(top);
    }

    if (!highlightTarget) {
      return;
    }

    target.setAttribute("data-scroll-focused", "true");
    if (focusTimeoutRef.current) {
      window.clearTimeout(focusTimeoutRef.current);
    }
    focusTimeoutRef.current = window.setTimeout(() => {
      target.removeAttribute("data-scroll-focused");
    }, prefersReducedMotion ? 250 : 1100);
  }

  return (
    <a href={href} className={cn("cursor-pointer", className)} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
