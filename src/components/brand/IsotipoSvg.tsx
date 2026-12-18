import { forwardRef } from "react";

interface IsotipoSvgProps {
  className?: string;
}

/** Isotipo SalviaBIoT con ids `intro-*` que la línea de tiempo de la intro anima. */
export const IsotipoSvg = forwardRef<SVGSVGElement, IsotipoSvgProps>(function IsotipoSvg(
  { className },
  ref,
) {
  return (
        <svg
          ref={ref}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 240 240"
          width="320"
          height="320"
          aria-hidden="true"
          className={className}
        >
          <defs>
            <mask id="intro-mi-back" maskContentUnits="userSpaceOnUse">
              <rect x="-150" y="-150" width="540" height="540" fill="#FFFFFF" />
              <path
                d="M 107 103 C 115 100, 125 100, 133 103"
                stroke="#000000"
                strokeWidth="15"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 107 153.5 C 115 156.5, 125 156.5, 133 153.5"
                stroke="#000000"
                strokeWidth="14.5"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="120" cy="71" r="7.8" fill="#000000" />
              <circle cx="38" cy="166" r="4" fill="#000000" />
              <circle cx="202" cy="166" r="4" fill="#000000" />
            </mask>
            <mask id="intro-mi-leaves" maskContentUnits="userSpaceOnUse">
              <rect x="-150" y="-150" width="540" height="540" fill="#FFFFFF" />
              <g transform="translate(120, 70)">
                <path
                  d="M 0 -10 Q -1 -28, 0.8 -48"
                  stroke="#000000"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M -10 -2 Q -32 -12, -50 -30"
                  stroke="#000000"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 10 -2 Q 32 -12, 50 -30"
                  stroke="#000000"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
              <circle cx="120" cy="71" r="7.8" fill="#000000" />
            </mask>
            <clipPath id="intro-clip-above-o">
              <rect x="40" y="0" width="160" height="101.2" />
            </clipPath>
          </defs>

          <g
            id="intro-gnd-tri"
            transform="translate(120, 196) scale(0.92)"
            stroke="#AD703B"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          >
            <path className="intro-draw" d="M 0 41 L -12 23.5 L 0 23.5" />
            <path className="intro-draw" d="M 0 41 L 12 23.5 L 0 23.5" />
          </g>
          <g
            id="intro-gnd-mid"
            transform="translate(120, 196) scale(0.92)"
            stroke="#AD703B"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          >
            <path className="intro-draw" d="M 0 12.5 L -18 12.5" />
            <path className="intro-draw" d="M 0 12.5 L 18 12.5" />
          </g>
          <g
            id="intro-gnd-top"
            transform="translate(120, 196) scale(0.92)"
            stroke="#AD703B"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          >
            <path className="intro-draw" d="M 0 0 L -28 0" />
            <path className="intro-draw" d="M 0 0 L 28 0" />
          </g>

          <g mask="url(#intro-mi-back)">
            <path
              id="intro-pcb-trunk"
              className="intro-draw"
              d="M 120 196 L 120 182"
              stroke="#AD703B"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />
            <path
              id="intro-pcb-left"
              className="intro-draw"
              d="M 120 182 L 106 182 L 88 166 L 44 166"
              stroke="#AD703B"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              id="intro-pcb-right"
              className="intro-draw"
              d="M 120 182 L 134 182 L 152 166 L 196 166"
              stroke="#AD703B"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              id="intro-pcb-to-o"
              className="intro-draw"
              d="M 120 182 L 120 154"
              stroke="#AD703B"
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          <g
            id="intro-pcb-pads"
            fill="none"
            stroke="#AD703B"
            strokeWidth="4.5"
            strokeLinecap="round"
          >
            <path className="intro-draw" d="M 44.2 166 A 6.2 6.2 0 1 0 31.8 166" />
            <path className="intro-draw" d="M 44.2 166 A 6.2 6.2 0 1 1 31.8 166" />
            <path className="intro-draw" d="M 195.8 166 A 6.2 6.2 0 1 0 208.2 166" />
            <path className="intro-draw" d="M 195.8 166 A 6.2 6.2 0 1 1 208.2 166" />
          </g>

          <g clipPath="url(#intro-clip-above-o)">
            <g mask="url(#intro-mi-back)">
              <path
                id="intro-stem"
                className="intro-draw"
                d="M 120 102 C 113 92, 127 82, 120 71"
                stroke="#059669"
                strokeWidth="6.4"
                strokeLinecap="round"
                fill="none"
              />
            </g>
            <g
              id="intro-leaves"
              mask="url(#intro-mi-leaves)"
              className="intro-leaf-el"
              style={{ transformOrigin: "120px 71px" }}
            >
              <g transform="translate(120, 70)">
                <path
                  d="M 0 -4 C -15 -18, -14 -45, 1 -62 C 16 -45, 15 -18, 0 -4 Z"
                  fill="#10B981"
                />
                <path
                  d="M -4 2 C -26 2, -56 -16, -64 -40 C -39 -42, -18 -22, -4 2 Z"
                  fill="#10B981"
                />
                <path
                  d="M 4 2 C 26 2, 56 -16, 64 -40 C 39 -42, 18 -22, 4 2 Z"
                  fill="#10B981"
                />
              </g>
            </g>
          </g>

          <g
            id="intro-o-ring"
            transform="translate(120, 128) scale(0.96)"
            stroke="#10B981"
            strokeWidth="10.2"
            strokeLinecap="round"
            fill="none"
          >
            <path
              className="intro-draw"
              d="M 0 28.5 C 16 28.5, 28 18, 29 2 C 30 -14, 19 -28, 0 -28"
            />
            <path
              className="intro-draw"
              d="M 0 28.5 C -16 28.5, -28 18, -29 2 C -30 -14, -19 -28, 0 -28"
            />
          </g>

          <g transform="translate(120, 128) scale(0.96)">
            <g
              id="intro-seed-cradle"
              stroke="#AD703B"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            >
              <path className="intro-draw" d="M 0 15.25 C -4 15.25, -8 13.5, -11 10" />
              <path className="intro-draw" d="M 0 15.25 C 4 15.25, 8 13.5, 11 10" />
            </g>
            <circle
              id="intro-seed-core"
              cx="0"
              cy="-1.5"
              r="8.2"
              fill="#FACC15"
              style={{
                transformOrigin: "0px -1.5px",
                transition:
                  "transform 0.28s cubic-bezier(0.34,1.56,0.64,1), opacity 0.2s ease",
              }}
            />
          </g>

          <circle
            id="intro-crown-dot"
            cx="120"
            cy="71"
            r="4.9"
            fill="#FACC15"
            style={{
              transformOrigin: "120px 71px",
              transition:
                "transform 0.28s cubic-bezier(0.34,1.56,0.64,1), opacity 0.2s ease",
            }}
          />

          <g id="intro-waves" stroke="#FACC15" strokeLinecap="round" fill="none">
            <path
              className="intro-draw"
              strokeWidth="5.4"
              d="M 74.34 133.61 A 46 46 0 0 1 85.28 97.82"
            />
            <path
              className="intro-draw"
              strokeWidth="5.4"
              d="M 165.66 133.61 A 46 46 0 0 0 154.72 97.82"
            />
            <path
              className="intro-draw"
              strokeWidth="4.8"
              opacity="0.92"
              d="M 59.59 136.49 A 61 61 0 0 1 74.67 87.18"
            />
            <path
              className="intro-draw"
              strokeWidth="4.8"
              opacity="0.92"
              d="M 180.41 136.49 A 61 61 0 0 0 165.33 87.18"
            />
          </g>
        </svg>
  );
});
