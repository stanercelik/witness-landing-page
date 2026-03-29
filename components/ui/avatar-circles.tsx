"use client"
/* eslint-disable @next/next/no-img-element */

import { cn } from "@/lib/utils"

interface Avatar {
  imageUrl: string
  profileUrl: string
}
interface AvatarCirclesProps {
  className?: string
  numPeople?: number
  avatarUrls: Avatar[]
}

export const AvatarCircles = ({
  numPeople,
  className,
  avatarUrls,
}: AvatarCirclesProps) => {
  return (
    <div className={cn("z-10 flex -space-x-4 rtl:space-x-reverse", className)}>
      {avatarUrls.map((url, index) => (
        <a
          key={index}
          href={url.profileUrl}
          aria-label={`Open profile ${index + 1}`}
        >
          <img
            key={index}
            className="h-10 w-10 rounded-full border-2 border-[rgba(255,255,255,0.82)] bg-[rgba(255,251,246,0.88)] object-cover shadow-[0_12px_30px_rgba(11,11,14,0.12)] transition-transform duration-300 hover:-translate-y-0.5 dark:border-[rgba(255,255,255,0.08)] dark:bg-[rgba(20,20,24,0.82)]"
            src={url.imageUrl}
            width={40}
            height={40}
            alt={`Avatar ${index + 1}`}
            loading="lazy"
          />
        </a>
      ))}
      {(numPeople ?? 0) > 0 && (
        <a
          className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[rgba(255,255,255,0.82)] bg-[var(--accent)] text-center text-[11px] font-semibold text-[var(--accent-inverse)] shadow-[0_12px_30px_rgba(11,11,14,0.12)] dark:border-[rgba(255,255,255,0.08)]"
          href="#cta"
        >
          +{numPeople}
        </a>
      )}
    </div>
  )
}
