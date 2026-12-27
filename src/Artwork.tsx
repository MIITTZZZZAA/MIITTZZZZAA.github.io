import type { Project } from "./projects";
export function Artwork({ art, name }: Project) {
  const steps = (n: number) => Array.from({ length: n }, (_, i) => i);
  return (
    <svg
      viewBox="-180 -105 360 210"
      aria-hidden="true"
      className={"cover " + (art || "generic")}
    >
      {art === "moon" ? (
        <g fill="#f3d291">
          {steps(85).map((i) => (
            <circle
              key={i}
              cx={Math.sin(i * 47) * 174}
              cy={Math.cos(i * 13) * 101}
              r={i % 4 === 0 ? 1 : 0.45}
            />
          ))}
          {steps(90).map((i) => (
            <path
              key={i}
              transform={"rotate(" + 4 * i + ")"}
              d={i % 5 ? "M0 -90v4" : "M0 -90v9"}
              stroke="currentColor"
            />
          ))}
          <circle r="77" fill="none" stroke="currentColor" />
          <path d="M24 -54A59 59 0 1 0 24 54A61 61 0 0 1 24 -54" />
          <path d="M26 -34Q28 -10 46 -9Q28 -7 26 15Q24 -7 6 -9Q24 -10 26 -34M48 13l3 9 8 3-8 2-3 9-3-9-8-2 8-3Z" />
        </g>
      ) : art === "record" ? (
        <g transform="rotate(-23)">
          <circle r="96" fill="#19171f" />
          {steps(28).map((i) => (
            <circle
              key={i}
              r={39 + i * 2}
              fill="none"
              stroke={i % 6 ? "#423e4c" : "#100f11"}
              strokeWidth=".8"
            />
          ))}
          <path d="M-23 -92L23 -92L-23 92H23Z" fill="#fff" opacity=".14" />
          <circle r="34" fill="#f26939" />
          <path d="M-25 -9H25M-23 10H23" stroke="#19171f" strokeWidth="3" />
          <circle r="5" fill="#ded4fd" />
        </g>
      ) : art === "fruit" ? (
        <g transform="translate(-12 14) rotate(-23)">
          <path d="M0 -64Q53 -111 120 -49Q52 -22 0 -64" fill="#204839" />
          <path d="M0 -64L101 -54" stroke="#e0eebf" />
          <circle r="75" fill="#f86a26" />
          <circle r="68" fill="#fff3cd" />
          {steps(10).map((i) => (
            <path
              key={i}
              transform={"rotate(" + 36 * i + ")"}
              d="M-2 -10L-17 -55Q-20 -65 0 -63Q20 -65 17 -55L2 -10Z"
              fill={i % 2 ? "#ff8b29" : "#ff721d"}
            />
          ))}
        </g>
      ) : (
        <g
          fill="none"
          stroke="currentColor"
          transform={"rotate(" + name.length * 13 + ")"}
        >
          {steps(32).map((i) => (
            <ellipse
              key={i}
              rx="103"
              ry={26 + name.length}
              transform={"rotate(" + i * 4 + ")"}
            />
          ))}
        </g>
      )}
    </svg>
  );
}
