"use client";

/** Play / pause control for real-time pieces. Loops start paused in reduced-motion mode. */
export function PlayToggle({ playing, onToggle, className = "", label = "loop" }: { playing: boolean; onToggle: () => void; className?: string; label?: string }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={playing}
      className={`label inline-flex items-center gap-2 border border-current px-3 py-2 transition-colors hover:bg-current/10 ${className}`}
    >
      <span aria-hidden className="inline-block w-3 text-center">{playing ? "❚❚" : "▶"}</span>
      {playing ? `Pause ${label}` : `Play ${label}`}
    </button>
  );
}
