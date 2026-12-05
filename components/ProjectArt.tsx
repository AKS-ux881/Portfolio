import type { Project } from "@/lib/content";

// Abstract placeholder art. Drop real photos at /public/projects/<id>.jpg
// and they will cover this automatically.
export default function ProjectArt({ kind }: { kind: Project["art"] }) {
  if (kind === "chip") {
    const pins = Array.from({ length: 10 }, (_, i) => 150 + i * 28);
    return (
      <svg viewBox="0 0 640 400" className="h-full w-full text-bone/70" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect x="190" y="90" width="260" height="220" rx="6" className="art-line" />
        <rect x="222" y="122" width="196" height="156" rx="3" className="art-line" style={{ color: "#d6ff3f" }} />
        <text x="320" y="196" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="22" fill="#d6ff3f">8051</text>
        <text x="320" y="224" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="currentColor">MOV A,#55H</text>
        {pins.map((x, i) => (
          <g key={i}>
            {x > 200 && x < 440 && (<>
              <line x1={x} y1="90" x2={x} y2="50" className="art-line" />
              <line x1={x} y1="310" x2={x} y2="350" className="art-line" />
            </>)}
          </g>
        ))}
        {[130, 158, 186, 214, 242, 270, 298].map((y, i) => (
          <g key={y}>
            <line x1="190" y1={y} x2="150" y2={y} className="art-line" />
            <line x1="450" y1={y} x2="490" y2={y} className="art-line" />
            <circle r="3" fill="#d6ff3f">
              <animateMotion dur={`${2.4 + i * 0.3}s`} repeatCount="indefinite" path={`M150 ${y} L190 ${y} L222 ${y}`} />
            </circle>
          </g>
        ))}
      </svg>
    );
  }

  if (kind === "wave") {
    const d = "M0 200 L90 200 L110 200 L125 150 L140 250 L155 120 L172 215 L190 200 L300 200 L320 200 L335 150 L350 250 L365 120 L382 215 L400 200 L510 200 L530 200 L545 150 L560 250 L575 120 L592 215 L610 200 L640 200";
    return (
      <svg viewBox="0 0 640 400" className="h-full w-full text-bone/70" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {[100, 150, 200, 250, 300].map((y) => (<line key={y} x1="0" x2="640" y1={y} y2={y} stroke="currentColor" strokeOpacity="0.12" />))}
        <path d={d} className="art-line" style={{ color: "#d6ff3f" }} strokeDasharray="900" strokeDashoffset="900">
          <animate attributeName="stroke-dashoffset" from="900" to="0" dur="3.2s" repeatCount="indefinite" />
        </path>
        <g fontFamily="JetBrains Mono, monospace" fontSize="11" fill="currentColor">
          <text x="24" y="44">HR</text><text x="24" y="62" fill="#d6ff3f" fontSize="20">72</text>
          <text x="120" y="44">SpO₂</text><text x="120" y="62" fill="#d6ff3f" fontSize="20">98</text>
          <text x="230" y="44">TEMP</text><text x="230" y="62" fill="#d6ff3f" fontSize="20">36.7</text>
        </g>
        <rect x="24" y="330" width="170" height="40" rx="20" className="art-line" />
        <circle cx="46" cy="350" r="6" fill="#d6ff3f" />
        <text x="62" y="354" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="currentColor">LIVE · MQTT</text>
      </svg>
    );
  }

  const nodes = [[120, 110], [520, 90], [90, 290], [540, 300], [320, 360], [320, 40]];
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full text-bone/70" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <line x1="320" y1="200" x2={x} y2={y} className="art-line" strokeDasharray="4 6" />
          <circle cx={x} cy={y} r="9" className="art-line" />
          <circle r="3" fill="#d6ff3f">
            <animateMotion dur={`${2.2 + i * 0.35}s`} repeatCount="indefinite" path={`M${x} ${y} L320 200`} />
          </circle>
        </g>
      ))}
      <circle cx="320" cy="200" r="46" className="art-line" style={{ color: "#d6ff3f" }} />
      <circle cx="320" cy="200" r="64" className="art-line" strokeOpacity="0.4" />
      <text x="320" y="206" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="16" fill="#d6ff3f">HUB</text>
    </svg>
  );
}
