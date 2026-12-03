import { links, profile } from '../data';
import { Ext } from '../components/Section';
import { PhoneIcon, PinIcon } from '../components/Icons';

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <h2>Let's talk about research, roles or a project.</h2>
        <p className="lead">
          I'm happy to hear from supervisors, admissions teams, research groups and anyone building reliable AI. Email
          is the quickest way to reach me.
        </p>
        <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
        <div className="contact-meta">
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>
            <PhoneIcon />
            {profile.phone}
          </a>
          <span>
            <PinIcon />
            {profile.location}
          </span>
        </div>
        <ul className="profiles" aria-label="Profiles">
          <li><Ext href={links.scholar}>Google Scholar</Ext></li>
          <li><Ext href={links.orcid}>ORCID {links.orcidId}</Ext></li>
          <li><Ext href={links.github}>GitHub @abdullahhh99</Ext></li>
          <li><Ext href={links.linkedin}>LinkedIn</Ext></li>
          <li><a href={profile.cv} download>CV (PDF)</a></li>
        </ul>
      </div>
    </section>
  );
}
