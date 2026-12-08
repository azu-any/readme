interface FsmState {
  id: string;
  x: number;
  titleLines: string[];
  subtitle: string;
  monoSubtitle?: boolean;
  tone: "surface" | "lilac" | "seafoam";
}

const FSM_STATES: FsmState[] = [
  {
    id: "S1",
    x: 16,
    titleLines: ["WAIT FOR", "PLL"],
    subtitle: "pll_locked == 1",
    monoSubtitle: true,
    tone: "surface",
  },
  {
    id: "S2",
    x: 192,
    titleLines: ["WARMUP"],
    subtitle: "ADC init delay",
    tone: "surface",
  },
  {
    id: "S3",
    x: 368,
    titleLines: ["SETTLE", "DELAY 1"],
    subtitle: "MUX settle",
    tone: "lilac",
  },
  {
    id: "S4",
    x: 544,
    titleLines: ["TRIGGER", "SEQUENCE"],
    subtitle: "Start ADC read",
    tone: "seafoam",
  },
  {
    id: "S5",
    x: 720,
    titleLines: ["CAPTURE &", "ADVANCE"],
    subtitle: "Store & next ch",
    tone: "lilac",
  },
];

const BOX_W = 144;
const BOX_H = 114;
const BOX_Y = 24;
const MID_Y = BOX_Y + BOX_H / 2;

export function AbacoFsmDiagram() {
  return (
    <svg
      viewBox="0 0 880 228"
      role="img"
      aria-label="Five-state ADC polling finite state machine from top_abaco.v: State 1 WAIT FOR PLL (pll_locked == 1) transitions to State 2 WARMUP (ADC init delay), then State 3 SETTLE DELAY 1 (MUX settle), State 4 TRIGGER SEQUENCE (Start ADC read), and State 5 CAPTURE & ADVANCE (Store & next ch), with a dashed loop-back arrow from State 5 to State 3 labeled Advance channel index and repeat polling loop."
      className="mx-auto block h-auto w-full max-w-[820px]"
    >
      <title>5-state ADC polling finite state machine (top_abaco.v)</title>

      {/* Sequential solid directional arrows (1 -> 2 -> 3 -> 4 -> 5) */}
      {FSM_STATES.slice(0, -1).map((state, idx) => {
        const startX = state.x + BOX_W;
        const endX = FSM_STATES[idx + 1].x - 2;
        return (
          <g key={`arrow-${state.id}`}>
            <line
              x1={startX}
              y1={MID_Y}
              x2={endX - 6}
              y2={MID_Y}
              stroke="var(--teal-dark)"
              strokeWidth="1.5"
            />
            <polygon
              points={`${endX},${MID_Y} ${endX - 8},${MID_Y - 4.5} ${endX - 8},${MID_Y + 4.5}`}
              fill="var(--teal-dark)"
            />
          </g>
        );
      })}

      {/* Dashed loop-back arrow from State 5 (CAPTURE & ADVANCE) to State 3 (SETTLE DELAY 1) */}
      <path
        d={`M ${720 + BOX_W / 2} ${BOX_Y + BOX_H} L ${720 + BOX_W / 2} 174 Q ${720 + BOX_W / 2} 186 ${720 + BOX_W / 2 - 12} 186 L ${368 + BOX_W / 2 + 12} 186 Q ${368 + BOX_W / 2} 186 ${368 + BOX_W / 2} 174 L ${368 + BOX_W / 2} ${BOX_Y + BOX_H + 8}`}
        fill="none"
        stroke="var(--teal-dark)"
        strokeWidth="1.5"
        strokeDasharray="5 4"
      />
      <polygon
        points={`${368 + BOX_W / 2},${BOX_Y + BOX_H + 2} ${368 + BOX_W / 2 - 4.5},${BOX_Y + BOX_H + 10} ${368 + BOX_W / 2 + 4.5},${BOX_Y + BOX_H + 10}`}
        fill="var(--teal-dark)"
      />
      <text
        x={(368 + BOX_W / 2 + 720 + BOX_W / 2) / 2}
        y="210"
        textAnchor="middle"
        fill="var(--ink-soft)"
        fontSize="12"
        fontFamily="var(--font-sans), sans-serif"
      >
        Advance channel index and repeat polling loop
      </text>

      {/* 5 State Boxes */}
      {FSM_STATES.map((state) => {
        const cx = state.x + BOX_W / 2;
        const fill =
          state.tone === "seafoam"
            ? "var(--seafoam)"
            : state.tone === "lilac"
              ? "var(--lilac-soft)"
              : "var(--surface)";
        const fillOpacity =
          state.tone === "seafoam"
            ? 0.8
            : state.tone === "lilac"
              ? 0.85
              : 1;
        const stroke =
          state.tone === "seafoam" ? "var(--teal-dark)" : "var(--line)";
        const subtitleColor =
          state.tone === "surface" ? "var(--ink-muted)" : "var(--ink-soft)";

        return (
          <g key={state.id}>
            <rect
              x={state.x}
              y={BOX_Y}
              width={BOX_W}
              height={BOX_H}
              rx="12"
              fill={fill}
              fillOpacity={fillOpacity}
              stroke={stroke}
              strokeWidth="1.5"
            />
            <text
              x={cx}
              y={BOX_Y + 23}
              textAnchor="middle"
              fill="var(--teal-dark)"
              fontSize="10.5"
              fontFamily="var(--font-mono), monospace"
              fontWeight="500"
            >
              {state.id}
            </text>

            {state.titleLines.length === 1 ? (
              <text
                x={cx}
                y={BOX_Y + 61}
                textAnchor="middle"
                fill="var(--ink)"
                fontSize="13.5"
                fontFamily="var(--font-editorial), Georgia, serif"
                fontWeight="500"
                letterSpacing="0.01em"
              >
                {state.titleLines[0]}
              </text>
            ) : (
              <>
                <text
                  x={cx}
                  y={BOX_Y + 53}
                  textAnchor="middle"
                  fill="var(--ink)"
                  fontSize="13.5"
                  fontFamily="var(--font-editorial), Georgia, serif"
                  fontWeight="500"
                  letterSpacing="0.01em"
                >
                  {state.titleLines[0]}
                </text>
                <text
                  x={cx}
                  y={BOX_Y + 70}
                  textAnchor="middle"
                  fill="var(--ink)"
                  fontSize="13.5"
                  fontFamily="var(--font-editorial), Georgia, serif"
                  fontWeight="500"
                  letterSpacing="0.01em"
                >
                  {state.titleLines[1]}
                </text>
              </>
            )}

            <text
              x={cx}
              y={BOX_Y + 96}
              textAnchor="middle"
              fill={subtitleColor}
              fontSize={state.monoSubtitle ? "10.5" : "11.5"}
              fontFamily={
                state.monoSubtitle
                  ? "var(--font-mono), monospace"
                  : "var(--font-sans), sans-serif"
              }
            >
              {state.subtitle}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
