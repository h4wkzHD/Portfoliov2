import Image from "next/image";

/** Portrait rond posé directement sur le fond : halo, anneau fin animé, pas de carte. */
export function Portrait({ photo, alt }: { photo: string; alt: string }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[340px]">
      <div aria-hidden className="absolute -inset-[30%] rounded-full bg-[radial-gradient(closest-side,rgba(88,166,255,0.38),rgba(31,111,235,0.1)_60%,transparent)]" />
      <div
        aria-hidden
        className="animate-spin-slow absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(165,208,255,0.95)_90deg,rgba(219,234,255,0.9)_160deg,transparent_220deg,transparent_360deg)] [mask:radial-gradient(farthest-side,transparent_calc(100%-1.5px),black_calc(100%-1px))]"
      />
      <div className="absolute inset-[14px] overflow-hidden rounded-full bg-surface">
        <Image
          src={photo}
          alt={alt}
          fill
          sizes="320px"
          priority={false}
          className="object-cover object-top grayscale contrast-105 transition-[filter,transform] duration-700 hover:scale-[1.04] hover:grayscale-0"
        />
      </div>
    </div>
  );
}
