import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories } from "../catalog";
import { guides } from "../guides";
import Lesson from "../lesson";
import styles from "../courses.module.css";
import guideStyles from "./guide.module.css";

const lessons = new Map(
  categories.flatMap((group) => group.courses.map((course) => [course.id, course])),
);

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

function getGuide(slug) {
  const guide = guides.find((item) => item.slug === slug);
  if (!guide) notFound();
  return guide;
}

export async function generateMetadata({ params }) {
  const guide = getGuide((await params).slug);
  return { title: `${guide.title} — Recompile`, description: guide.overview };
}

export default async function GuidePage({ params }) {
  const guide = getGuide((await params).slug);
  return (
    <main className={guideStyles.guide}>
      <Link className={guideStyles.back} href="/courses">
        ← All courses
      </Link>
      <div className={guideStyles.overview}>
        <div>
          <div className={styles.meta}>
            {guide.modules.length} modules · {guide.related.length} exercises · 1 project
          </div>
          <h1>{guide.title}</h1>
          <p>{guide.overview}</p>
          <div className={guideStyles.links}>
            <a className="btn" href="#curriculum">
              Start course ↓
            </a>
            <a href="#project">View project ↓</a>
          </div>
        </div>
        <Image src={`/courses/${guide.slug}.svg`} width={480} height={360} alt="" unoptimized />
      </div>
      <section id="curriculum" className={guideStyles.block}>
        <h2>Curriculum</h2>
        <ol className={guideStyles.modules}>
          {guide.modules.map((unit, index) => (
            <li key={unit.title}>
              <div className={styles.meta}>Module {String(index + 1).padStart(2, "0")}</div>
              <h3>{unit.title}</h3>
              <p>{unit.text}</p>
              <p className={guideStyles.task}>
                <b>Try it.</b> {unit.task}
              </p>
            </li>
          ))}
        </ol>
      </section>
      <section id="project" className={guideStyles.block}>
        <h2>Project</h2>
        <div className={guideStyles.brief}>
          <h3>{guide.project.title}</h3>
          <p>{guide.project.brief}</p>
        </div>
      </section>
      <section className={guideStyles.block} aria-labelledby="related">
        <h2 id="related">Related lessons</h2>
        <div>
          {guide.related.map((id) => (
            <Lesson key={id} course={lessons.get(id)} />
          ))}
        </div>
      </section>
    </main>
  );
}
