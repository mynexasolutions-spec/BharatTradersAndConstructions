import { BAR_LENGTH, sariyaWeights } from "@/data/guide";

const heaviest = Math.max(...sariyaWeights.map((r) => r.bar));

/** Weight of one full TMT bar by size. The gold bars grow when the surrounding <Reveal> comes into view. */
export default function SariyaChart() {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-[0_12px_40px_-16px_rgba(20,24,35,0.3)] ring-1 ring-black/5 sm:p-7">
      <h3 className="font-display text-xl font-bold text-ink">Sariya Weight Chart</h3>
      <p className="mt-1 text-[15px] text-ink/70">Weight of one full bar ({BAR_LENGTH} metres, about 40 feet)</p>
      <table className="mt-4 w-full text-left">
        <caption className="sr-only">Approximate weight of one TMT bar by size</caption>
        <thead className="text-[13px] text-ink/60">
          <tr>
            <th scope="col" className="pb-2 font-semibold">Size</th>
            <th scope="col" className="pb-2 font-semibold">Common use</th>
            <th scope="col" className="pb-2 text-right font-semibold">One bar</th>
          </tr>
        </thead>
        <tbody>
          {sariyaWeights.map(({ size, use, bar }, i) => (
            <tr key={size} className="border-t border-neutral-100">
              <th scope="row" className="w-20 py-3 font-display text-base font-bold text-ink">{size} mm</th>
              <td className="py-3 pr-4 text-[15px] text-ink/75">
                {use}
                <span aria-hidden className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-neutral-100">
                  <span
                    className="grow-x block h-full rounded-full bg-brand"
                    style={{ width: `${(bar / heaviest) * 100}%`, "--i": i }}
                  />
                </span>
              </td>
              <td className="w-20 py-3 text-right text-[15px] font-bold tabular-nums text-ink">{bar.toFixed(1)} kg</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-[13px] leading-relaxed text-ink/65">
        Standard weights. Actual weight can differ a little. Ask us which sizes are in stock, and follow your
        engineer&apos;s drawing for the size to use.
      </p>
    </div>
  );
}
