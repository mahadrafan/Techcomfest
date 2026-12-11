export type ShiftWithBreaks = {
  started_at: string;
  ended_at: string | null;
  breaks: { started_at: string; ended_at: string | null }[];
};

export function shiftDuration(shift: ShiftWithBreaks, from: number, to: number) {
  const start = Math.max(from, Date.parse(shift.started_at));
  const shiftEnd = shift.ended_at ? Date.parse(shift.ended_at) : to;
  const end = Math.min(to, shiftEnd);
  const elapsed = Math.max(0, end - start);
  const breakMs = shift.breaks.reduce((total, entry) => {
    const breakStart = Math.max(start, Date.parse(entry.started_at));
    const breakEnd = Math.min(end, entry.ended_at ? Date.parse(entry.ended_at) : shiftEnd);
    return total + Math.max(0, breakEnd - breakStart);
  }, 0);
  const restMs = Math.min(elapsed, breakMs);
  return { workMs: elapsed - restMs, restMs };
}
