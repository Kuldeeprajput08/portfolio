// Layered 2D / 2.5D anatomical SVG silhouette — scientific neural editorial aesthetic
// Strictly violet (#A78BFA) & subtle neutral tones — ZERO blue/cyan.

export default function BrainArtwork({ activeRegion }: { activeRegion: string | null }) {
  return (
    <g aria-hidden="true" className="pointer-events-none select-none">
      {/* Subtle scientific drafting crosshairs */}
      <g stroke="#514B59" strokeWidth="0.6" opacity="0.32">
        <line x1="60" y1="280" x2="760" y2="280" strokeDasharray="3 9" />
        <line x1="410" y1="36" x2="410" y2="530" strokeDasharray="3 9" />
        <circle cx="410" cy="280" r="248" fill="none" strokeDasharray="2 12" />
      </g>

      {/* Layer 1 (2.5D back offset plate for delicate editorial depth) */}
      <path
        d="M 118 292 C 94 252, 98 186, 146 138 C 194 90, 276 64, 378 68 C 478 62, 578 88, 636 142 C 690 194, 712 256, 688 318 C 668 366, 622 390, 566 394 C 520 398, 492 384, 468 398 C 446 410, 412 428, 356 426 C 288 424, 240 402, 206 368 C 166 356, 134 326, 118 292 Z"
        transform="translate(10, 10)"
        fill="#A78BFA"
        fillOpacity="0.025"
        stroke="#514B59"
        strokeWidth="0.9"
        opacity="0.55"
      />

      {/* Layer 2 — Main Cerebral Cortex Silhouette */}
      <path
        d="M 118 292 C 94 252, 98 186, 146 138 C 194 90, 276 64, 378 68 C 478 62, 578 88, 636 142 C 690 194, 712 256, 688 318 C 668 366, 622 390, 566 394 C 520 398, 492 384, 468 398 C 446 410, 412 428, 356 426 C 288 424, 240 402, 206 368 C 166 356, 134 326, 118 292 Z"
        fill="#A78BFA"
        fillOpacity="0.04"
        stroke="#A78BFA"
        strokeOpacity="0.48"
        strokeWidth="1.25"
      />

      {/* Cerebellum Silhouette with Delicate Horizontal Folia */}
      <path
        d="M 476 396 C 508 386, 562 390, 594 416 C 618 436, 610 472, 576 488 C 540 504, 492 496, 472 470 C 458 450, 456 416, 476 396 Z"
        fill="#A78BFA"
        fillOpacity="0.035"
        stroke="#A78BFA"
        strokeOpacity="0.42"
        strokeWidth="1.1"
      />
      <g stroke="#A78BFA" strokeOpacity="0.22" strokeWidth="0.85" fill="none">
        <path d="M 476 420 Q 535 412, 592 428" />
        <path d="M 468 438 Q 534 429, 600 446" />
        <path d="M 470 456 Q 534 448, 594 464" />
        <path d="M 482 474 Q 532 468, 578 480" />
      </g>

      {/* Brainstem / Pons */}
      <path
        d="M 382 426 C 378 452, 384 484, 396 520 L 444 520 C 446 490, 456 462, 472 436"
        fill="#A78BFA"
        fillOpacity="0.028"
        stroke="#A78BFA"
        strokeOpacity="0.38"
        strokeWidth="1.1"
      />

      {/* Organic Cortical Fold Lines (Gyri / Sulci scientific illustration style) */}
      <g stroke="#A78BFA" strokeOpacity="0.24" strokeWidth="0.95" fill="none" strokeLinecap="round">
        {/* Sylvian fissure */}
        <path d="M 164 294 C 228 282, 294 268, 372 252 C 424 242, 472 238, 518 250" />
        {/* Central sulcus */}
        <path d="M 378 68 C 366 116, 354 156, 360 202 C 364 226, 362 240, 352 256" />
        {/* Frontal lobe sulci */}
        <path d="M 152 178 C 194 156, 240 162, 272 190" />
        <path d="M 134 236 C 180 218, 224 224, 256 248" />
        <path d="M 222 108 C 258 124, 286 118, 314 92" />
        {/* Parietal folds */}
        <path d="M 412 84 C 438 118, 472 128, 516 108" />
        <path d="M 448 168 C 488 158, 528 176, 558 156" />
        <path d="M 416 202 C 454 196, 488 214, 534 196" />
        {/* Occipital folds */}
        <path d="M 564 134 C 594 166, 622 174, 656 172" />
        <path d="M 578 214 C 618 218, 654 244, 680 264" />
        <path d="M 556 292 C 598 286, 636 304, 662 332" />
        <path d="M 530 344 C 566 350, 600 346, 634 366" />
        {/* Temporal folds */}
        <path d="M 218 334 C 276 320, 336 318, 398 330 C 442 338, 476 332, 508 318" />
        <path d="M 248 380 C 306 376, 368 380, 434 374" />
        <path d="M 294 408 C 344 402, 392 406, 444 398" />
      </g>

      {/* Subtle ambient highlight wash behind active region */}
      {activeRegion === "experience" && (
        <ellipse cx="195" cy="230" rx="95" ry="75" fill="#FF785A" fillOpacity="0.06" />
      )}
      {activeRegion === "erpica" && (
        <ellipse cx="400" cy="175" rx="150" ry="88" fill="#A78BFA" fillOpacity="0.08" />
      )}
      {activeRegion === "tech" && (
        <ellipse cx="355" cy="345" rx="165" ry="80" fill="#C6F36B" fillOpacity="0.055" />
      )}
      {activeRegion === "projects" && (
        <ellipse cx="620" cy="272" rx="95" ry="105" fill="#FF785A" fillOpacity="0.065" />
      )}
      {activeRegion === "identity" && (
        <ellipse cx="480" cy="465" rx="115" ry="52" fill="#A78BFA" fillOpacity="0.075" />
      )}

      {/* Subtle outer editorial region captions */}
      <g className="mono" fontSize="9.5" letterSpacing="1.6" fill="#99938C" opacity="0.65">
        <text x="112" y="96">A · EXPERIENCE</text>
        <text x="372" y="50">B · ERPICA ERP</text>
        <text x="642" y="138">D · PROJECTS</text>
        <text x="148" y="458">C · MERN ECOSYSTEM</text>
        <text x="530" y="520">E · IDENTITY</text>
      </g>
    </g>
  );
}
