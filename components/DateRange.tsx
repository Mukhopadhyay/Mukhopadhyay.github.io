import { formatMonth } from "@/lib/format";

/**
 * "Dec 2021 – Aug 2026", or "Aug 2026 – Present". Dates are "YYYY-MM".
 * In a narrow column it only breaks after the dash.
 */
export default function DateRange({ start, end }: { start: string; end: string }) {
  return (
    <>
      <span className="whitespace-nowrap">
        <time dateTime={start}>{formatMonth(start)}</time> –
      </span>{" "}
      {end === "Present" ? (
        end
      ) : (
        <time dateTime={end} className="whitespace-nowrap">
          {formatMonth(end)}
        </time>
      )}
    </>
  );
}
