import { cv } from "@/data/cv";

// Composant serveur uniquement, rendu en HTML au build.
// Structure volontairement plate : un titre + un paragraphe par entrée,
// les puces sont du texte (white-space: pre-line) plutôt que des <li>.
// Résultat : ≈ 40 éléments DOM au lieu de 95.

type Entry = { role: string; org: string; period: string; points: readonly string[] };
type Project = { name: string; description: string; href?: string };

const bullets = (points: readonly string[]) => points.map((p) => `– ${p}`).join("\n");

function Entries({ entries }: { entries: readonly Entry[] }) {
  return entries.map((e) => [
    <h3 key={e.role}>
      {`${e.role} · ${e.org} · ${e.period}`}
    </h3>,
    e.points.length > 0 && <p key={e.role + "-p"}>{bullets(e.points)}</p>,
  ]);
}

export default function Home() {
  const { contact } = cv;
  const projects = cv.projects as readonly Project[];
  return (
    <main>
      <h1>{cv.name}</h1>
      <p className="t">{cv.title}</p>
      <address>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        {` · ${contact.location} · ${contact.extra} · `}
        {contact.links.map((l, i) => [
          i > 0 && " · ",
          <a key={l.href} href={l.href} rel="me">
            {l.label}
          </a>,
        ])}
      </address>

      <h2>Profil</h2>
      <p>{cv.summary}</p>

      <h2>Expérience</h2>
      <Entries entries={cv.experience} />

      <h2>Formation</h2>
      <Entries entries={cv.education} />

      <h2>Projets</h2>
      {projects.map((p) => [
        <h3 key={p.name}>{p.href ? <a href={p.href}>{p.name}</a> : p.name}</h3>,
        <p key={p.name + "-p"}>{p.description}</p>,
      ])}

      <h2>Compétences</h2>
      <p>{cv.skills.map((s) => `${s.group} : ${s.items.join(" · ")}`).join("\n")}</p>

      <p className="f">Site éco-conçu : une seule requête, HTML statique, polices système, zéro JS, zéro image, zéro traceur.</p>
    </main>
  );
}
