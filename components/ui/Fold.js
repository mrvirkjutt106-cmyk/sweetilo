import Image from "next/image";

// Folded-paper scenery shared by the home hero and every page header: plum paper
// that fills the hero edge to edge, the product standing in front of it, and
// sheets that sweep across the bottom.
function Paper({ id, viewBox, sheet, edge, fold, className }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      preserveAspectRatio="none"
      className={`absolute inset-0 h-full w-full ${className}`}
    >
      <defs>
        <linearGradient id={`${id}-paper`} x1="0" y1="0" x2="1" y2="0.7">
          <stop offset="0" stopColor="#500870" />
          <stop offset="1" stopColor="#3D0757" />
        </linearGradient>
        <linearGradient id={`${id}-fold`} x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#8A52AE" />
          <stop offset="0.5" stopColor="#64238A" />
          <stop offset="1" stopColor="#42085F" />
        </linearGradient>
      </defs>
      <path d={sheet} fill={`url(#${id}-paper)`} />
      <path d={edge} fill="#9A6CB8" opacity="0.55" />
      <path d={fold} fill={`url(#${id}-fold)`} />
    </svg>
  );
}

// The fold opens behind the product: on the right on desktop, below the text on phones.
export function FoldBackdrop() {
  return (
    <>
      <Paper
        id="wide"
        className="hidden lg:block"
        viewBox="0 0 1440 700"
        sheet="M0 0H1440V700H0Z"
        edge="M1440 0H850C660 60 560 200 600 370C650 570 880 690 1440 690Z"
        fold="M1440 0H880C700 66 604 204 640 366C688 556 910 668 1440 672Z"
      />
      <Paper
        id="tall"
        className="lg:hidden"
        viewBox="0 0 390 700"
        sheet="M0 0H390V700H0Z"
        edge="M390 270C240 290 60 370 18 500C-8 590 40 680 130 700H390Z"
        fold="M390 288C256 306 84 382 44 506C18 594 70 680 160 700H390Z"
      />
    </>
  );
}

export function HeroCutout({ src, alt, width, height, imageClass = "", priority = true }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      sizes="(max-width: 1024px) 90vw, 760px"
      className={`hero-rise absolute drop-shadow-[0_30px_30px_rgba(40,6,56,0.45)] ${imageClass}`}
    />
  );
}

// Paper sheets that sweep across the bottom of a hero.
export function FoldRibbon({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 bottom-0 w-full ${className}`}
    >
      <defs>
        <linearGradient id="ribbonA" x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0" stopColor="#6B2A8E" />
          <stop offset="0.6" stopColor="#500870" />
          <stop offset="1" stopColor="#38054F" />
        </linearGradient>
        <linearGradient id="ribbonB" x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#F5EFF9" />
          <stop offset="0.5" stopColor="#DCC8EA" />
          <stop offset="1" stopColor="#BE9BD6" />
        </linearGradient>
        <linearGradient id="ribbonC" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B089CB" />
          <stop offset="1" stopColor="#8A5BAA" />
        </linearGradient>
      </defs>
      <path d="M1230 150C1300 70 1380 50 1440 60V320H1190C1190 250 1200 190 1230 150Z" fill="url(#ribbonC)" />
      <path d="M0 226C150 262 330 292 520 214C650 160 720 118 850 126C960 134 1050 210 1100 320H0Z" fill="url(#ribbonA)" />
      <path d="M690 150C860 126 990 20 1180 24C1300 27 1400 66 1440 92C1330 110 1250 190 1236 320H1090C1050 214 950 132 690 150Z" fill="url(#ribbonB)" />
    </svg>
  );
}

// Section edge: a soft sheet of paper laid over the section above.
// Colour comes from the text colour, e.g. className="text-cream".
export function Wave({ className = "", flip = false }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      className={`pointer-events-none block h-10 w-full sm:h-16 lg:h-20 ${flip ? "-scale-x-100" : ""} ${className}`}
    >
      <path d="M0 26C240-14 470 6 760 40C1010 70 1240 62 1440 8V91H0Z" fill="currentColor" opacity="0.45" />
      <path d="M0 44C250 6 480 26 760 56C1010 82 1240 78 1440 30V91H0Z" fill="currentColor" />
    </svg>
  );
}
