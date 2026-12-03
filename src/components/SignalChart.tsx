// Hero illustration of the idea behind MS-DED.
// Each dot is one message's frustration score; the line is an exponentially
// weighted moving average (EWMA) of those scores. A single sharp message does not
// cross the threshold on the trend line, but a sustained rise does.

const SCORES = [
  0.12, 0.18, 0.1, 0.22, 0.15, 0.3, 0.25, 0.62, 0.2, 0.33, 0.4,
  0.36, 0.5, 0.47, 0.58, 0.55, 0.7, 0.66, 0.78, 0.74, 0.86, 0.82,
];
const ALPHA = 0.3; // smoothing factor: how much each new message moves the trend
const THRESHOLD = 0.55;

const W = 600;
const H = 220;
const PAD = 20;

function ewma(values: number[], alpha: number): number[] {
  const out: number[] = [];
  let e = values[0];
  for (const v of values) {
    e = alpha * v + (1 - alpha) * e;
    out.push(e);
  }
  return out;
}

const x = (i: number) => PAD + (i * (W - 2 * PAD)) / (SCORES.length - 1);
const y = (v: number) => H - PAD - v * (H - 2 * PAD);
const f = (n: number) => n.toFixed(1);

const trend = ewma(SCORES, ALPHA);
const spikeIndex = SCORES.indexOf(Math.max(...SCORES.slice(0, 10)));
const hitIndex = trend.findIndex((v) => v >= THRESHOLD);
const path = trend.map((v, i) => `${i === 0 ? 'M' : 'L'}${f(x(i))} ${f(y(v))}`).join(' ');
const hx = x(hitIndex);
const hy = y(trend[hitIndex]);
const sx = x(spikeIndex);
const sy = y(SCORES[spikeIndex]);
const ty = y(THRESHOLD);

export default function SignalChart() {
  return (
    <figure className="signal" aria-labelledby="sigcap">
      <svg
        viewBox="0 30 600 200"
        role="img"
        aria-label="Illustration: individual message scores bounce around while a smoothed frustration trend rises steadily. A single sharp message crosses the threshold but is ignored; the trend crossing later triggers escalation."
      >
        <g className="grid">
          <line x1={PAD} y1={H - PAD} x2={W - PAD} y2={H - PAD} />
        </g>
        <line className="thr" x1={PAD} y1={ty} x2={W - PAD} y2={ty} />
        <text x={PAD} y={ty - 9}>threshold</text>
        <g className="raw">
          {SCORES.map((s, i) => (
            <circle key={i} cx={f(x(i))} cy={f(y(s))} r="3" />
          ))}
          <circle className="spike" cx={f(sx)} cy={f(sy)} r="8" />
        </g>
        <text x={f(sx)} y="52" textAnchor="middle">one angry message</text>
        <text x={f(sx)} y="70" textAnchor="middle">is not a trend</text>
        <path className="trend" d={path} />
        <circle className="hit-ring" cx={f(hx)} cy={f(hy)} r="7" style={{ transformOrigin: `${f(hx)}px ${f(hy)}px` }} />
        <circle className="hit" cx={f(hx)} cy={f(hy)} r="6" />
        <text className="strong hit-label" x={W - PAD} y="134" textAnchor="end">sustained rise:</text>
        <text className="strong hit-label" x={W - PAD} y="153" textAnchor="end">hand over to a human</text>
        <text x={PAD} y="222">first message</text>
        <text x={W - PAD} y="222" textAnchor="end">later in the conversation</text>
      </svg>
      <div className="legend" aria-hidden="true">
        <span><i className="l-dot" />score of each message</span>
        <span><i className="l-line" />smoothed frustration trend</span>
      </div>
      <figcaption id="sigcap">
        The idea behind my first-author paper, sketched. Support bots usually escalate on a single angry word.
        MS-DED follows how frustration <b>builds</b> across a conversation, so it hands people to a human when it
        matters and stays quiet when it doesn't: <b>0.30% false alarms</b> on a 3,000-message benchmark.
      </figcaption>
    </figure>
  );
}
