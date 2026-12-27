/* eslint-disable @next/next/no-img-element -- small finished files, nothing to optimise */
/* The logo of AK Groupz. The pictures in public/logo are cut from the original by website-home-scene/logo. */

/** Only the three people: for small places, where the letters of the whole logo cannot be read. */
export function LogoMark({ className = "h-7 w-auto" }: { className?: string }) {
  return <img src="/logo/emblem.webp" width={150} height={89} alt="" className={className} />;
}

/** The three people and the name beside them, for the menu. */
export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="font-display text-[1.05rem] leading-none font-bold tracking-[0.01em] whitespace-nowrap">
        AK GROUP<span className="text-[#ff9d14] light:text-[#e06c00]">Z</span>
      </span>
    </span>
  );
}

/** The whole logo; on white pages its letters are dark. */
export function LogoFull({ className = "" }: { className?: string }) {
  return (
    <>
      <img src="/logo/full-dark.webp" width={460} height={307} alt="AK Groupz" loading="lazy" className={`${className} light:hidden`} />
      <img src="/logo/full-light.webp" width={460} height={307} alt="AK Groupz" loading="lazy" className={`${className} hidden light:block`} />
    </>
  );
}
