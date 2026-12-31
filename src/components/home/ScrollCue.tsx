import { ArrowDown } from "lucide-react";

/** The bouncing arrow at the bottom of the opening screen. */
export default function ScrollCue({ label }: { label: string }) {
  return (
    <a
      href="#content"
      aria-label={label}
      className="absolute bottom-3 left-1/2 z-10 -ml-[22px] flex size-11 items-center justify-center rounded-full bg-dt-espresso text-dt-cream motion-safe:animate-bounce desk:bottom-4"
    >
      <ArrowDown size={22} aria-hidden />
    </a>
  );
}
