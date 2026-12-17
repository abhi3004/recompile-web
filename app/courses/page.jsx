import Image from "next/image";
import Link from "next/link";
import { categories } from "./catalog";
import { guides } from "./guides";
import Lesson from "./lesson";
import styles from "./courses.module.css";

export const metadata = {
  title: "Courses — Recompile",
  description:
    "Explore the FDE and GTM engineer guides, system design, development with AI and AI evals. Practice with short, interactive lessons.",
};

function FeaturedCourses() {
  return (
    <>
      <div className={styles.intro}>
        <h1>Courses</h1>
        <a href="#lessons">Short lessons ↓</a>
      </div>
      <ul className={styles.featured} aria-label="Featured courses">
        {guides.map((guide) => (
          <li key={guide.slug}>
            <Link href={`/courses/${guide.slug}`}>
              <Image
                src={`/courses/${guide.slug}.svg`}
                width={240}
                height={180}
                alt=""
                unoptimized
              />
              <div>
                <h2>
                  {guide.title}
                  <svg className={styles.chevron} viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m10 7 5 5-5 5" />
                  </svg>
                </h2>
                <p>{guide.summary}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export default async function CoursesPage({ searchParams }) {
  const { category } = await searchParams;
  const selected = categories.find((group) => group.id === category);
  const count = categories.reduce((sum, group) => sum + group.courses.length, 0);
  return (
    <main className={styles.catalog}>
      <FeaturedCourses />
      <div className={styles.heading} id="lessons">
        <h2>Short lessons</h2>
        <nav className={styles.filters} aria-label="Course categories">
          <Link
            href="/courses#lessons"
            scroll={false}
            aria-current={!selected ? "page" : undefined}
          >
            All lessons <sup>{count}</sup>
          </Link>
          {categories.map((group) => (
            <Link
              key={group.id}
              href={`/courses?category=${group.id}#lessons`}
              scroll={false}
              aria-current={selected === group ? "page" : undefined}
            >
              {group.name} <sup>{group.courses.length}</sup>
            </Link>
          ))}
        </nav>
      </div>
      {(selected ? [selected] : categories).map((group) => (
        <section className={styles.group} key={group.id} aria-labelledby={group.id}>
          <h3 id={group.id}>{group.name}</h3>
          {group.courses.map((course) => (
            <Lesson key={course.id} course={course} />
          ))}
        </section>
      ))}
    </main>
  );
}
