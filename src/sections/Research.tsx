import { Fragment } from 'react';
import { links, myName, papers, type Paper } from '../data';
import Section, { Ext } from '../components/Section';

function Authors({ names }: { names: string[] }) {
  return (
    <p className="authors">
      {names.map((n, i) => (
        <Fragment key={n}>
          {n === myName ? <b>{n}</b> : n}
          {i < names.length - 1 && ', '}
        </Fragment>
      ))}
    </p>
  );
}

function PaperItem({ paper }: { paper: Paper }) {
  return (
    <article className={paper.firstAuthor ? 'paper first' : 'paper'}>
      <div className="yr">{paper.year}</div>
      <div>
        {paper.firstAuthor && <span className="badge">First author</span>}
        <h3>{paper.title}</h3>
        <Authors names={paper.authors} />
        <p className="venue">{paper.venue}</p>
        <p className="sum">{paper.summary}</p>
        {paper.metrics && (
          <div className="metrics" aria-label="Results on a 3,000-message benchmark">
            {paper.metrics.map((m) => (
              <div key={m.label}>
                <b>{m.value}</b>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        )}
        <Ext className="doi" href={`https://doi.org/${paper.doi}`}>doi:{paper.doi}</Ext>
      </div>
    </article>
  );
}

export default function Research() {
  const firstAuthored = papers.filter((p) => p.firstAuthor).length;
  return (
    <Section
      id="research"
      title="Research"
      aside={
        <>
          {papers.length} peer-reviewed journal articles, {firstAuthored} as first author. Full records on{' '}
          <Ext href={links.scholar}>Google Scholar</Ext> and <Ext href={links.orcid}>ORCID</Ext>.
        </>
      }
    >
      {papers.map((p) => (
        <PaperItem key={p.doi} paper={p} />
      ))}
    </Section>
  );
}
