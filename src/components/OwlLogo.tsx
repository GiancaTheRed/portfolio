// =====================================================================
// LOGO: owl in SVG, redrawn by hand from the original.
// Three simple paths (hood, face with beak, eyes).
// No mask/clipPath: in Chrome they leave jagged edges.
// Colors come from the CSS variables --owl-body and --owl-eyes (see tokens.css),
// so a single drawing works for both themes.
// =====================================================================

const CAP = 'M95 200 L310 318 C370 272 440 258 512 258 C584 258 654 272 714 318 L929 200 L850 355 Q664 452 512 582 Q360 452 174 355 Z';
const FACE = 'M190 428 Q364 528 512 668 Q660 528 834 428 C870 470 880 540 878 600 C876 680 830 720 760 760 L556 862 Q540 874 532 872 Q524 858 522 828 L579 703 Q584 692 572 692 H452 Q440 692 445 703 L502 828 Q500 858 492 872 Q484 874 468 862 L264 760 C194 720 148 680 146 600 C144 540 154 470 190 428 Z';
// Eyes: outer ring and pupil for each eye, cut by the brow (evenodd rule)
const EYES = 'M260.7 471.0 A117 117 0 1 0 445.3 608.0 Q357.3 533.0 260.7 471.0Z M311.9 505.1 A59 59 0 1 0 397.8 569.0 Q355.7 535.6 311.9 505.1Z M763.3 471.0 A117 117 0 1 1 578.7 608.0 Q666.7 533.0 763.3 471.0Z M712.1 505.1 A59 59 0 1 1 626.2 569.0 Q668.3 535.6 712.1 505.1Z';

export function OwlLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="80 180 864 712" className={className} aria-hidden="true" focusable="false">
      {/* The rounded stroke softens the tips of the ears */}
      <path d={CAP} fill="var(--owl-body)" stroke="var(--owl-body)" strokeWidth="10" strokeLinejoin="round" />
      <path d={FACE} fill="var(--owl-body)" />
      <path d={EYES} fill="var(--owl-eyes)" fillRule="evenodd" />
    </svg>
  );
}
