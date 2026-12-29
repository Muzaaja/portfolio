"use client";

import { useState } from "react";

export interface CoastalFooterRidgeProps {
  /** Optional custom transparent ridge image path; defaults to bespoke inline SVG shoreline */
  ridgeImageSrc?: string;
}

/**
 * Bespoke Low-Profile Coastal Shoreline Border (Small Beach Rocks & Swaying Ilalang Grass)
 *
 * - Drawn specifically for the Matte Evergreen (#111C16) -> Pure Black (#000000) transition.
 * - Uses preserveAspectRatio="xMidYMax slice" so grass blades and small coastal stones stay
 *   naturally proportioned and never stretch horizontally across wide viewports.
 */
export function CoastalFooterRidge({ ridgeImageSrc }: CoastalFooterRidgeProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (ridgeImageSrc && !imgFailed) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none relative -mb-px w-full overflow-hidden bg-transparent leading-none select-none"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={ridgeImageSrc}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          className="block h-[84px] w-full object-cover object-bottom sm:h-[112px] md:h-[132px]"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative -mb-px w-full overflow-hidden bg-transparent leading-none select-none"
    >
      <svg
        viewBox="0 0 1440 130"
        fill="none"
        preserveAspectRatio="xMidYMax slice"
        className="block h-[76px] w-full sm:h-[96px] md:h-[118px]"
      >
        {/* Back subtle misty shoreline depth layer (#0A120E) for soft #111C16 -> #000000 transition */}
        <g fill="#0A120E">
          <path d="M0 94 C 140 84, 270 92, 410 98 C 560 105, 690 106, 840 101 C 990 96, 1150 86, 1300 90 C 1365 92, 1410 95, 1440 93 L 1440 132 L 0 132 Z" />
          {/* Distant faint ilalang blades */}
          <path d="M98 94 Q 90 66 78 48 Q 92 68 102 94 Z" />
          <path d="M112 94 Q 116 64 128 46 Q 119 67 116 94 Z" />
          <path d="M244 96 Q 238 72 228 56 Q 241 74 248 96 Z" />
          <path d="M1185 92 Q 1179 66 1168 48 Q 1182 68 1189 92 Z" />
          <path d="M1322 92 Q 1330 64 1344 46 Q 1332 68 1326 92 Z" />
        </g>

        {/* Foreground pure black (#000000) shoreline: gentle low ground + small coastal pebbles/rocks + swaying ilalang grass */}
        <g fill="#000000">
          {/* Smooth undulating low coastal ground */}
          <path d="M0 102 C 120 96, 235 101, 360 107 C 505 113, 660 115, 810 112 C 965 109, 1110 101, 1255 98 C 1335 96, 1395 99, 1440 101 L 1440 132 L 0 132 Z" />

          {/* Small coastal stones & rounded beach pebbles (left cluster) */}
          <path d="M26 105 C 28 93, 46 89, 60 92 C 72 95, 76 101, 78 108 Z" />
          <path d="M70 106 C 74 97, 89 95, 99 98 C 107 101, 110 105, 112 109 Z" />
          <path d="M168 105 C 172 94, 190 90, 206 94 C 218 97, 223 103, 225 110 Z" />
          <path d="M216 108 C 220 100, 233 98, 243 101 C 250 103, 253 107, 254 111 Z" />
          <path d="M318 110 C 322 102, 336 99, 349 102 C 357 104, 360 108, 362 112 Z" />

          {/* Subtle scattered low pebbles across center */}
          <path d="M518 115 C 522 108, 535 106, 546 109 C 553 111, 556 114, 558 118 Z" />
          <path d="M694 116 C 698 109, 714 106, 728 109 C 737 111, 741 115, 743 119 Z" />
          <path d="M884 114 C 888 107, 901 105, 912 108 C 919 110, 922 113, 924 117 Z" />

          {/* Small coastal stones & rounded beach pebbles (right cluster) */}
          <path d="M1078 108 C 1082 99, 1098 96, 1111 99 C 1120 101, 1124 106, 1126 111 Z" />
          <path d="M1195 105 C 1200 94, 1218 90, 1234 94 C 1246 97, 1251 102, 1253 109 Z" />
          <path d="M1246 106 C 1251 98, 1265 95, 1276 98 C 1284 100, 1287 104, 1289 108 Z" />
          <path d="M1354 104 C 1358 92, 1378 88, 1396 92 C 1409 95, 1414 101, 1416 108 Z" />

          {/* Delicate coastal ilalang grass tufts (left side) */}
          <path d="M44 104 Q 36 74 22 54 Q 39 74 48 104 Z" />
          <path d="M52 104 Q 50 68 42 42 Q 55 68 56 104 Z" />
          <path d="M58 104 Q 66 74 82 54 Q 69 76 62 104 Z" />
          <path d="M136 105 Q 128 76 116 56 Q 132 77 140 105 Z" />
          <path d="M142 105 Q 145 72 154 46 Q 148 74 146 105 Z" />
          <path d="M148 105 Q 158 80 172 64 Q 160 82 152 105 Z" />
          <path d="M268 108 Q 262 84 252 68 Q 265 85 272 108 Z" />
          <path d="M274 108 Q 278 80 288 60 Q 280 82 278 108 Z" />
          <path d="M280 109 Q 290 88 302 74 Q 291 89 283 109 Z" />

          {/* Very sparse tiny grass sprigs near center */}
          <path d="M452 113 Q 448 96 441 85 Q 450 97 455 113 Z" />
          <path d="M457 113 Q 461 95 469 83 Q 462 97 460 113 Z" />
          <path d="M978 112 Q 974 94 966 82 Q 976 95 981 112 Z" />
          <path d="M983 112 Q 988 95 996 84 Q 989 96 986 112 Z" />

          {/* Delicate coastal ilalang grass tufts (right side) */}
          <path d="M1148 107 Q 1140 82 1128 65 Q 1143 83 1152 107 Z" />
          <path d="M1154 107 Q 1157 78 1166 56 Q 1159 80 1158 107 Z" />
          <path d="M1160 107 Q 1170 84 1184 68 Q 1172 86 1164 107 Z" />
          <path d="M1292 104 Q 1283 74 1270 52 Q 1286 75 1296 104 Z" />
          <path d="M1299 104 Q 1301 68 1310 42 Q 1304 71 1303 104 Z" />
          <path d="M1306 104 Q 1316 76 1330 58 Q 1318 78 1310 104 Z" />
          <path d="M1398 103 Q 1392 78 1380 60 Q 1395 79 1402 103 Z" />
          <path d="M1404 103 Q 1410 74 1422 54 Q 1412 76 1408 103 Z" />
        </g>
      </svg>
    </div>
  );
}
