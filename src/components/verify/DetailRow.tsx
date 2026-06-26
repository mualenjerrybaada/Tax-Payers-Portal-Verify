interface DetailRowProps {
  label: string;
  value: string;
}

export function DetailRow({ label, value }: DetailRowProps) {
  return (
    <div className="flex py-[10px]">
      <dt className="w-[132px] shrink-0 text-[13.5px] leading-[18px] text-[#8a8a8a]">
        {label}
      </dt>
      <dd className="min-w-0 flex-1 text-[13.5px] font-bold leading-[18px] text-[#2b2b2b]">
        {value}
      </dd>
    </div>
  );
}
