import type { Job } from "../app/data";

export default function ProjectCard({ job, color }: { job: Job; color: string }) {
  return (
    <article className="project" style={{ background: color }}>
      <img src={job.image} alt={`Illustration for ${job.client}`} width={400} height={300} />
      <div>
        <h3>{job.client}</h3>
        <p>{job.company}<br />{job.when}</p>
        <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
    </article>
  );
}
