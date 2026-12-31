import Image from "next/image";
import twoCups from "@/assets/images/home/two-cups.svg";

/** The two cups on a red circle, for places that have nothing else to show. */
export default function CupsBadge({ className }: { className: string }) {
  return (
    <span
      className={`flex aspect-square -rotate-[7deg] items-center justify-center rounded-full bg-dt-red ${className}`}
    >
      <Image src={twoCups} alt="" className="h-[70%] w-auto" />
    </span>
  );
}
