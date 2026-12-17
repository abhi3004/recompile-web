"use client";
import { useState, useRef } from "react";
import Hero from "./hero";

const paths = [
  [
    "Redis",
    "Semantic caching",
    "Compare the meaning of two requests before reusing an answer.",
  ],
  [
    "Event streams",
    "Streaming responses",
    "Render partial model output and handle cancellation.",
  ],
  [
    "REST APIs",
    "Tool calling",
    "Validate model-generated arguments before calling an API.",
  ],
  [
    "Load balancing",
    "Model routing",
    "Choose a model based on task difficulty, latency and cost.",
  ],
];
const labs = [
  [
    "Context window",
    "Conversation tokens",
    8000,
    1000,
    (x) =>
      Math.max(0, x - 6000) +
      " tokens overflow a 6,000-token input budget. Reserve another 2,000 for output in an 8k window.",
  ],
  [
    "Model routing",
    "Small model share (%)",
    100,
    50,
    (x) =>
      "$" +
      (600 - 4.8 * x).toFixed(2) +
      " per 100k calls at 0.6¢ and 0.12¢ per call. Check accuracy before switching.",
  ],
  [
    "Agent loops",
    "Maximum steps",
    30,
    5,
    (x) =>
      "$" +
      (x * 0.02).toFixed(2) +
      " maximum per run at 2¢ per step. A cap stops runaway loops but can interrupt useful work.",
  ],
  [
    "Retrieval",
    "Chunk overlap in tokens",
    450,
    100,
    (x) =>
      1 +
      Math.ceil(4500 / (500 - x)) +
      " chunks for 5,000 tokens split into 500-token windows. Overlap preserves context across boundaries but repeats work.",
  ],
  [
    "Evaluations",
    "Failed test cases",
    100,
    8,
    (x) =>
      100 -
      x +
      "% pass rate across 100 tests. " +
      (x <= 5 ? "Meets" : "Misses") +
      " the 95% release threshold.",
  ],
  [
    "Concurrency",
    "Parallel workers",
    50,
    10,
    (x) =>
      x * 5 +
      " requests per second at 200 ms per request per worker. " +
      (x < 20 ? "The queue grows" : "Capacity meets demand") +
      " at 100 requests per second.",
  ],
];
const questions = [
  [
    "Which input fits an 8k window with 2k reserved for output?",
    "6k tokens",
    "8k tokens",
    0,
  ],
  [
    "What should you check before routing to a cheaper model?",
    "Parameter count alone",
    "Accuracy on real tasks",
    1,
  ],
  [
    "How do you bound an agent loop?",
    "Set a step limit",
    "Increase context",
    0,
  ],
  [
    "What helps retain context across chunk boundaries?",
    "Random ordering",
    "Overlapping chunks",
    1,
  ],
  [
    "Which catches model regressions?",
    "Repeatable test cases",
    "More server memory",
    0,
  ],
];
export default function Home({ initialOrder }) {
  const dialog = useRef(null);
  const [cache, setCache] = useState(0),
    [share, setShare] = useState(0),
    [role, setRole] = useState(0);
  const bill = Math.round(18000 * (1 - cache / 100) * (1 - 0.008 * share));
  const [from, topic, description] = paths[role];
  const [lab, setLab] = useState(null),
    [value, setValue] = useState(0);
  const [step, setStep] = useState(0),
    [miss, setMiss] = useState([]),
    [selection, setSelection] = useState(null);
  function openLab(i) {
    setLab(i);
    setValue(labs[i][3]);
    if (!dialog.current.open) dialog.current.showModal();
  }
  function start() {
    setLab(null);
    setStep(0);
    setMiss([]);
    setSelection(null);
    dialog.current.showModal();
  }
  const [title, label, max, , result] = labs[lab] || [];
  const [question, a, b, key] = questions[step] || [];
  return (
    <>
      <Hero initialOrder={initialOrder} openLab={openLab} />

      <section id="cost">
        <div>
          <small>01　 /　 PLAYGROUND</small>
          <h2>Cut your AI bill by 70%.</h2>
          <p>
            Your support bot handles 100,000 requests a day. Reuse answers to
            repeated questions and send simpler requests to a smaller model. Can
            you get below $5,400 a month?
          </p>
          <details>
            <summary>How the estimate works</summary>
            <p>
              30 days at 0.6¢ per large model call or 0.12¢ per small call.
              Cache hits skip inference. This simulation excludes cache costs.
              In production, verify answer quality and isolate private data
              before reusing responses.
            </p>
          </details>
        </div>
        <article>
          Estimated monthly cost
          <output id="bill">${bill.toLocaleString("en-US")}</output>
          <label>
            Cache hit rate <b>{cache}%</b>
            <input
              type="range"
              id="cache"
              max="60"
              value={cache}
              onChange={(e) => setCache(+e.target.value)}
            />
          </label>
          <label>
            Small model share of remaining calls <b>{share}%</b>
            <input
              type="range"
              id="share"
              max="80"
              value={share}
              onChange={(e) => setShare(+e.target.value)}
            />
          </label>
          <p id="feedback" aria-live="polite">
            {(100 - bill / 180).toFixed(1)}% saved.{" "}
            {bill <= 5400
              ? "Goal reached! Now test the smaller model on difficult cases."
              : "Try changing the mix of model calls."}
          </p>
        </article>
      </section>
      <section id="path">
        <div>
          <small>02　 /　 ROADMAP</small>
          <h2>Start with what you know.</h2>
          <select
            onChange={(e) => setRole(e.target.selectedIndex)}
            id="role"
            aria-label="Your background"
          >
            <option>Backend engineer</option>
            <option>Frontend engineer</option>
            <option>Full-stack engineer</option>
            <option>DevOps engineer</option>
          </select>
          <br />
          <button onClick={start}>Take the skill check　↗</button>
        </div>
        <article id="map">
          <small>{from}　→</small>
          <h2>{topic}</h2>
          <p>{description}</p>
          <a href="#labs">Explore the labs ↓</a>
        </article>
      </section>
      <section id="labs">
        <small>03　 /　 MINI LABS</small>
        <h2>Learn by experimenting.</h2>
        <div className="grid" id="cards">
          {labs.map(([name], i) => (
            <button key={name} onClick={() => openLab(i)}>
              {name} ↗
            </button>
          ))}
        </div>
      </section>
      <section id="plans">
        <small>04　 /　 PRICING</small>
        <h2>Explore at your own pace.</h2>
        <div className="row">
          <article>
            <h3>Free</h3>
            <p>
              Try all six simulations and get a personal roadmap without an
              account.
            </p>
            <a className="btn" href="#labs">
              Explore labs ↑
            </a>
          </article>
          <article>
            <h3>Pro · ₹799/month</h3>
            <p>
              Planned membership with illustrated video lessons, production
              guides and live model credits.
            </p>
            <small>COMING SOON</small>
          </article>
        </div>
      </section>
      <footer>
        <strong>✳ Recompile</strong>
        <a href="#top">Back to top ↑</a>
      </footer>

      <dialog ref={dialog} id="modal">
        <button
          id="close"
          aria-label="Close"
          onClick={() => dialog.current.close()}
        >
          ×
        </button>
        <div id="quiz" aria-live="polite">
          {lab !== null ? (
            <>
              <h3>{title}</h3>
              <p>Simulation</p>
              <label>
                {label} <b>{value}</b>
                <input
                  type="range"
                  id="slider"
                  min={[2, 5].includes(lab) ? 1 : 0}
                  max={max}
                  value={value}
                  onChange={(e) => setValue(+e.target.value)}
                />
              </label>
              <p>{result(value)}</p>
            </>
          ) : !question ? (
            <>
              <h3>{5 - miss.length}/5 correct</h3>
              <p>
                {miss.length
                  ? "Your suggested practice order"
                  : "Try a scaling challenge next"}
              </p>
              {(miss.length ? miss : [5]).map((i) => (
                <button key={i} onClick={() => openLab(i)}>
                  {labs[i][0]} ↗
                </button>
              ))}
            </>
          ) : selection === null ? (
            <>
              <small>SKILL CHECK　{step + 1}/5</small>
              <p>{question}</p>
              {[a, b].map((option, i) => (
                <button
                  key={option}
                  onClick={() => {
                    setSelection(i);
                    if (i !== key) setMiss([...miss, step]);
                  }}
                >
                  {option}
                </button>
              ))}
            </>
          ) : (
            <>
              <h3>{selection === key ? "Correct" : "Try this approach"}</h3>
              <p>{[a, b][key]}</p>
              <button
                onClick={() => {
                  setStep(step + 1);
                  setSelection(null);
                }}
              >
                Continue →
              </button>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
