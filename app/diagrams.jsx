const colors = {
  white: ["#fff", "#94abcb"],
  blue: ["#c1d6ff", "#4976db"],
  yellow: ["#ffe9a2", "#d7aa38"],
  purple: ["#e3d6ff", "#a18bd4"],
  green: ["#b9eccf", "#56ac81"],
};

function Node({ x, y, width, height = 56, tone = "white", round, children }) {
  const [fill, stroke] = colors[tone];
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={round ? height / 2 : 16}
        fill={fill}
        stroke={stroke}
        strokeWidth="2"
      />
      <text y="6">{children}</text>
    </g>
  );
}

function Robot({ x = 0, y = 0, path, size = 3 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g
        className={path ? "walker" : "bot"}
        style={path ? { offsetPath: `path("${path}")` } : undefined}
      >
        <g transform={`scale(${size}) translate(-8 -8)`} shapeRendering="crispEdges">
          <path fill="#12388c" d="M7 0h2v4h5v2h2v8h-2v2H2v-2H0V6h2V4h5Z" />
          <path fill="#3869ff" d="M2 5h12v9H2Z" />
          <path fill="#fff" d="M4 7h2v4H4Zm6 0h2v4h-2Z" />
          <path fill="#ffc445" d="M6 -1h4v3H6Z" />
        </g>
      </g>
    </g>
  );
}

function Wire({ path, active, dashed, packet, delay = 0 }) {
  return (
    <g fill="none">
      <path
        d={path}
        stroke={active ? "#4976e5" : "#9cb4d4"}
        strokeWidth="3"
        strokeDasharray={dashed ? "7 7" : undefined}
      />
      {packet && (
        <path
          d={path}
          className="packet"
          pathLength="100"
          stroke="#2855db"
          strokeLinecap="round"
          strokeWidth="11"
          strokeDasharray="0.01 100"
          style={{ "--lag": delay + "s" }}
        />
      )}
    </g>
  );
}

// A failed check loops back to the agent until the stop condition takes over.
function Loops({ compact, solved }) {
  const [agent, search, check, stop] = compact ? [87, 210, 333, 475] : [280, 490, 700, 910];
  const width = compact ? 98 : 138;
  const bend = (check - agent) / 2;
  const branch = (y) =>
    `M${agent} 136 c${bend * 0.55} 0 ${bend * 0.45} ${y - 136} ${bend} ${y - 136} s${bend * 0.45} ${136 - y} ${bend} ${136 - y}`;
  const retry = `M${check} 136 Q${check} 226 ${check - 72} 226 H${agent + 72} Q${agent} 226 ${agent} 136`;
  // Follow the search branch above the labels, then turn in the gaps between nodes.
  const rise = bend * 0.32;
  const route = `M${agent} 78 c${rise} 0 ${rise} -48 ${rise * 2} -48 H${check - rise * 2} c${rise} 0 ${rise} 48 ${rise * 2} 48`;
  const east = (check + stop) / 2;
  const west = compact ? 19 : 175;
  const loop = ` Q${east} 78 ${east} 108 V165 Q${east} 230 ${check} 230 H${agent} Q${west} 230 ${west} 165 V108 Q${west} 78 ${agent} 78`;
  return (
    <>
      {!compact && (
        <>
          <Wire path="M70 136H280" />
          <path fill="#7896be" d="M169 127l16 9-16 9Z" />
          <Node x={70} y={136} width={128} round>
            Prompt
          </Node>
        </>
      )}
      <Wire path={branch(86)} />
      <Wire path={branch(170)} dashed />
      <Wire path={retry} active={!solved} dashed={solved} />
      <Wire path={`M${check} 136H${stop}`} active={solved} />
      <g fill={solved ? "#2855db" : "#7896be"}>
        <path transform={`translate(${(check + stop) / 2} 136)`} d="M-7 -8L7 0L-7 8Z" />
      </g>
      <path
        fill={solved ? "#7896be" : "#2855db"}
        transform={`translate(${search - 55} 226)`}
        d="M7 -8L-7 0L7 8Z"
      />
      <Node x={agent} y={136} width={width} tone="blue">
        Agent
      </Node>
      <Node x={search} y={86} width={width} tone="yellow">
        Search
      </Node>
      <Node x={search} y={170} width={width}>
        Code
      </Node>
      <Node x={check} y={136} width={width} tone="purple">
        Check
      </Node>
      <Node x={stop} y={136} width={compact ? 84 : 128} tone="green" round>
        {solved ? "Stop" : "Done"}
      </Node>
      <text x={search} y="265" fill="#2855db">
        {solved ? "5 attempts · 10¢" : "retry"}
      </text>
      <Robot size={compact ? 2 : 3} path={route + (solved ? ` H${stop}` : loop)} />
    </>
  );
}

// Both the cache and the router make one decision for each incoming request.
function Requests({ compact, solved, cache }) {
  const [left, center, right] = compact ? [90, 266, 451] : [140, 460, 753];
  const inputs = cache
    ? compact
      ? ["Where is it?", "Track order", "Order status?"]
      : ["Where’s my order?", "Track my order", "Order status?"]
    : ["Say hello", "Tag a ticket", "Review code"];
  const upper = cache ? "Model" : "Small";
  const lower = cache ? "Cache" : "Large";
  const takesUpperBranch = (i) => (cache ? !solved || i === 0 : solved && i !== 2);
  const branch = (y) => `C${center + 110} 138 ${right - 110} ${y} ${right} ${y}`;
  const upperCount = cache ? (solved ? "1 call" : "3 calls") : solved ? "2¢" : "0¢";
  const lowerCount = cache ? (solved ? "2 hits" : "0 hits") : solved ? "10¢" : "30¢";
  return (
    <>
      {!solved && <Wire path={`M${center} 138 ${branch(cache ? 192 : 73)}`} dashed />}
      {inputs.map((label, i) => {
        const y = 55 + i * 83;
        const dest = takesUpperBranch(i) ? 73 : 192;
        const path = `M${left} ${y} C${center - 80} ${y} ${left + 94} 138 ${center} 138 ${branch(dest)}`;
        return (
          <g key={label}>
            <Wire path={path} packet active={solved} delay={i * (solved ? 0.4 : 1.15)} />
            <Node
              x={left}
              y={y}
              width={compact ? 176 : 246}
              height={54}
              tone={solved ? (takesUpperBranch(i) ? "yellow" : "purple") : "white"}
              round
            >
              {label}
            </Node>
          </g>
        );
      })}
      <Robot x={center} y={81} size={compact ? 2.5 : 3} />
      <Node x={center} y={138} width={compact ? 116 : 165} tone="blue">
        {cache ? "Agent" : "Router"}
      </Node>
      <Node
        x={right}
        y={73}
        width={compact ? 128 : 174}
        tone={!cache && !solved ? "white" : "yellow"}
      >
        {upper}
      </Node>
      <Node
        x={right}
        y={192}
        width={compact ? 128 : 174}
        tone={cache && !solved ? "white" : "purple"}
      >
        {lower}
      </Node>
      {solved && (
        <text className="counter" x={center} y="227">
          {cache ? "3 → 1 call" : "30¢ → 12¢"}
        </text>
      )}
      {[upperCount, lowerCount].map((count, i) => (
        <text
          key={i}
          x={compact ? right : 908}
          y={(compact ? 125 : 79) + i * 119}
          className="counter"
        >
          {count}
        </text>
      ))}
    </>
  );
}

function Memory({ compact, solved }) {
  const x = compact ? 10 : 40;
  const unit = compact ? 62.5 : 112.5;
  const limit = x + unit * 8;
  return (
    <>
      <text x={x} y="35" textAnchor="start">
        Context window
      </text>
      <text x={limit} y="35" textAnchor="end" className="counter">
        {solved ? "3,000" : "8,000"} / 8,000
      </text>
      <rect
        x={x}
        y="107"
        width={unit * 8}
        height="86"
        fill={solved ? "#dcf7e8" : "#fff"}
        stroke={solved ? "#56ac81" : "#94abcb"}
        strokeWidth="2"
        rx="18"
      />
      {solved && (
        <text x={x + unit * 5.5} y="157" className="counter">
          5k free
        </text>
      )}
      <g transform={`translate(${x + 6} 113)`}>
        <g className="history">
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${i * unit * 2} 0)`}>
              <rect
                width={unit * 2 - 9}
                className="message-block"
                style={{ "--lag": i * 1.2 + "s" }}
                height="74"
                rx="13"
                fill={colors.blue[0]}
              />
              <path
                d={`M18 29h${unit * 2 - 45}M18 45h${unit * 1.15}`}
                stroke="#6289eb"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>
        {solved && (
          <g className="summary-tile">
            <rect width={unit - 9} height="74" rx="12" fill={colors.yellow[0]} />
            <text x={(unit - 9) / 2} y="44">
              1k
            </text>
          </g>
        )}
        <g
          className="recent"
          style={{ "--movement": unit * 5 + "px" }}
          transform={`translate(${(solved ? 1 : 6) * unit} 0)`}
        >
          <rect width={unit * 2 - 12} height="74" rx="13" fill={colors.purple[0]} />
          <text x={unit - 6} y="44">
            2k
          </text>
        </g>
      </g>
      <text x={x + unit * (solved ? 0.5 : 3)} y="230">
        {solved ? "Summary" : "Older messages · 6k"}
      </text>
      <text x={x + unit * (solved ? 2 : 7)} y="230">
        {compact ? "Recent" : "Latest messages"}
      </text>
      <Robot
        size={compact ? 2.5 : 3}
        path={solved ? `M${limit - 24} 81 H${x + unit * 3}` : `M${x + 24} 81 H${limit - 24}`}
      />
    </>
  );
}

function Paper({ color = "white" }) {
  const [fill, stroke] = colors[color];
  return (
    <g stroke={stroke} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      <path d="M-16-21H5L16-10V21H-16Z" fill={fill} />
      <path d="M5-21V-10H16M-8-2H8M-8 5H8M-8 12H1" fill="none" />
    </g>
  );
}

function Retrieval({ compact, solved }) {
  const cols = compact ? 4 : 8;
  const [index, model] = compact ? [264, 447] : [517, 817];
  const results = [1, 2 * cols - 1, 2 * cols];
  const tones = ["blue", "purple", "yellow"];
  return (
    <>
      <Wire path={`M${compact ? 120 : 320} 135 H${model}`} dashed={!solved} active={solved} />
      {Array.from({ length: cols * 3 }, (_, i) => {
        const x = (compact ? 20 : 26) + (i % cols) * (compact ? 39 : 45);
        const y = 81 + Math.floor(i / cols) * 54;
        const match = results.indexOf(i);
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <g className="paper" style={{ "--lag": (i % cols) * 0.15 + "s" }}>
              <Paper color={solved && match >= 0 ? tones[match] : "white"} />
            </g>
          </g>
        );
      })}
      <text x={compact ? 77 : 183} y="252">
        10,000 docs
      </text>
      <rect
        x={model - (compact ? 71 : 124)}
        y="68"
        width={compact ? 142 : 248}
        height="134"
        rx="20"
        fill={solved ? "#ddf7ec" : "#f7faff"}
        stroke={solved ? "#56ac81" : "#94abcb"}
        strokeWidth="2"
      />
      <text x={model} y="107">
        Model
      </text>
      {tones.map((tone, i) => {
        const dest = model + (i - 1) * (compact ? 42 : 55);
        return (
          <g key={tone}>
            {!solved && (
              <rect
                x={dest - 17}
                y="132"
                width="34"
                height="45"
                fill="none"
                stroke="#94abcb"
                strokeDasharray="4 4"
                rx="4"
              />
            )}
            {solved && (
              <g
                className="passage"
                style={{
                  "--lag": i * 0.28 + "s",
                  offsetPath: `path("M${index} 135 Q${index + 80} 154 ${dest} 154")`,
                }}
              >
                <Paper color={tone} />
              </g>
            )}
          </g>
        );
      })}
      <Robot x={index} y={78} size={compact ? 2.5 : 3} />
      <Node x={index} y={135} width={compact ? 104 : 164} tone="blue">
        Index
      </Node>
      <text x={model} y="252" className="counter">
        {solved ? "3 passages" : "3 slots"}
      </text>
    </>
  );
}

export default function Diagram({ id, solved, compact }) {
  const props = { solved, compact };
  return (
    <svg
      viewBox={`0 0 ${compact ? 520 : 980} 276`}
      textAnchor="middle"
      fontFamily="monospace"
      fontSize={compact ? 19 : 18}
      fill="#183354"
    >
      {id === "loops" && <Loops {...props} />}
      {(id === "cache" || id === "routing") && <Requests {...props} cache={id === "cache"} />}
      {id === "memory" && <Memory {...props} />}
      {id === "retrieval" && <Retrieval {...props} />}
    </svg>
  );
}
