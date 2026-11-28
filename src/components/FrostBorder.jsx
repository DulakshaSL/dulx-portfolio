import { useId } from "react";

const VARIANT_STYLES = {
  ice: {
    borderClass:
      "border-white/60 shadow-[0_8px_24px_rgba(14,165,233,0.22),0_0_12px_rgba(165,243,252,0.22),inset_0_1.5px_1px_rgba(255,255,255,0.85),inset_0_-2px_5px_rgba(103,232,249,0.42)]",
    background:
      "linear-gradient(180deg, rgba(165, 243, 252, 0.28) 0%, rgba(56, 189, 248, 0.14) 52%, rgba(14, 165, 233, 0.26) 100%)",
    freezeGlowClass:
      "ring-2 ring-inset ring-white/85 shadow-[inset_0_0_14px_rgba(224,242,254,0.65),0_0_24px_rgba(186,230,253,0.55)]",
  },
  indigo: {
    borderClass:
      "border-indigo-200/70 shadow-[0_8px_26px_rgba(79,70,229,0.4),0_0_14px_rgba(165,180,252,0.28),inset_0_1.5px_1px_rgba(255,255,255,0.8),inset_0_-2px_5px_rgba(129,140,248,0.48)]",
    background:
      "linear-gradient(180deg, rgba(129, 140, 248, 0.62) 0%, rgba(79, 70, 229, 0.56) 52%, rgba(67, 56, 202, 0.72) 100%)",
    freezeGlowClass:
      "ring-2 ring-inset ring-sky-100/85 shadow-[inset_0_0_14px_rgba(224,242,254,0.55),0_0_24px_rgba(165,243,252,0.5)]",
  },
};

const SNOW_PIECES = {
  // Top-center snow wave + bottom-right snow tuft
  projects: [
    {
      viewBox: "0 0 86 24",
      className:
        "absolute -top-[6px] left-1/2 z-20 h-[20px] w-[74px] -translate-x-1/2 drop-shadow-[0_2px_4px_rgba(2,6,23,0.35)] transition-transform duration-300 ease-out group-hover:scale-[1.04] group-hover:-translate-y-[0.5px]",
      path: "M4 13C3 9 9 5 18 6C25 6.8 30 3 39 2.5C47 2 52 5.5 60 5C69 4.5 78 6 81 10.5C83.5 14.2 79 16.5 73 14.8C65 12.6 55 13 44 13.5C33 14 23 13 14 15C8.5 16.2 4.8 15.8 4 13Z",
      highlight: "M20 7.5C29 6.5 36 4.5 45 5.2",
      gradHeight: 24,
    },
    {
      viewBox: "0 0 38 18",
      className:
        "absolute -bottom-[3px] right-2.5 z-20 h-[14px] w-[30px] drop-shadow-[0_2px_4px_rgba(2,6,23,0.35)] transition-transform duration-300 ease-out group-hover:scale-[1.04]",
      path: "M3 13C6 9.5 11 9.5 16 7C21 4.5 25 2 30 4.5C34 6.5 35 12 31 14C26 16.5 16 16 8 15.5C3.5 15.2 1.2 15 3 13Z",
      highlight: "M19 7.2C23.5 5.2 27.5 4.8 30 6.5",
      gradHeight: 18,
    },
  ],
  // Left & right top shoulder snow caps
  github: [
    {
      viewBox: "0 0 58 34",
      className:
        "absolute -top-[5px] -left-[4px] z-20 h-[28px] w-[48px] drop-shadow-[0_2px_4px_rgba(2,6,23,0.35)] transition-transform duration-300 ease-out group-hover:scale-[1.04] group-hover:-translate-y-[0.5px]",
      path: "M6 27C2 23 1.5 14 7 9C13 3.5 26 2 37 3.5C44 4.5 48 6 47 8.5C45.5 11.5 38 9.5 29 11C19 12.5 13 17 10 24C8.8 26.8 7.2 28.2 6 27Z",
      highlight: "M11 10.5C16.5 6 27 4.8 36 5.8",
      gradHeight: 34,
    },
    {
      viewBox: "0 0 60 36",
      className:
        "absolute -top-[5px] -right-[4px] z-20 h-[30px] w-[50px] drop-shadow-[0_2px_4px_rgba(2,6,23,0.35)] transition-transform duration-300 ease-out group-hover:scale-[1.04] group-hover:-translate-y-[0.5px]",
      path: "M12 6.5C11 4 17 2.2 26 2.5C37 2.8 48 5.5 53 12C57.5 17.8 56.5 27 52.5 29.5C50.5 30.8 49 27.5 47.5 22.5C45.5 16 39 11.5 28 10.5C19 9.7 13 9 12 6.5Z",
      highlight: "M23 5C33 4.8 43 7 49 12.5",
      gradHeight: 36,
    },
  ],
  // Top-right shoulder cap + bottom-left snow drift
  linkedin: [
    {
      viewBox: "0 0 60 36",
      className:
        "absolute -top-[5px] -right-[4px] z-20 h-[29px] w-[52px] drop-shadow-[0_2px_4px_rgba(2,6,23,0.35)] transition-transform duration-300 ease-out group-hover:scale-[1.04] group-hover:-translate-y-[0.5px]",
      path: "M10 6C9 3.5 16 2 26 2.5C37 3 48 5.5 53 12C57.5 17.8 56.5 27 52.5 29.5C50.5 30.8 49 27.5 47.5 22.5C45.5 16 39 11.5 28 10.5C18 9.7 11 8.5 10 6Z",
      highlight: "M22 5C32 4.8 43 7 49 12.5",
      gradHeight: 36,
    },
    {
      viewBox: "0 0 46 20",
      className:
        "absolute -bottom-[3px] -left-[3px] z-20 h-[16px] w-[38px] drop-shadow-[0_2px_4px_rgba(2,6,23,0.35)] transition-transform duration-300 ease-out group-hover:scale-[1.04]",
      path: "M4 6C7 6 9 9.5 14 11.5C20 13.8 29 13 36 14.5C41 15.5 42 18 36 18.5C27 19.2 14 19 6 17C2 16 1 9 4 6Z",
      highlight: "M12 13.5C18 15 26 15.2 33 15.8",
      gradHeight: 20,
    },
  ],
  // Top-left shoulder cap + small upper-right crest + bottom-center-right tuft
  talk: [
    {
      viewBox: "0 0 58 34",
      className:
        "absolute -top-[5px] -left-[4px] z-20 h-[25px] w-[44px] drop-shadow-[0_2px_4px_rgba(2,6,23,0.35)] transition-transform duration-300 ease-out group-hover:scale-[1.04] group-hover:-translate-y-[0.5px]",
      path: "M6 27C2 23 1.5 14 7 9C13 3.5 26 2 37 3.5C44 4.5 48 6 47 8.5C45.5 11.5 38 9.5 29 11C19 12.5 13 17 10 24C8.8 26.8 7.2 28.2 6 27Z",
      highlight: "M11 10.5C16.5 6 27 4.8 36 5.8",
      gradHeight: 34,
    },
    {
      viewBox: "0 0 32 14",
      className:
        "absolute -top-[4px] right-3.5 z-20 h-[11px] w-[24px] drop-shadow-[0_2px_3px_rgba(2,6,23,0.3)] transition-transform duration-300 ease-out group-hover:scale-[1.04]",
      path: "M3 9C5 5 11 2.5 18 3C24 3.4 28 6 29 9C29.5 10.8 24 11 16 10.5C9 10 2 10.8 3 9Z",
      highlight: "M9 5.5C14 4.2 20 4.5 24 6.5",
      gradHeight: 14,
    },
    {
      viewBox: "0 0 40 14",
      className:
        "absolute -bottom-[3px] right-3 z-20 h-[11px] w-[32px] drop-shadow-[0_2px_3px_rgba(2,6,23,0.3)] transition-transform duration-300 ease-out group-hover:scale-[1.04]",
      path: "M3 9C8 6.5 15 7.5 21 5C26 3 32 4 36 7.5C38.5 9.8 35 12 27 12C17 12 6 12 3 9Z",
      highlight: "M21 6.8C25 5.2 29.5 5.6 33 7.8",
      gradHeight: 14,
    },
  ],
};

/**
 * TEMPORARY CHRISTMAS FEATURE (Safe to remove after December)
 * Translucent frosted glass-ice pill overlay with backdrop blur, glass top
 * reflection, diagonal glass sheen, curved specular highlights, per-button
 * unique snow placement, and a crystalline freeze-over animation on hover.
 */
export default function FrostBorder({
  roundedClass = "rounded-full",
  variant = "ice",
  snowPreset = "github",
}) {
  const uid = useId();
  const stylePreset = VARIANT_STYLES[variant] || VARIANT_STYLES.ice;
  const snowPieces = SNOW_PIECES[snowPreset] || SNOW_PIECES.github;

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${roundedClass}`}
    >
      {/* Translucent frosted glass body with backdrop blur & glass refraction */}
      <span
        className={`absolute inset-0 overflow-hidden ${roundedClass} border-[1.5px] backdrop-blur-xl transition-transform duration-300 ease-out ${stylePreset.borderClass}`}
        style={{ background: stylePreset.background }}
      >
        {/* Top curved glass reflection dome */}
        <span className="pointer-events-none absolute inset-x-2 top-[2px] h-[46%] rounded-full bg-gradient-to-b from-white/30 via-white/10 to-transparent" />

        {/* Diagonal glass sheen split */}
        <span
          className="absolute inset-0 bg-gradient-to-br from-white/25 via-white/8 to-transparent"
          style={{ clipPath: "polygon(0 0, 68% 0, 40% 100%, 0 100%)" }}
        />

        {/* === HOVER FREEZE ANIMATION: Spreading frost & crystalline ice veins === */}
        <span
          className={`pointer-events-none absolute inset-0 ${roundedClass} bg-[radial-gradient(circle_at_center,rgba(224,242,254,0.16),rgba(186,230,253,0.34)_62%,rgba(255,255,255,0.48)_100%)] opacity-0 scale-75 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-105`}
        />

        {/* Left corner frost crystal dendrites appearing on hover */}
        <svg
          viewBox="0 0 46 34"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute bottom-0 left-0 h-full w-[42px] origin-bottom-left opacity-0 scale-75 transition-all duration-500 ease-out group-hover:opacity-90 group-hover:scale-100"
        >
          <path
            d="M0 32L14 21M8 25.5L7 17M10 24L19 25M4 28.5L11 31M14 21L21 15M17 18.5L16 12M18 17.5L25 18"
            stroke="rgba(240,249,255,0.85)"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
        </svg>

        {/* Right corner frost crystal dendrites appearing on hover */}
        <svg
          viewBox="0 0 46 34"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute top-0 right-0 h-full w-[42px] origin-top-right opacity-0 scale-75 transition-all duration-500 ease-out group-hover:opacity-90 group-hover:scale-100"
        >
          <path
            d="M46 2L31 14M38 8.5L39 17M36 10L27 9M42 5.5L35 3M31 14L24 20M28 16.5L29 23M27 17.5L20 17"
            stroke="rgba(240,249,255,0.85)"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
        </svg>

        {/* Crisp frozen white inner ring & chill glow on hover */}
        <span
          className={`pointer-events-none absolute inset-0 ${roundedClass} opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 ${stylePreset.freezeGlowClass}`}
        />

        {/* Bottom-left curved white glossy glass highlight */}
        <svg
          viewBox="0 0 28 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute bottom-1 left-2.5 h-[13px] w-[22px]"
        >
          <path
            d="M4 3C4.5 9.5 9 13.5 16 14.5"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.92"
          />
          <circle cx="20.5" cy="14.7" r="1.2" fill="#ffffff" opacity="0.9" />
        </svg>

        {/* Top-right curved white glossy glass highlight */}
        <svg
          viewBox="0 0 28 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute top-1 right-3 h-[12px] w-[22px]"
        >
          <path
            d="M8 3.5C15 3.5 20.5 6 23 11.5"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.9"
          />
        </svg>
      </span>

      {/* Unique snow pieces for each button */}
      {snowPieces.map((piece, idx) => {
        const capGradId = `ice-btn-snow-${uid}-${idx}`;
        return (
          <svg
            key={idx}
            viewBox={piece.viewBox}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={piece.className}
          >
            <defs>
              <linearGradient
                id={capGradId}
                x1="0"
                y1="0"
                x2="0"
                y2={piece.gradHeight}
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
                <stop offset="60%" stopColor="#e0f2fe" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.82" />
              </linearGradient>
            </defs>
            <path
              d={piece.path}
              fill={`url(#${capGradId})`}
              stroke="rgba(186,230,253,0.75)"
              strokeWidth="0.9"
              strokeLinejoin="round"
            />
            <path
              d={piece.highlight}
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        );
      })}

      {/* Ice sparkle glints appearing on hover */}
      <svg
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -top-1.5 left-1/2 z-20 h-3.5 w-3.5 -translate-x-1/2 opacity-0 scale-50 transition-all duration-300 delay-75 ease-out group-hover:opacity-100 group-hover:scale-100"
      >
        <path
          d="M8 0L9.2 6.8L16 8L9.2 9.2L8 16L6.8 9.2L0 8L6.8 6.8L8 0Z"
          fill="#ffffff"
        />
      </svg>
      <svg
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -bottom-1.5 right-5 z-20 h-3 w-3 opacity-0 scale-50 transition-all duration-300 delay-100 ease-out group-hover:opacity-100 group-hover:scale-100"
      >
        <path
          d="M8 0L9.2 6.8L16 8L9.2 9.2L8 16L6.8 9.2L0 8L6.8 6.8L8 0Z"
          fill="#e0f2fe"
        />
      </svg>
    </span>
  );
}
