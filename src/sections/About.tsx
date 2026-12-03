import { about } from '../data';
import Section from '../components/Section';

export default function About() {
  return (
    <Section
      id="about"
      title="About"
      aside={about.aside.map((line, i) => (
        <span key={i}>
          {line}
          {i < about.aside.length - 1 && <br />}
        </span>
      ))}
    >
      <p className="lead">{about.lead}</p>
      {about.paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      <div className="about-cols">
        {about.notes.map((n) => (
          <div className="note" key={n.title}>
            <h3>{n.title}</h3>
            <p>{n.text}</p>
          </div>
        ))}
      </div>
      <ul className="tags" aria-label="Research interests">
        {about.interests.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </Section>
  );
}
