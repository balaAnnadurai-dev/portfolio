import { profile } from "../app/data";

const stats = [["5+", "years in frontend"], ["4", "companies"], ["4", "business domains"]];

export default function Hero() {
  return (
    <header className="hero">
      <img className="avatar" src="/profile.jpg" alt={`Photo of ${profile.name}`} width={320} height={320} />
      <h1>{profile.name}</h1>
      <p className="role">{profile.role}</p>
      <p className="lead">{profile.summary}</p>
      <div className="actions">
        <a className="button" href="/resume.pdf" download="Balasubramaniyan_Resume.pdf">Download resume</a>
        {/* <a className="button ghost" href="/case-study">Read a case study</a> */}
        <a className="button ghost" href={`mailto:${profile.email}`}>Email me</a>
      </div>
      <dl className="stats">
        {stats.map(([n, label]) => (
          <div key={label}><dt>{n}</dt><dd>{label}</dd></div>
        ))}
      </dl>
    </header>
  );
}
