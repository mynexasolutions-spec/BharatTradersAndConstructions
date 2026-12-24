import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";

/**
 * Brand logo. Default: the full wide logo, see-through background (for white backgrounds).
 * `light`: the full round logo with white text (for dark backgrounds).
 */
export default function Logo({ light = false, className }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.legalName} – home`}
      className={cn("inline-flex shrink-0 items-center", light && "gap-4", className)}
    >
      {light ? (
        <Image src="/images/brand/logo-round.png" alt="" width={640} height={640} sizes="96px" className="size-20 sm:size-24" />
      ) : (
        <Image
          src="/images/brand/logo-wide.png"
          alt=""
          width={1040}
          height={338}
          priority
          quality={95}
          sizes="224px"
          className="h-[3.25rem] w-auto xl:h-[4.25rem]"
        />
      )}
      {light && (
        <span aria-hidden className="flex flex-col font-display leading-none text-white">
          <span className="text-2xl font-bold tracking-[0.08em]">BHARAT</span>
          <span className="mt-1 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.1em] text-white/80">
            Traders and Construction
          </span>
        </span>
      )}
    </Link>
  );
}
