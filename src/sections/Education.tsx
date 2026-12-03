import { certifications, education } from '../data';
import Section from '../components/Section';

export default function Education() {
  return (
    <Section id="education" title="Education" aside="Degree, languages and certifications." bodyClass="edu">
      <div className="card">
        <p className="when">{education.when}</p>
        <h3>{education.degree}</h3>
        <p className="where">{education.school}</p>
        <p className="coursework">{education.coursework}</p>
      </div>
      <div className="card">
        <h3 className="card-title">Certifications</h3>
        <ul className="certs">
          {certifications.map((c) => (
            <li key={c.name}>
              <span>
                {c.name}
                {c.detail && <span className="bands">{c.detail}</span>}
              </span>
              <span className={c.done ? 'status done' : 'status'}>{c.status}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
