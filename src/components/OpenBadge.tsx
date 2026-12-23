"use client";

import { useEffect, useState } from "react";
import { getTodayHours, isStoreOpen } from "@/data/store";

export function OpenBadge() {
  const [label, setLabel] = useState("Open 7 days");
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const update = () => {
      const today = getTodayHours();
      const currentlyOpen = isStoreOpen();
      setOpen(currentlyOpen);
      setLabel(
        currentlyOpen
          ? `Open now · until ${formatTime(today.close)}`
          : `Closed · opens ${formatTime(today.open)}`,
      );
    };

    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${
        open === false ? "bg-ink text-white" : "bg-brand text-white"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${open === false ? "bg-white/70" : "bg-white"}`}
        aria-hidden="true"
      />
      {label}
    </p>
  );
}

function formatTime(value: string) {
  const [hour, minute] = value.split(":").map(Number);
  const suffix = hour >= 12 ? "pm" : "am";
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${String(minute).padStart(2, "0")}${suffix}`;
}
