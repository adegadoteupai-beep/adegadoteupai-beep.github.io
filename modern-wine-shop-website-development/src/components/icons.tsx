"use client";

import { useState } from "react";
import { Wine } from "lucide-react";

export function WhatsappIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.353.616 4.65 1.784 6.68L2.667 29.333l6.836-1.792A13.27 13.27 0 0 0 16 29.333c7.36 0 13.333-5.973 13.333-13.333S23.364 2.667 16.004 2.667zm0 24.343a11.05 11.05 0 0 1-5.632-1.543l-.404-.24-4.063 1.065 1.084-3.96-.262-.418a11.05 11.05 0 1 1 9.277 5.096zm6.063-8.29c-.332-.166-1.963-.968-2.268-1.079-.305-.111-.527-.166-.75.166-.222.332-.86 1.079-1.054 1.3-.194.222-.389.25-.72.083-.332-.166-1.402-.517-2.672-1.65-.988-.881-1.655-1.969-1.85-2.301-.194-.332-.02-.51.146-.676.15-.149.332-.389.498-.583.166-.194.222-.332.332-.554.111-.222.055-.416-.028-.583-.083-.166-.75-1.807-1.027-2.472-.27-.647-.545-.56-.75-.57l-.638-.01c-.222 0-.583.083-.888.416-.305.332-1.166 1.138-1.166 2.776s1.194 3.22 1.36 3.443c.166.222 2.348 3.586 5.688 5.029.794.343 1.414.548 1.897.702.797.254 1.522.218 2.095.132.639-.096 1.963-.803 2.24-1.578.277-.776.277-1.44.194-1.578-.083-.138-.305-.222-.637-.388z" />
    </svg>
  );
}

export function ProductImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#efe2cd] via-[#e5cfb0] to-[#d8b98f] text-[#8c5c34] ${className}`}
        aria-label={alt}
      >
        <Wine className="w-10 h-10 opacity-55" strokeWidth={1.3} />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
