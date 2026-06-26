import Image from "next/image";

export function GraLogo() {
  return (
    <div
      className="h-[40px] w-[40px] shrink-0 overflow-hidden rounded-full"
      aria-hidden="true"
    >
      <Image
        src="/gra-logo-seal.png"
        alt="Ghana Revenue Authority"
        width={40}
        height={40}
        className="h-[40px] w-[40px] object-cover"
        priority
      />
    </div>
  );
}
