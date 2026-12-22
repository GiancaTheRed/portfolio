// =====================================================================
// Vertical PENCIL LINE, drawn by hand: two irregular strokes crossing each other.
// It stretches as much as the text beside it (preserveAspectRatio="none"), but the stroke
// width stays constant (vector-effect). Purely decorative.
// =====================================================================
export function PencilLine({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 400" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true">
      <path vectorEffect="non-scaling-stroke" strokeWidth="2.4" d="M8.5 3 C6 28 10.5 52 8 84 S5.5 138 8.8 170 S10.8 226 7.4 262 S6.2 322 9.2 352 S8.6 384 7.6 394" />
      <path vectorEffect="non-scaling-stroke" strokeWidth="1.3" opacity="0.7" d="M10.5 10 C8.5 40 6.4 66 9.6 104 S11.2 156 7 196 S6.6 246 9.8 286 S11 340 8 372 S9.4 392 10.4 399" />
    </svg>
  );
}
