import { WAITS } from "../content";

const MAX = Math.max(...WAITS.flatMap((w) => [w.fifo, w.fair]));

function Bar({ minutes, className }: { minutes: number; className: string }) {
  return (
    <span className="flex items-center gap-2">
      {/* 5rem is kept free at the right so the longest bar's value still fits. */}
      <span
        aria-hidden="true"
        className={`block h-4 rounded-r-[4px] ${className}`}
        style={{ width: `calc((100% - 5rem) * ${minutes / MAX})` }}
      />
      <span className="shrink-0 whitespace-nowrap text-sm tabular-nums">{minutes.toFixed(1)} min</span>
    </span>
  );
}

export function WaitChart() {
  return (
    <figure className="border-2 border-ink bg-white p-5 sm:p-8">
      <figcaption>
        <p className="text-lg font-bold leading-snug sm:text-xl">
          Fair queuing halves the light team&apos;s wait. Heavier teams wait a little longer.
        </p>
        <p className="mt-1.5 text-sm text-soft">
          p90 queue wait per team, mean of 20 simulated runs
        </p>
        <p className="mt-4 flex gap-5 text-sm font-medium" aria-hidden="true">
          <span className="flex items-center gap-2"><span className="size-3 bg-baseline" />FIFO</span>
          <span className="flex items-center gap-2"><span className="size-3 bg-bar" />Fair</span>
        </p>
      </figcaption>
      <table className="mt-5 w-full">
        <thead className="sr-only">
          <tr><th scope="col">Team</th><th scope="col">p90 wait: FIFO, then fair queuing</th></tr>
        </thead>
        <tbody>
          {WAITS.map((w) => (
            <tr key={w.team}>
              <th scope="row" className="w-20 py-2 pr-3 text-left align-middle text-sm font-medium sm:w-24 sm:text-base">
                {w.team}
              </th>
              <td className="space-y-0.5 py-2">
                <span className="sr-only">FIFO </span>
                <Bar minutes={w.fifo} className="bg-baseline" />
                <span className="sr-only">Fair </span>
                <Bar minutes={w.fair} className="bg-bar" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
