// Three meshing gears drawn as blueprint line art. Rotation speeds are inversely
// proportional to tooth count so the teeth stay engaged while turning.

const MODULE_PITCH = 26; // arc length per tooth at the pitch circle

const r2 = (n: number) => Math.round(n * 100) / 100;

function gearPath(teeth: number, cx: number, cy: number, holeR: number) {
  const pitchR = (teeth * MODULE_PITCH) / (2 * Math.PI);
  const ra = pitchR + 7; // tip radius
  const rr = pitchR - 7; // root radius
  const step = 360 / teeth;
  const pt = (r: number, deg: number) => {
    const rad = (deg * Math.PI) / 180;
    return `${(cx + r * Math.cos(rad)).toFixed(2)},${(cy + r * Math.sin(rad)).toFixed(2)}`;
  };
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const c = i * step;
    pts.push(pt(rr, c - 0.32 * step), pt(ra, c - 0.2 * step), pt(ra, c + 0.2 * step), pt(rr, c + 0.32 * step));
  }
  const hole = `M${cx - holeR},${cy} a${holeR},${holeR} 0 1,0 ${holeR * 2},0 a${holeR},${holeR} 0 1,0 ${-holeR * 2},0`;
  return { d: `M${pts.join("L")}Z ${hole}`, pitchR, rr };
}

type GearProps = {
  teeth: number;
  cx: number;
  cy: number;
  phase: number;
  seconds: number;
  clockwise: boolean;
  color: string;
  label: string;
};

function Gear({ teeth, cx, cy, phase, seconds, clockwise, color, label }: GearProps) {
  const { d, rr } = gearPath(teeth, cx, cy, 12);
  return (
    <g>
      <g transform={`rotate(${phase} ${cx} ${cy})`}>
        <g
          className="gear-spin"
          style={{
            transformOrigin: `${cx}px ${cy}px`,
            animation: `${clockwise ? "gear-cw" : "gear-ccw"} ${seconds}s linear infinite`,
          }}
        >
          <path d={d} fill={color} fillOpacity={0.1} stroke={color} strokeWidth={1.6} fillRule="evenodd" />
          <circle cx={cx} cy={cy} r={r2(rr - 14)} fill="none" stroke={color} strokeOpacity={0.55} strokeWidth={1} strokeDasharray="4 4" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <line
              key={a}
              x1={r2(cx + 20 * Math.cos((a * Math.PI) / 180))}
              y1={r2(cy + 20 * Math.sin((a * Math.PI) / 180))}
              x2={r2(cx + (rr - 14) * Math.cos((a * Math.PI) / 180))}
              y2={r2(cy + (rr - 14) * Math.sin((a * Math.PI) / 180))}
              stroke={color}
              strokeOpacity={0.5}
              strokeWidth={1}
            />
          ))}
        </g>
      </g>
      {/* static centre-lines and callout */}
      <line x1={cx - 22} y1={cy} x2={cx + 22} y2={cy} stroke={color} strokeWidth={0.8} />
      <line x1={cx} y1={cy - 22} x2={cx} y2={cy + 22} stroke={color} strokeWidth={0.8} />
      <text x={cx + 6} y={cy - 16} fontSize={9} fill={color} fontFamily="var(--font-mono), monospace">
        {label}
      </text>
    </g>
  );
}

export default function Gears({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="40 0 300 360"
      className={className}
      role="img"
      aria-label="Animated meshing gears"
    >
      <Gear teeth={20} cx={150} cy={150} phase={0} seconds={40} clockwise color="#0ea5e9" label={`Z=20`} />
      <Gear teeth={12} cx={257.4} cy={72} phase={9} seconds={24} clockwise={false} color="#f59e0b" label={`Z=12`} />
      <Gear teeth={16} cx={237.7} cy={270.7} phase={20.25} seconds={32} clockwise={false} color="#38bdf8" label={`Z=16`} />
    </svg>
  );
}
