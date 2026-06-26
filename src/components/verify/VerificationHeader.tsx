import { GraLogo } from "./GraLogo";

const cardClass =
  "rounded-[10px] border border-[#dddddd] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.08)]";

export function VerificationHeader() {
  return (
    <header className={`${cardClass} flex h-[52px] items-center justify-between px-4`}>
      <div className="flex min-w-0 items-center gap-[10px]">
        <GraLogo />
        <p className="truncate text-[15px] leading-[18px] tracking-[0.01em]">
          <span className="font-bold text-[#333333]">MualenTech</span>{" "}
          <span className="font-normal uppercase text-[#666666]">DOCUMENT CHECKER</span>
        </p>
      </div>
      <span
        className="flex h-5 w-5 shrink-0 items-center justify-center text-[#c4c4c4]"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="h-5 w-5"
        >
          <path d="M4 4L16 16M16 4L4 16" />
        </svg>
      </span>
    </header>
  );
}
