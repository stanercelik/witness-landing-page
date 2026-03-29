"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, CheckCircle2, CircleAlert, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Confetti, type ConfettiRef } from "@/components/ui/confetti";
import { Input } from "@/components/ui/input";
import { ShineBorder } from "@/components/ui/shine-border";
import type { WaitlistFormState } from "@/types";

interface WaitlistFormProps {
  compact?: boolean;
  source: string;
}

export function WaitlistForm({ compact = false, source }: WaitlistFormProps) {
  const [state, setState] = useState<WaitlistFormState>("idle");
  const [message, setMessage] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const confettiRef = useRef<ConfettiRef>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!message || state === "submitting" || state === "idle") {
      return;
    }

    const timeout = window.setTimeout(() => {
      setMessage("");
      setState("idle");
    }, 3600);

    return () => window.clearTimeout(timeout);
  }, [message, state]);

  useEffect(() => {
    if (state !== "success") {
      return;
    }

    confettiRef.current?.fire({
      particleCount: 110,
      spread: 78,
      startVelocity: 28,
      scalar: 0.9,
      ticks: 180,
      gravity: 0.88,
      colors: ["#1A1A18", "#F7D071", "#DFC8A8", "#CDE7DB"],
    });
  }, [state]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const payload = {
      email: String(formData.get("email") ?? ""),
      firstName: String(formData.get("firstName") ?? ""),
      source,
      locale: "en" as const,
      website: String(formData.get("website") ?? ""),
    };

    setState("submitting");
    setMessage("");
    setIsPending(true);

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as { status: "success" | "error"; message: string };
      setState(result.status === "success" ? "success" : "error");
      setMessage(result.message);
      if (result.status === "success") {
        event.currentTarget.reset();
      }
    } catch {
      setState("error");
      setMessage("We could not save your spot right now.");
    } finally {
      setIsPending(false);
    }
  }

  const notification = message ? (
    <div
      className={`pointer-events-none fixed right-4 top-4 z-[999] w-[calc(100vw-2rem)] max-w-sm rounded-[24px] border p-4 shadow-[0_24px_80px_rgba(11,11,14,0.18)] backdrop-blur-xl transition-all duration-300 sm:right-6 sm:top-6 ${
        state === "success"
          ? "border-border/70 bg-panel/92 text-foreground"
          : "border-[#c44b4b]/20 bg-[#fff7f6]/92 text-foreground dark:bg-[rgba(100,41,49,0.9)]"
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="flex items-start gap-3">
        <div
          className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
            state === "success" ? "bg-[#f0ede8] text-foreground" : "bg-[#fde7e4] text-[#9f3838]"
          }`}
        >
          {state === "success" ? <CheckCircle2 className="h-5 w-5" /> : <CircleAlert className="h-5 w-5" />}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-subtle">
              {state === "success" ? "You are in" : "Could not save"}
            </p>
            {state === "success" ? <Sparkles className="h-3.5 w-3.5 text-muted" /> : null}
          </div>
          <p className="mt-1 text-sm leading-6">{message}</p>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <div className="relative">
      {isMounted && notification ? createPortal(notification, document.body) : null}

      <div className="relative overflow-hidden rounded-[30px] border border-border/70 bg-panel/88 shadow-[0_24px_80px_rgba(11,11,14,0.12)] backdrop-blur-xl">
        <ShineBorder
          borderWidth={1.5}
          duration={10}
          shineColor={["rgba(247,208,113,0.95)", "rgba(255,255,255,0.9)", "rgba(187,235,221,0.9)"]}
        />
        <Confetti ref={confettiRef} manualstart className="pointer-events-none absolute inset-0 z-20 h-full w-full" />
        <form
          onSubmit={onSubmit}
          className={compact ? "space-y-3 rounded-[30px] p-3" : "space-y-4 rounded-[30px] p-4"}
          noValidate
        >
          <div className={`grid gap-3 ${compact ? "md:grid-cols-[1.1fr_1.6fr_auto]" : "md:grid-cols-[0.9fr_1.3fr_auto]"}`}>
            {!compact && (
              <Input
                type="text"
                name="firstName"
                autoComplete="given-name"
                placeholder="First name"
                className="h-14 rounded-[18px] border-border/70 bg-[rgba(255,255,255,0.74)] dark:bg-[rgba(255,255,255,0.04)]"
              />
            )}
            <Input
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="Email address"
              className="h-14 rounded-[18px] border-border/70 bg-[rgba(255,255,255,0.74)] dark:bg-[rgba(255,255,255,0.04)]"
            />
            {compact && <input type="hidden" name="firstName" value="" />}
            <input type="hidden" name="website" tabIndex={-1} autoComplete="off" />
            <Button
              type="submit"
              size="xl"
              className="rounded-[18px] px-6 shadow-[0_20px_45px_rgba(11,11,14,0.24)]"
              disabled={isPending}
            >
              {isPending ? "Saving..." : "Join waitlist"}
              {!isPending && <ArrowRight className="ml-2 h-4 w-4" />}
            </Button>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <p className="text-muted">
              Get beta timing, launch drops, and the first invite wave before the public App Store release.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
