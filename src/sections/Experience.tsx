import { experience } from '../data';
import Section from '../components/Section';

export default function Experience() {
  return (
    <Section id="experience" title="Experience" aside="Research, industry and a stint outside tech.">
      <ol className="timeline" reversed>
        {experience.map((job) => (
          <li key={job.title} className={job.current ? 'now' : undefined}>
            <p className="when">{job.when}</p>
            <h3>{job.title}</h3>
            <p className="where">{job.where}</p>
            <ul className="points">
              {job.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
