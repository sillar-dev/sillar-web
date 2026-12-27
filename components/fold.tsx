"use client";

// Folds and unfolds the wall. The styles do the work, so it also opens without this script, which only takes the
// reader back to the top of the wall when it folds: the button was at the end of something that is no longer there.
export function Fold({ open, close }: { open: string; close: string }) {
  return (
    <label className="whole">
      <input type="checkbox" autoComplete="off" onChange={(e) => { if (!e.currentTarget.checked) e.currentTarget.closest(".wall")?.scrollIntoView({ block: "start" }); }} />
      <span>{open}</span><span>{close}</span>
    </label>
  );
}
