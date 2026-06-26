const cardClass =
  "rounded-[10px] border border-[#dddddd] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.08)]";

export function StatusBanner() {
  return (
    <div
      className={`${cardClass} flex items-center justify-between px-4 py-[16px]`}
    >
      <p className="text-[20px] font-bold leading-[24px] tracking-[0.02em] text-[#39ad49]">
        VALID DOCUMENT
      </p>
      <svg
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
        className="h-[44px] w-[44px] shrink-0 text-[#39ad49]"
      >
        <circle cx="22" cy="22" r="20" stroke="currentColor" strokeWidth="2.2" />
        <path
          d="M13 22.5L19 28.5L31 15.5"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
