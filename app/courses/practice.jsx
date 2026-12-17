"use client";

import { useState } from "react";
import styles from "./courses.module.css";

export default function Practice({ question, options, correct, answer, hint }) {
  const [choice, setChoice] = useState(null);
  const solved = choice === correct;
  return (
    <fieldset className={styles.practice}>
      <legend>
        <span className={styles.meta}>Quick check</span>
        {question}
      </legend>
      <div className={styles.options}>
        {options.map((option, index) => (
          <button
            type="button"
            key={option}
            aria-pressed={choice === index}
            className={solved ? styles.correct : styles.retry}
            onClick={() => setChoice(index)}
          >
            {option}
          </button>
        ))}
      </div>
      <p role="status" className={solved ? styles.correct : styles.retry}>
        {choice !== null && (solved ? "Correct. " + answer : "Try again. " + hint)}
      </p>
    </fieldset>
  );
}
