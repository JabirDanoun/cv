import { cv } from "@/data/cv";

// Composant serveur uniquement : rendu en HTML au build, aucun état côté client.

type Entry = { role: string; org: string; period: string; points: readonly string[] };

function Timeline({ entries }: { entries: readonly Entry[] }) {
  return (
    <ol className="timeline">
      {entries.map((e) => (
        <li key={e.role + e.org}>
          <div className="entry-head">
            <h3>
              {e.role} <span className="org">· {e.org}</span>
            </h3>
            <span className="period">{e.period}</span>
          </div>
          {e.points.length > 0 && (
            <ul>
              {e.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

export default function Home() {
  const { contact } = cv;
  return (
    <main>
      <header className="hero">
        <h1>{cv.name}</h1>
        <p className="title">{cv.title}</p>
        <address>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <span>{contact.location}</span>
          <span>{contact.extra}</span>
          {contact.links.map((l) => (
            <a key={l.href} href={l.href} rel="me noopener">
              {l.label}
            </a>
          ))}
        </address>
      </header>

      <section aria-labelledby="profil">
        <h2 id="profil">Profil</h2>
        <p>{cv.summary}</p>
      </section>

      <section aria-labelledby="experience">
        <h2 id="experience">Expérience</h2>
        <Timeline entries={cv.experience} />
      </section>

      <section aria-labelledby="formation">
        <h2 id="formation">Formation</h2>
        <Timeline entries={cv.education} />
      </section>

      <section aria-labelledby="projets">
        <h2 id="projets">Projets</h2>
        <ul className="projects">
          {(cv.projects as readonly { name: string; description: string; href?: string }[]).map((p) => (
            <li key={p.name}>
              <h3>{p.href ? <a href={p.href}>{p.name}</a> : p.name}</h3>
              <p>{p.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="competences">
        <h2 id="competences">Compétences</h2>
        <dl className="skills">
          {cv.skills.map((s) => (
            <div key={s.group}>
              <dt>{s.group}</dt>
              <dd>{s.items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <footer>
        <p>
          Site éco-conçu : HTML statique, polices système, zéro image, zéro traceur.
        </p>
      </footer>
    </main>
  );
}
