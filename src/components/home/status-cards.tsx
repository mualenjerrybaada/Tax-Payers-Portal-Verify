import { DOCUMENT_STATUSES } from "@/lib/constants";

const statusStyles: Record<string, { dot: string; border: string }> = {
  emerald: { dot: "bg-emerald-500", border: "border-emerald-200" },
  amber: { dot: "bg-amber-500", border: "border-amber-200" },
  orange: { dot: "bg-orange-500", border: "border-orange-200" },
  red: { dot: "bg-red-500", border: "border-red-200" },
};

export function StatusCards() {
  return (
    <section id="statuses" className="border-t border-slate-200 bg-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Document statuses
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Every verification returns a clear, unambiguous result so anyone can
            trust what they see.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {DOCUMENT_STATUSES.map((status) => {
            const styles = statusStyles[status.color];
            return (
              <article
                key={status.id}
                className={`rounded-xl border bg-white p-6 ${styles.border}`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`h-3 w-3 rounded-full ${styles.dot}`}
                    aria-hidden="true"
                  />
                  <h3 className="text-lg font-semibold text-slate-900">
                    {status.label}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {status.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
