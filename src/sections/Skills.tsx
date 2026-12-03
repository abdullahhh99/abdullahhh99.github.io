import { Fragment } from 'react';
import { skills } from '../data';
import Section from '../components/Section';

export default function Skills() {
  return (
    <Section id="skills" title="Skills" aside="What I reach for, and what I'm learning now.">
      <dl className="skills">
        {skills.map((s) => (
          <Fragment key={s.group}>
            <dt>{s.group}</dt>
            <dd>{s.items}</dd>
          </Fragment>
        ))}
      </dl>
    </Section>
  );
}
