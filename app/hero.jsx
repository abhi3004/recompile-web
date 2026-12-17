import { useEffect, useRef, useState } from "react";
import { puzzles, shufflePuzzles } from "./puzzles";
import Diagram from "./diagrams";
import SiteNav from "./site-nav";

function useMedia(query) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);
  return matches;
}

function HeroTitle({ phrase }) {
  return (
    <h1
      className={phrase.length > 20 ? "long-title" : ""}
      aria-label={`You know how to ${phrase} So does AI.`}
      tabIndex={-1}
    >
      <span aria-hidden="true">
        <span className="typing-start">You know how to</span>{" "}
        {Array.from(phrase, (letter, index) => (
          <span key={index} className="typed-letter" style={{ "--index": index }}>
            {letter}
          </span>
        ))}
        <br />
        <i>So does AI.</i>
      </span>
    </h1>
  );
}

function Puzzle({ id, position, total, next, openLab, paused, togglePause, compact }) {
  const puzzle = puzzles[id];
  const [started, setStarted] = useState(false);
  const [answer, setAnswer] = useState(null);
  const solved = answer !== null && !answer.hint;
  const controls = useRef(null);
  const last = position === total - 1;

  useEffect(() => {
    if (!started) return;
    if (!answer || solved) {
      controls.current.querySelector("button").focus({ preventScroll: true });
    }
    controls.current.scrollIntoView({ block: "nearest" });
  }, [started, answer, solved]);

  return (
    <div
      className="round"
      style={{
        "--letters": puzzle.phrase.length,
        "--step": Math.min(90, 1530 / puzzle.phrase.length) + "ms",
      }}
    >
      <HeroTitle phrase={puzzle.phrase} />
      <div className="challenge">
        <p>{puzzle.intro}</p>
        <div className="action">
          {!started ? (
            <button id="lesson" onClick={() => setStarted(true)}>
              {puzzle.action} <span aria-hidden="true">→</span>
            </button>
          ) : (
            <div className="progress">
              {solved ? "Solved" : "Puzzle"} {position + 1} of {total}
              <span aria-hidden="true">
                {Array.from({ length: total }, (_, i) => (
                  <i
                    key={i}
                    className={
                      i < position || (i === position && solved)
                        ? "done"
                        : i === position
                          ? "current"
                          : ""
                    }
                  />
                ))}
              </span>
            </div>
          )}
        </div>
        <div
          id="scene"
          className={solved ? "solved" : started || paused ? "still" : ""}
          aria-hidden="true"
        >
          {/* Start the resolution from frame zero, independent of the paused loop. */}
          <Diagram key={String(solved)} id={id} solved={solved} compact={compact} />
        </div>
        {!started ? (
          <div className="caption">
            <span id="note">{puzzle.note}</span>
            <button id="play" onClick={togglePause}>
              {paused ? "▷ Play" : "Ⅱ Pause"}
            </button>
          </div>
        ) : (
          <div ref={controls} className="controls">
            {solved ? (
              <div id="solution">
                <div id="reason">
                  <b>✓ {puzzle.concept}</b>
                  <p>{puzzle.explanation}</p>
                </div>
                <div className="actions">
                  <button className="next" aria-describedby="reason" onClick={next}>
                    {last ? "Play again" : "Try another puzzle"} →
                  </button>
                  {puzzle.lab != null ? (
                    <button className="related" onClick={() => openLab(puzzle.lab)}>
                      Open the lab ↗
                    </button>
                  ) : (
                    <a className="related" href="#cost">
                      Try the cost calculator ↓
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <div role="group" aria-labelledby="question">
                <p id="question">{puzzle.question}</p>
                <div id="choices">
                  {puzzle.choices.map((choice) => (
                    <button
                      key={choice.label}
                      onClick={() => setAnswer(choice)}
                      className={choice === answer ? "retry" : ""}
                    >
                      {choice.label}
                    </button>
                  ))}
                </div>
                <div role="status" id="hint">
                  {answer?.hint}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Hero({ initialOrder, openLab }) {
  const [order, setOrder] = useState(initialOrder);
  const [position, setPosition] = useState(0);
  const reducedMotion = useMedia("(prefers-reduced-motion: reduce)");
  const compact = useMedia("(max-width: 680px)");
  const [pauseOverride, setPauseOverride] = useState(null);
  const paused = pauseOverride ?? reducedMotion;
  const top = useRef(null);
  const id = order[position];

  function next() {
    if (position === order.length - 1) {
      setOrder(shufflePuzzles(id));
      setPosition(0);
    } else {
      setPosition(position + 1);
    }
    top.current.scrollIntoView({ block: "start" });
    requestAnimationFrame(() => top.current.querySelector("h1").focus({ preventScroll: true }));
  }

  return (
    <header id="top" ref={top}>
      <SiteNav />
      <Puzzle
        key={id}
        id={id}
        position={position}
        total={order.length}
        next={next}
        openLab={openLab}
        paused={paused}
        togglePause={() => setPauseOverride(!paused)}
        compact={compact}
      />
    </header>
  );
}
