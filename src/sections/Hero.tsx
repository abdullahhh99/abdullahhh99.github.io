import { links, profile } from '../data';
import { Ext } from '../components/Section';
import SignalChart from '../components/SignalChart';
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, OrcidIcon, ScholarIcon } from '../components/Icons';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <img className="portrait" src={profile.photo} alt={`Portrait of ${profile.firstNames} ${profile.lastName}`} width={104} height={104} />
          <h1>
            <span>{profile.firstNames}</span>
            <span className="last">{profile.lastName}</span>
          </h1>
          <p className="role">{profile.role}</p>
          <p className="intro">
            I studied Software Engineering at <strong>UET Taxila</strong> and I like building things down to the wire,
            from Android and Flutter apps to an HTTP server written on raw POSIX sockets. My research looks at how AI
            systems can make calmer, more trustworthy decisions: I'm first author of <strong>MS-DED</strong>, published
            in 2026, and co-author of three journal articles on adversarial robustness, digital twins and vehicle
            aerodynamics.
          </p>
          <div className="cta">
            <a className="btn primary" href={profile.cv} download>
              <DownloadIcon />
              Download CV
            </a>
            <a className="btn" href={`mailto:${profile.email}`}>
              <MailIcon />
              Email me
            </a>
          </div>
          <ul className="profiles" aria-label="Profiles">
            <li><Ext href={links.scholar}><ScholarIcon />Google Scholar</Ext></li>
            <li><Ext href={links.orcid}><OrcidIcon />ORCID</Ext></li>
            <li><Ext href={links.githubRepos}><GitHubIcon />GitHub</Ext></li>
            <li><Ext href={links.linkedin}><LinkedInIcon />LinkedIn</Ext></li>
          </ul>
        </div>
        <SignalChart />
      </div>
    </section>
  );
}
