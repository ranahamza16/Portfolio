import { activityTitle, type Portfolio } from "@/data/portfolio";

// CD-14 adapted to recorded counts. Missing dates carry no implied status.
export function UptimeCard({ activity }: { activity: Portfolio["activity"] }) {
  const sorted = [...activity].sort((a, b) => a.date.localeCompare(b.date));
  const latest = sorted.at(-1);
  if (!latest) return null;
  const end = Date.parse(latest.date);
  const days = sorted.filter(row => end - Date.parse(row.date) < 90 * 86400000);
  if (!days.length) return null;
  const peak = Math.max(1, ...days.map(day => day.count));

  return (
    <section className="rounded-md border border-hairline bg-surface p-6 md:col-span-6">
      <h3 className="font-display text-headline-md">{activityTitle}</h3>
      <ol className="mt-6 flex h-24 items-end gap-px">
        {days.map(({ date, count }) => (
          <li key={date} title={date + " · " + count} className="flex-1 border-b border-hairline-strong bg-chart-2"
            style={{ height: (count / peak) * 100 + "%" }}>
            <span className="sr-only">{date} · {count}</span>
          </li>
        ))}
      </ol>
      <p className="mt-4 flex justify-between font-mono text-label-md text-muted-strong">
        <span>{days[0].date}</span><span>{latest.date}</span>
      </p>
    </section>
  );
}
