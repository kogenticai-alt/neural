import { useId } from "react";

export function BrandLogo() {
  const uid = useId().replace(/:/g, "");
  const goldGradId = `ni-gold-${uid}`;
  const tealGradId = `ni-teal-${uid}`;

  return (
    <a href="#home" className="brand" aria-label="Neural Investments home">
      <svg
        className="brand-symbol"
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={goldGradId}
            x1="2"
            y1="2"
            x2="40"
            y2="28"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F4DC9C" />
            <stop offset="55%" stopColor="#DBB568" />
            <stop offset="100%" stopColor="#C29542" />
          </linearGradient>
          <linearGradient
            id={tealGradId}
            x1="3"
            y1="21"
            x2="16"
            y2="41"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#52C4B4" />
            <stop offset="100%" stopColor="#2E8B7F" />
          </linearGradient>
        </defs>

        <g transform="translate(1.5, 1)">
          {/* Neural brain canopy & circuit connections inspired by ni-logo.svg */}
          <g fill={`url(#${goldGradId})`}>
            <polygon points="1.78 23.81 1.07 22.78 4.87 20.13 4.54 14.25 5.78 14.18 6.16 20.76" />
            <polygon points="15.85 26.94 15.81 25.69 26.24 25.34 30.19 21.39 38.32 22.28 39.75 20.43 39.42 14.67 33.01 8.08 29.89 5.14 23.84 2.45 20.07 4.16 15.54 4.34 11.29 8.07 6.67 8.42 2.05 12.71 2.05 16.35 0.80 16.35 0.80 12.17 6.14 7.21 10.77 6.85 15.05 3.11 19.78 2.93 23.84 1.08 30.59 4.08 33.89 7.20 40.64 14.13 41.02 20.82 38.89 23.60 30.65 22.70 26.77 26.58" />
            <polygon points="26.33 18.76 36.83 18.76 36.83 17.51 26.33 17.51" />
            <polygon points="21.08 21.87 19.83 21.87 19.83 15.52 23.10 12.87 26.72 13.06 26.65 14.31 23.51 14.14 21.08 16.12" />
            <polygon points="15.54 17.00 14.71 16.06 25.93 6.11 29.84 6.34 29.64 9.29 33.28 11.93 32.54 12.95 28.35 9.90 28.51 7.51 26.37 7.39" />
            <path d="M10.23 21.55 L8.98 21.48 L9.32 14.84 C9.34 14.61 9.35 14.22 9.61 14.05 C10.73 12.98 16.59 7.92 16.85 7.70 L17.66 8.64 C17.60 8.70 11.86 13.65 10.57 14.85 L10.23 21.55 Z" />
          </g>

          {/* Neural junction nodes */}
          <g fill="#FDF6E3">
            <circle cx="1.78" cy="23.29" r="1.45" />
            <circle cx="1.42" cy="16.35" r="1.45" />
            <circle cx="5.16" cy="14.40" r="1.45" />
            <circle cx="11.03" cy="7.46" r="1.45" />
            <circle cx="17.26" cy="8.35" r="1.45" />
            <circle cx="19.93" cy="3.54" r="1.45" />
            <circle cx="33.45" cy="7.64" r="1.45" />
            <circle cx="32.73" cy="12.62" r="1.45" />
            <circle cx="26.51" cy="13.69" r="1.45" />
            <circle cx="26.26" cy="6.94" r="1.45" />
            <circle cx="26.33" cy="18.13" r="1.45" />
            <circle cx="36.65" cy="18.13" r="1.45" />
            <circle cx="20.64" cy="21.87" r="1.45" />
            <circle cx="15.19" cy="16.70" r="1.45" />
            <circle cx="15.83" cy="26.32" r="1.45" />
          </g>

          {/* Sprouting growth leaves in luminous teal */}
          <g fill={`url(#${tealGradId})`}>
            <path d="M14.14 21.87 C12.55 21.98 11.36 22.44 10.61 23.21 C9.80 24.06 9.80 25.02 9.80 25.03 L9.80 25.79 C13.22 25.37 13.97 23.02 14.14 21.87 Z M9.80 36.28 L8.55 36.28 L8.55 25.04 C8.55 25.00 8.53 23.58 9.71 22.35 C10.80 21.21 12.51 20.62 14.80 20.59 L15.40 20.58 L15.43 21.19 C15.43 21.24 15.58 26.44 9.80 27.05 L9.80 36.28 Z" />
            <path d="M4.21 27.38 C4.37 28.53 5.12 30.88 8.55 31.31 L8.55 30.56 C8.55 30.43 8.51 27.70 4.21 27.38 Z M9.80 40.02 L8.55 40.02 L8.55 32.57 C2.76 31.95 2.91 26.76 2.91 26.70 L2.94 26.09 L3.55 26.10 C5.83 26.14 7.54 26.73 8.63 27.86 C9.82 29.09 9.80 30.51 9.80 30.57 L9.80 40.02 Z" />
            <path d="M14.22 29.99 C9.92 30.31 9.88 33.03 9.88 33.16 L9.88 33.92 C13.31 33.49 14.06 31.14 14.22 29.99 Z M9.88 40.12 L8.63 40.12 L8.63 33.17 C8.63 33.12 8.61 31.70 9.80 30.47 C10.89 29.34 12.60 28.74 14.88 28.71 L15.49 28.70 L15.52 29.31 C15.52 29.36 15.67 34.56 9.88 35.18 L9.88 40.12 Z" />
          </g>

          {/* Warm gold root node */}
          <circle cx="9.26" cy="40.02" r="1.55" fill="#DBB568" />
        </g>
      </svg>

      <span className="brand-wordmark">
        <span className="brand-name-top">Neural</span>
        <span className="brand-name-bottom">Investments</span>
      </span>
    </a>
  );
}
