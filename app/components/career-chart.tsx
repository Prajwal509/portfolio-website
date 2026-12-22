import { CAREER, CAREER_START } from "../content";

/* Positions are computed when the site is built, so "now" is the last deploy. */
const today = new Date();
const NOW = today.getFullYear() + (today.getMonth() + today.getDate() / 31) / 12;

const startOf = (month: string) => {
  const [y, m] = month.split("-").map(Number);
  return y + (m - 1) / 12;
};
const endOf = (month?: string) => (month ? startOf(month) + 1 / 12 : NOW);
const pct = (year: number) =>
  (Math.min(Math.max(year - CAREER_START, 0), NOW - CAREER_START) / (NOW - CAREER_START)) * 100;

const YEARS = Array.from(
  { length: Math.floor(NOW) - CAREER_START + 1 },
  (_, i) => CAREER_START + i,
);

export function CareerChart() {
  return (
    <figure aria-label={`Career timeline from ${CAREER_START} to now`}>
      <div className="relative">
        <div aria-hidden="true" className="absolute inset-0">
          {YEARS.map((y) => (
            <div key={y} className="absolute inset-y-0 border-l border-on-field/30" style={{ left: `${pct(y)}%` }}>
              <span className="absolute left-1.5 top-0 text-sm font-semibold tabular-nums">{y}</span>
            </div>
          ))}
        </div>

        <ul className="relative space-y-1.5 pt-9">
          {CAREER.map((row, i) => {
            const first = pct(startOf(row.spans[0].start));
            const last = pct(endOf(row.spans[row.spans.length - 1].end));
            const text = (
              <>
                <span className="decoration-2 underline-offset-4 group-hover:underline">{row.title}</span>
                <span className="hidden font-normal sm:inline">, {row.dates}</span>
                <span className="sr-only sm:hidden">, {row.dates}</span>
              </>
            );
            const place =
              row.label === "before"
                ? { right: `calc(${100 - first}% + 0.6rem)` }
                : row.label === "after"
                  ? { left: `calc(${last}% + 0.6rem)` }
                  : { left: `calc(${first}% + 0.7rem)` };

            return (
              <li key={row.title} style={{ "--row": i } as React.CSSProperties}>
                <a href={row.href} className="group relative block h-8">
                  {row.spans.map((span) => {
                    const left = pct(startOf(span.start));
                    return row.points ? (
                      <span
                        key={span.start}
                        aria-hidden="true"
                        className="absolute top-1/2 size-3.5 -translate-y-1/2 rounded-full border-2 border-field bg-bar group-hover:brightness-90"
                        style={{ left: `min(${left}%, 100% - 0.875rem)` }}
                      />
                    ) : (
                      <span
                        key={span.start}
                        aria-hidden="true"
                        className="career-bar absolute inset-y-0 bg-bar group-hover:brightness-90"
                        style={{ left: `${left}%`, width: `${pct(endOf(span.end)) - left}%` }}
                      />
                    );
                  })}
                  <span
                    className={`absolute inset-y-0 flex items-center whitespace-nowrap text-sm font-semibold sm:text-base ${
                      row.label === "inside" ? "text-on-bar" : "bg-field px-1 text-on-field"
                    }`}
                    style={place}
                  >
                    {text}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </figure>
  );
}
