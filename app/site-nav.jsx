import Link from "next/link";

export default function SiteNav({ courses = false }) {
  const home = courses ? "/" : "";
  return (
    <nav className="site-nav" aria-label="Main navigation">
      <Link className="wordmark" href="/" aria-label="Recompile home">
        <strong>
          <span aria-hidden="true">✳</span> Recompile
        </strong>
      </Link>
      <div className="site-links">
        <Link href="/courses" aria-current={courses ? "page" : undefined}>
          Courses
        </Link>
        <a href={home + "#labs"}>Playground</a>
        <a href={home + "#path"}>Roadmap</a>
        <a href={home + "#plans"}>Pricing</a>
      </div>
      <a className="btn" href={home + "#path"}>
        Find my path <span aria-hidden="true">↗</span>
      </a>
    </nav>
  );
}
