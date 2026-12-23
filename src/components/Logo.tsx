import Image from "next/image";
import { store } from "@/data/store";

type LogoProps = {
  size?: number;
  showWordmark?: boolean;
  tone?: "light" | "dark";
};

export function Logo({
  size = 48,
  showWordmark = true,
  tone = "light",
}: LogoProps) {
  const wordmark = tone === "dark" ? "text-white" : "text-ink";
  const caption = tone === "dark" ? "text-white/70" : "text-muted";

  return (
    <span className="flex items-center gap-3">
      <Image
        src="/usave-logo.jpg"
        alt={`${store.name} logo`}
        width={size}
        height={size}
        className="rounded-full border-2 border-white object-cover shadow-sm ring-2 ring-brand/20"
        priority
      />
      {showWordmark ? (
        <span>
          <span className={`block font-display text-xl leading-none tracking-tight ${wordmark}`}>
            u<span className="text-brand">save</span>
          </span>
          <span className={`text-xs font-medium uppercase tracking-[0.16em] ${caption}`}>
            Convenience store
          </span>
        </span>
      ) : null}
    </span>
  );
}
