import Image from "next/image";
import Practice from "./practice";
import styles from "./courses.module.css";

export default function Lesson({ course }) {
  return (
    <details className={styles.course}>
      <summary>
        <Image
          className={styles.cover}
          src={`/courses/${course.id}.svg`}
          width={128}
          height={128}
          alt=""
          unoptimized
        />
        <span className={styles.info}>
          <span className={styles.meta}>
            {course.level} <span>·</span> {course.minutes} min <span>·</span> 1 exercise
          </span>
          <span className={styles.title}>{course.title}</span>
          <span className={styles.summary}>{course.summary}</span>
        </span>
        <span className={styles.toggle} aria-hidden="true" />
      </summary>
      <div className={styles.content}>
        <ol>
          {course.lessons.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <Practice
          question={course.question}
          options={course.options}
          correct={course.correct}
          answer={course.answer}
          hint={course.hint}
        />
      </div>
    </details>
  );
}
