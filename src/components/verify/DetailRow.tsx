interface DetailRowProps {
  label: string;
  value: string;
}

export function DetailRow({ label, value }: DetailRowProps) {
  return (
    <div className="grid grid-cols-[1fr_1.4fr] gap-x-4 gap-y-0.5 py-2.5 sm:grid-cols-[140px_1fr]">
      <dt className="text-[13px] leading-snug text-gray-500">{label}</dt>
      <dd className="text-[13px] font-semibold leading-snug text-gray-900">
        {value}
      </dd>
    </div>
  );
}
