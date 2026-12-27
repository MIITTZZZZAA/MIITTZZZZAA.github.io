import { useEffect, useState } from "react";

const zone = "Europe/Bucharest";
const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: zone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});
const dateLabel = new Intl.DateTimeFormat("en-GB", {
  timeZone: zone,
  day: "2-digit",
});
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
function Metal({
  id,
  colors,
  vertical = false,
}: {
  id: string;
  colors: string[];
  vertical?: boolean;
}) {
  return (
    <linearGradient id={id} x2={vertical ? 0 : 1} y2={vertical ? 1 : 0}>
      {colors.map((c, i) => (
        <stop key={i} stopColor={"#" + c} offset={i / (colors.length - 1)} />
      ))}
    </linearGradient>
  );
}
const silver = [
  "535763",
  "d0d1d2",
  "fffefa",
  "858895",
  "ffffff",
  "b1b1b1",
  "505361",
];
const details = (
  <>
    <defs>
      <Metal id="steel" colors={silver} />
      <Metal
        id="edge"
        colors={[
          "fff",
          "aaaeb5",
          "ffffff",
          "777985",
          "353945",
          "e0e0df",
          "fff",
          "ababab",
          "faf9f5",
        ]}
        vertical
      />
      <Metal
        id="leather"
        colors={[
          "0b1021",
          "192644",
          "0d152e",
          "243354",
          "17213c",
          "0c142a",
          "1a2949",
          "090e21",
        ]}
      />
      <radialGradient id="shine">
        <stop stopColor="#91a8d6" stopOpacity=".33" />
        <stop offset="1" stopOpacity=".12" />
      </radialGradient>
      <radialGradient id="night" cx=".35" cy=".2" r=".86">
        <stop stopColor="#171747" />
        <stop offset=".65" stopColor="#090c29" />
        <stop offset="1" stopColor="#05071a" />
      </radialGradient>
      <pattern
        id="stars"
        width="79"
        height="83"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(19)"
      >
        {range(340).map((i) => (
          <circle
            key={i}
            cx={39.5 + 39 * Math.sin(i * i * 16)}
            cy={(i * 31.452) % 83}
            r={i % 37 === 0 ? 0.97 : i % 7 === 0 ? 0.67 : 0.42}
            fill={i % 3 ? "#fff" : "#9cb9ff"}
            opacity={0.22 + (i % 11) * 0.073}
          />
        ))}
      </pattern>
      <clipPath id="phase">
        <path d="M-44 53Q-36 17 0 17Q36 17 44 53Q21 39 0 60Q-21 39 -44 53" />
      </clipPath>
    </defs>
    {[0, 180].map((a) => (
      <g key={a} transform={"rotate(" + a + ")"}>
        {[-1, 1].map((s) => (
          <g key={s} transform={"scale(" + s + " 1)"}>
            <path
              d="M88 -224L105 -218L170 -88L91 -155Z"
              fill="url(#steel)"
              stroke="#888"
            />
            <path d="M90 -222L102 -218L151 -116L90 -152Z" fill="url(#edge)" />
          </g>
        ))}
        <path
          d="M-89 -180V-280Q-89 -305 -72 -302Q0 -338 72 -302Q89 -305 89 -280V-180Z"
          fill="url(#leather)"
          stroke="#080f21"
          strokeWidth="2"
        />
        <path
          d="M-88 -195L-87 -267Q-6 -304 87 -267L88 -195Z"
          fill="url(#shine)"
        />
        <path
          d="M-86 -262Q0 -299 86 -262M-26 -181L-20 -279M28 -281L33 -312"
          stroke="#01091d"
          strokeWidth="3"
          opacity=".52"
          fill="none"
        />
        {[-1, 1].map((s) => (
          <g key={s} transform={"scale(" + s + " 1)"}>
            <path d="M70 -301L71 -188" stroke="#090f20" strokeWidth="6" />
            <path
              d="M70 -301L71 -188"
              stroke="#374568"
              strokeDasharray="9 5"
              strokeWidth="3"
            />
          </g>
        ))}
      </g>
    ))}
    <rect
      x="177"
      y="-24"
      width="32"
      height="48"
      rx="9"
      fill="url(#steel)"
      stroke="#aaa"
    />
    {range(7).map((i) => (
      <rect
        key={i}
        x="181"
        y={i * 6 - 21}
        width="29"
        height="6"
        rx="3"
        fill="url(#edge)"
      />
    ))}
    <circle r="185" fill="url(#edge)" stroke="#989998" />
    <circle r="176" fill="url(#steel)" stroke="#63656b" />
    <circle r="171" fill="url(#edge)" stroke="white" strokeWidth="2" />
    <circle r="163" fill="url(#night)" stroke="#656471" strokeWidth="3" />
    <circle r="162" fill="url(#stars)" />
    {range(60).map((i) => (
      <g key={i} transform={"rotate(" + 6 * i + ")"}>
        {i % 5 ? (
          <path d="M0 -155v8" stroke="#eceff7" strokeWidth="1.6" />
        ) : (
          <>
            <path
              d="M0 -157L5 -151L2 -112L0 -110L-2 -112L-5 -151Z"
              fill="#ffffff"
            />
            <path d="M0 -157L5 -151L2 -112L0 -110Z" fill="#a2a7b3" />
          </>
        )}
      </g>
    ))}
    <g textAnchor="middle" fill="#fafafa">
      <path
        d="M-11 -64L0 -87L11 -64M-10 -72H10M0 -87V-65"
        stroke="#eceff3"
        strokeWidth="2.3"
        fill="none"
      />
      <circle cy="-88" r="3" fill="none" stroke="#eee" />
      <text y="-44" fontFamily="Georgia,serif" fontStyle="italic" fontSize="21">
        Atlantic
      </text>
      <text y="-34" fontSize="6.8" letterSpacing="1.2">
        SINCE 1888
      </text>
      <text y="81" fontFamily="Georgia,serif" fontStyle="italic" fontSize="15">
        Worldmaster
      </text>
      <text y="92" fontSize="7.5" letterSpacing=".8">
        AUTOMATIC
      </text>
    </g>
    <rect
      x="79"
      y="-13"
      width="25"
      height="26"
      fill="#111937"
      stroke="#343956"
    />
    <g clipPath="url(#phase)">
      <rect x="-45" y="16" width="90" height="46" fill="#162858" />
      {[-32, -22, 24, 34].map((x, i) => (
        <path
          key={x}
          transform={"translate(" + x + " " + [44, 32, 34, 46][i] + ")"}
          d="M0 -4L1 -1L4 0L1 1L0 4L-1 1L-4 0L-1 -1Z"
          fill="white"
        />
      ))}
    </g>
  </>
);
function Hand({
  angle,
  length,
  width,
}: {
  angle: number;
  length: number;
  width: number;
}) {
  return (
    <g transform={"rotate(" + angle + ")"} strokeLinejoin="round">
      <path
        d={`M-3 5L-${width} -28L0 -${length}L${width} -28L3 5Z`}
        fill="#fff"
        stroke="#ebebeb"
        strokeWidth="1.5"
      />
      <path d={`M0 5V-${length}L${width} -28L3 5Z`} fill="#a8acb4" />
    </g>
  );
}
export function Watch() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  const time = clock.format(now);
  const [h, m, s] = time.split(":").map(Number);
  // Approximate the position on a traditional moon disc from a reference new moon.
  const phase =
    ((now.getTime() - Date.UTC(2000, 0, 6, 18, 14)) / 86400000 / 29.53059) % 1;
  const offset = (phase - 0.5) * 118;
  return (
    <figure className="timepiece">
      <svg
        viewBox="-238 -329 476 658"
        role="img"
        aria-label={"Bucharest time " + time}
      >
        {details}
        <text x="91.5" y="7" textAnchor="middle" fill="#fafafa" fontSize="18">
          {dateLabel.format(now)}
        </text>
        <g clipPath="url(#phase)">
          <circle
            cx={offset}
            cy={37 + offset * offset * 0.009}
            r="17"
            fill="#edf1fc"
          />
        </g>
        <Hand angle={30 * h + m / 2} length={96} width={7} />
        <Hand angle={6 * m + s / 10} length={141} width={5} />
        <g transform={"rotate(" + 6 * s + ")"}>
          <path d="M0 -153V23" stroke="#f0f1f5" strokeWidth="2" />
        </g>
        <circle r="10" fill="url(#steel)" stroke="#fcfcfc" />
        <circle r="4" fill="url(#edge)" stroke="#888" />
      </svg>
      <figcaption>I’m a bit of a watch enthusiast, too.</figcaption>
    </figure>
  );
}
