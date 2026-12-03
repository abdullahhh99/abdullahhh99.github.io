import { featuredProject as fp, links, moreRepos, projects, type Project } from '../data';
import Section, { Ext } from '../components/Section';

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="stack">
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  );
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="proj">
      <p className="kind">{p.kind}</p>
      <h3>{p.title}</h3>
      <p>{p.text}</p>
      <Stack items={p.stack} />
      {p.repo && (
        <div className="links">
          <Ext href={p.repo}>View source</Ext>
        </div>
      )}
    </article>
  );
}

// The socket lifecycle the HTTP server implements, shown beside it.
const SocketSnippet = () => (
  <pre className="code-peek" aria-label="Socket lifecycle the server implements">
    <span className="c">// the lifecycle, by hand</span>{'\n'}
    <span className="k">socket</span>(AF_INET, SOCK_STREAM, 0);{'\n'}
    <span className="k">bind</span>(fd, addr, len);{'\n'}
    <span className="k">listen</span>(fd, backlog);{'\n'}
    <span className="k">for</span> (;;) {'{'}{'\n'}
    {'  '}client = <span className="k">accept</span>(fd, ...);{'\n'}
    {'  '}<span className="k">read</span>(client, buf, n);  <span className="c">// bytes in</span>{'\n'}
    {'  '}parse_request(buf);{'\n'}
    {'  '}<span className="k">write</span>(client, res, m); <span className="c">// HTTP out</span>{'\n'}
    {'  '}<span className="k">close</span>(client);{'\n'}
    {'}'}
  </pre>
);

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      aside={
        <>
          Things I've built, from mobile apps to network code. Source for most of them is on{' '}
          <Ext href={links.githubRepos}>GitHub</Ext>.
        </>
      }
    >
      <div className="featured">
        <article className="proj wide">
          <div>
            <p className="kind">{fp.kind}</p>
            <h3>{fp.title}</h3>
            <p>{fp.text}</p>
            <Stack items={fp.stack} />
            {fp.dates && <p className="muted dates">{fp.dates}</p>}
          </div>
          <SocketSnippet />
        </article>
        {projects.map((p) => (
          <ProjectCard key={p.title} p={p} />
        ))}
      </div>

      <div className="more">
        <h3>Also on GitHub</h3>
        <ul className="rows">
          {moreRepos.map((r) => (
            <li key={r.name}>
              <span className="nm">{r.name}</span>
              <span className="ds">{r.text}</span>
              <Ext href={r.repo}>Source</Ext>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
