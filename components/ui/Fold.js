import Image from "next/image";

// Folded-paper scenery shared by the home hero and every page header:
// a plum petal, the product standing in front of it, and paper sheets that
// sweep across the bottom.
export function FoldScene({ src, alt, width, height, imageClass = "", priority = true }) {
  return (
    <div className="relative h-full w-full">
      <svg
        aria-hidden="true"
        viewBox="0 0 800 700"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="petal" x1="0" y1="0" x2="0.9" y2="1">
            <stop offset="0" stopColor="#8A52AE" />
            <stop offset="0.45" stopColor="#5F1C82" />
            <stop offset="1" stopColor="#3D0757" />
          </linearGradient>
          <linearGradient id="petalEdge" x1="0" y1="0" x2="1" y2="0.6">
            <stop offset="0" stopColor="#E3D2EF" />
            <stop offset="1" stopColor="#A67CC3" />
          </linearGradient>
        </defs>
        <path d="M800 0H210C70 34-14 170 22 330c42 186 236 300 470 322 130 12 230 0 308-20Z" fill="url(#petalEdge)" />
        <path d="M800 0H236C100 40 22 174 56 326c40 178 226 286 452 306 124 10 220-2 292-22Z" fill="url(#petal)" />
      </svg>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        sizes="(max-width: 1024px) 80vw, 640px"
        className={`hero-rise absolute drop-shadow-[0_30px_30px_rgba(40,6,56,0.45)] ${imageClass}`}
      />
    </div>
  );
}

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
