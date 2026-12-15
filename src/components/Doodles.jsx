/* Hand-drawn style SVG scenery: paintbrush-stroke mountain ridges, sketch
 * hatching, clouds, birds, suns, spirals and sparkles. Pure inline SVG —
 * zero image weight, animates with CSS, respects reduced-motion. */

function Star4({ x, y, s = 18, color = '#E95B9D', delay = 0 }) {
  return (
    <path
      className="twinkle-star"
      style={{ animationDelay: `${delay}s` }}
      transform={`translate(${x} ${y}) scale(${s / 24})`}
      d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z"
      fill={color}
    />
  );
}

function Plus({ x, y, s = 10, color = '#171D20', w = 3 }) {
  return (
    <path d={`M${x - s} ${y} H${x + s} M${x} ${y - s} V${y + s}`} stroke={color} strokeWidth={w} strokeLinecap="round" fill="none" />
  );
}

function Bird({ x, y, s = 1, color = '#171D20' }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 6 Q9 -6 18 4 Q27 -6 36 6"
      stroke={color} strokeWidth="3" fill="none" strokeLinecap="round"
    />
  );
}

function Cloud({ x, y, s = 1, color = '#171D20', delay = 0 }) {
  return (
    <g className="cloud-drift" style={{ animationDelay: `${delay}s` }} transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d="M8 44 a14 14 0 0 1 2-27.8 A20 20 0 0 1 48 8 a17 17 0 0 1 16 10.6 A13 13 0 0 1 104 32 a12 12 0 0 1 -4 12 Z"
        fill="rgba(255,255,255,.65)" stroke={color} strokeWidth="3" strokeLinejoin="round"
      />
      <path d="M22 34 h10 M52 28 h12 M78 36 h10" stroke={color} strokeWidth="2.5" strokeLinecap="round" opacity=".6" />
    </g>
  );
}

function Sun({ x, y, r = 58 }) {
  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    const x1 = x + Math.cos(a) * (r + 12);
    const y1 = y + Math.sin(a) * (r + 12);
    const x2 = x + Math.cos(a) * (r + (i % 2 ? 26 : 36));
    const y2 = y + Math.sin(a) * (r + (i % 2 ? 26 : 36));
    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#171D20" strokeWidth="4" strokeLinecap="round" />;
  });
  return (
    <g>
      <g className="sun-rays">{rays}</g>
      <circle cx={x} cy={y} r={r} fill="#E95B9D" stroke="#171D20" strokeWidth="3.5" />
      <circle cx={x - r * 0.32} cy={y - r * 0.1} r={r * 0.09} fill="#171D20" />
      <circle cx={x + r * 0.32} cy={y - r * 0.1} r={r * 0.09} fill="#171D20" />
      <path d={`M${x - r * 0.34} ${y + r * 0.18} Q${x} ${y + r * 0.44} ${x + r * 0.34} ${y + r * 0.18}`} stroke="#171D20" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <circle cx={x - r * 0.52} cy={y + r * 0.16} r={r * 0.13} fill="#F5B4D0" opacity=".85" />
      <circle cx={x + r * 0.52} cy={y + r * 0.16} r={r * 0.13} fill="#F5B4D0" opacity=".85" />
    </g>
  );
}

const HATCH_PEAKS = [
  [360, 560], [500, 650], [760, 670], [1030, 655], [1290, 665], [620, 585], [900, 575],
];

function Hatching() {
  const lines = [];
  HATCH_PEAKS.forEach(([px, py], pi) => {
    for (let i = 0; i < 5; i += 1) {
      const x = px - 46 + i * 22 + (pi % 2) * 6;
      const y = py + 26 + i * 7;
      lines.push(
        <path key={`${pi}-${i}`} d={`M${x} ${y} l-16 26`} stroke="#F5F3EE" strokeWidth="2.5" strokeLinecap="round" opacity=".4" />,
      );
    }
  });
  return <g aria-hidden="true">{lines}</g>;
}

/* FULL HERO BACKDROP — giant brush-stroke mountains + sky doodles. */
export function MountainBackdrop() {
  return (
    <svg className="mountain-backdrop" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="mtnFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#394147" />
          <stop offset="58%" stopColor="#171D20" stopOpacity=".96" />
          <stop offset="100%" stopColor="#F5F3EE" />
        </linearGradient>
        <linearGradient id="mtnMid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4A5359" />
          <stop offset="70%" stopColor="#232B2F" />
          <stop offset="100%" stopColor="#232B2F" stopOpacity=".55" />
        </linearGradient>
      </defs>

      {/* sky doodles */}
      <Sun x={1148} y={168} r={56} />
      <Cloud x={70} y={86} s={1.15} delay={0} />
      <Cloud x={430} y={52} s={0.8} delay={-3} />
      <Cloud x={880} y={300} s={0.62} delay={-5} />
      <g className="birds-fly">
        <Bird x={250} y={150} s={1.1} />
        <Bird x={330} y={118} s={0.85} />
        <Bird x={640} y={190} s={0.95} />
        <Bird x={700} y={160} s={0.7} />
      </g>
      <Star4 x={540} y={110} s={26} color="#E95B9D" />
      <Star4 x={790} y={80} s={18} color="#171D20" delay={0.8} />
      <Star4 x={180} y={300} s={20} color="#F5B4D0" delay={1.4} />
      <Star4 x={1330} y={330} s={24} color="#E95B9D" delay={1.9} />
      <Plus x={470} y={260} s={11} />
      <Plus x={980} y={130} s={9} color="#B8326B" />
      <Plus x={120} y={430} s={12} color="#A6A49E" />
      <circle cx="330" cy="330" r="26" fill="none" stroke="#A6A49E" strokeWidth="2.5" strokeDasharray="7 8" />
      <circle cx="1370" cy="150" r="18" fill="none" stroke="#E95B9D" strokeWidth="3" strokeDasharray="6 7" />
      <circle cx="330" cy="330" r="4" fill="#E95B9D" />
      {/* spiral doodle */}
      <path d="M210 250 a8 8 0 1 1 8 8 a16 16 0 1 1 -16 -16 a26 26 0 1 1 26 26 a38 38 0 1 1 -38 -38" fill="none" stroke="#171D20" strokeWidth="3" strokeLinecap="round" opacity=".75" />
      {/* squiggle + arrow */}
      <path d="M420 360 q18 -18 36 0 t36 0 t36 0" fill="none" stroke="#B8326B" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M1080 350 q40 26 84 10" fill="none" stroke="#171D20" strokeWidth="3" strokeLinecap="round" markerEnd="url(#doodleArrow)" />
      <defs>
        <marker id="doodleArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#171D20" />
        </marker>
      </defs>
      {/* ink splatters */}
      <circle cx="1240" cy="420" r="5" fill="#171D20" opacity=".7" />
      <circle cx="1270" cy="445" r="3" fill="#171D20" opacity=".6" />
      <circle cx="1212" cy="448" r="3.5" fill="#E95B9D" opacity=".8" />
      <circle cx="90" cy="520" r="4" fill="#171D20" opacity=".55" />
      <circle cx="112" cy="545" r="2.5" fill="#E95B9D" opacity=".75" />

      {/* back ridge */}
      <path d="M0 900 L0 640 L140 535 L260 590 L390 478 L520 562 L650 505 L790 575 L930 488 L1060 555 L1190 505 L1320 565 L1440 518 L1440 900 Z" fill="#CFC8B4" opacity=".85" />
      <path d="M390 478 L430 512 L390 528 L352 512 Z" fill="#FFFFFF" opacity=".9" />
      <path d="M930 488 L968 518 L930 534 L894 518 Z" fill="#FFFFFF" opacity=".85" />

      {/* mid ridge */}
      <path d="M0 900 L0 732 L120 618 L240 678 L360 562 L500 652 L620 588 L760 672 L900 578 L1030 658 L1160 602 L1290 668 L1440 615 L1440 900 Z" fill="url(#mtnMid)" />
      {/* snowcaps */}
      <path d="M360 562 L398 596 L360 612 L322 596 Z" fill="#FFFFFF" opacity=".95" />
      <path d="M900 578 L936 610 L900 626 L866 610 Z" fill="#FFFFFF" opacity=".9" />
      <path d="M1160 602 L1192 630 L1160 644 L1130 630 Z" fill="#FFFFFF" opacity=".85" />

      {/* giant paintbrush strokes riding the mid ridge */}
      <path className="brush-draw" d="M-10 742 L120 628 L240 688 L360 572 L500 662 L620 598 L760 682 L900 588 L1030 668 L1160 612 L1290 678 L1450 625" fill="none" stroke="#171D20" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" opacity=".9" />
      <path className="brush-draw" style={{ animationDelay: '.55s' }} d="M120 618 L240 678 L360 562 L500 652" fill="none" stroke="#E95B9D" strokeWidth="7" strokeLinecap="round" opacity=".9" />
      <path className="brush-draw" style={{ animationDelay: '.8s' }} d="M760 672 L900 578 L1030 658 L1160 602" fill="none" stroke="#F5B4D0" strokeWidth="6" strokeLinecap="round" opacity=".85" />
      <path className="brush-draw" style={{ animationDelay: '1.1s' }} d="M-10 752 L180 668 L420 640 L700 706 L980 652 L1260 700 L1450 660" fill="none" stroke="#A6A49E" strokeWidth="4" strokeLinecap="round" opacity=".5" />

      <Hatching />

      {/* front ridge */}
      <path d="M0 900 L0 828 L180 728 L330 788 L480 698 L650 778 L820 712 L990 792 L1150 728 L1310 798 L1440 748 L1440 900 Z" fill="url(#mtnFront)" />
      <path d="M480 698 L520 736 L480 754 L442 736 Z" fill="#FFFFFF" opacity=".8" />
      <path d="M990 792 L1024 820 L990 834 L958 820 Z" fill="#FFFFFF" opacity=".65" />
      <path className="brush-draw" style={{ animationDelay: '.35s' }} d="M-10 840 L180 738 L330 798 L480 708 L650 788 L820 722 L990 802 L1150 738 L1310 808 L1450 758" fill="none" stroke="#0E1315" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" opacity=".75" />
      <path className="brush-draw" style={{ animationDelay: '1s' }} d="M480 698 L650 778 L820 712" fill="none" stroke="#E95B9D" strokeWidth="6" strokeLinecap="round" opacity=".8" />
    </svg>
  );
}

/* Scattered doodles used as a faint section background. */
export function DoodleScatter({ stroke = '#B8326B', opacity = 0.32 }) {
  return (
    <svg className="doodle-scatter" viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid slice" style={{ opacity }} aria-hidden="true" focusable="false">
      <g fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round">
        <circle cx="120" cy="120" r="34" strokeDasharray="8 10" />
        <circle cx="120" cy="120" r="5" fill={stroke} stroke="none" />
        <path d="M1280 90 a10 10 0 1 1 10 10 a20 20 0 1 1 -20 -20 a32 32 0 1 1 32 32" />
        <path d="M60 560 q24 -24 48 0 t48 0 t48 0" />
        <path d="M1180 600 q30 -26 62 -6" />
        <path d="M1218 578 l26 14 -30 8" strokeLinejoin="round" />
        <path d="M700 60 q14 14 0 28 q-14 14 0 28" opacity=".8" />
        <path d="M240 380 l26 26 M266 380 l-26 26" />
        <path d="M1330 400 l24 24 M1354 400 l-24 24" />
        <rect x="660" y="600" width="44" height="44" rx="10" transform="rotate(12 682 622)" strokeDasharray="7 8" />
        <path d="M90 300 q18 -18 36 0 t36 0" opacity=".8" />
        <path d="M1090 300 q22 22 44 0 q-22 -22 -44 0 Z" />
      </g>
      <Star4 x={420} y={80} s={22} color={stroke} />
      <Star4 x={980} y={140} s={18} color={stroke} delay={1} />
      <Star4 x={180} y={640} s={20} color={stroke} delay={1.7} />
      <circle cx="520" cy="640" r="4" fill={stroke} />
      <circle cx="548" cy="618" r="3" fill={stroke} opacity=".7" />
      <circle cx="880" cy="430" r="4.5" fill={stroke} />
      <circle cx="908" cy="452" r="3" fill={stroke} opacity=".7" />
    </svg>
  );
}

/* Animated paintbrush divider — draws itself when revealed. */
export function BrushDivider() {
  return (
    <svg className="brush-divider" viewBox="0 0 1200 64" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path className="brush-path" d="M-10 40 C 240 14, 420 54, 640 34 S 1020 20, 1210 38" fill="none" stroke="#E95B9D" strokeWidth="11" strokeLinecap="round" />
      <path className="brush-path" style={{ animationDelay: '.25s' }} d="M30 22 C 300 36, 560 10, 820 26 S 1120 30, 1190 18" fill="none" stroke="#171D20" strokeWidth="5" strokeLinecap="round" opacity=".65" />
      <circle cx="150" cy="48" r="4" fill="#171D20" opacity=".7" />
      <circle cx="1030" cy="16" r="4" fill="#E95B9D" />
      <circle cx="1062" cy="30" r="2.6" fill="#171D20" opacity=".6" />
    </svg>
  );
}

/* Banner strip for inner pages: mini mountain range + sky doodles. */
export function DoodleStrip() {
  return (
    <svg className="doodle-strip" viewBox="0 0 1440 280" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="stripFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#232B2F" />
          <stop offset="70%" stopColor="#171D20" stopOpacity=".95" />
          <stop offset="100%" stopColor="#F5F3EE" />
        </linearGradient>
      </defs>
      <Sun x={1210} y={74} r={34} />
      <Cloud x={120} y={20} s={0.75} />
      <Cloud x={620} y={8} s={0.55} delay={-2} />
      <g className="birds-fly">
        <Bird x={330} y={60} s={0.9} />
        <Bird x={410} y={40} s={0.65} />
        <Bird x={860} y={70} s={0.8} />
      </g>
      <Star4 x={520} y={44} s={20} color="#E95B9D" />
      <Star4 x={90} y={110} s={16} color="#171D20" delay={1} />
      <Plus x={240} y={120} s={9} color="#B8326B" />
      <circle cx="1050" cy="60" r="15" fill="none" stroke="#A6A49E" strokeWidth="2.5" strokeDasharray="6 7" />
      <path d="M0 280 L0 190 L150 120 L280 168 L420 96 L560 162 L710 118 L860 172 L1010 110 L1160 166 L1310 128 L1440 158 L1440 280 Z" fill="#CFC8B4" opacity=".85" />
      <path d="M420 96 L456 128 L420 142 L386 128 Z" fill="#FFFFFF" opacity=".9" />
      <path d="M1010 110 L1042 138 L1010 152 L980 138 Z" fill="#FFFFFF" opacity=".85" />
      <path d="M0 280 L0 222 L170 148 L320 200 L470 138 L620 196 L770 150 L920 204 L1070 146 L1220 198 L1370 162 L1440 180 L1440 280 Z" fill="url(#stripFade)" />
      <path className="brush-draw" d="M-10 228 L170 154 L320 206 L470 144 L620 202 L770 156 L920 210 L1070 152 L1220 204 L1370 168 L1450 186" fill="none" stroke="#0E1315" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" opacity=".7" />
      <path className="brush-draw" style={{ animationDelay: '.5s' }} d="M470 138 L620 196 L770 150" fill="none" stroke="#E95B9D" strokeWidth="6" strokeLinecap="round" opacity=".9" />
      <path className="brush-draw" style={{ animationDelay: '.8s' }} d="M1070 146 L1220 198" fill="none" stroke="#F5B4D0" strokeWidth="5" strokeLinecap="round" opacity=".85" />
    </svg>
  );
}
