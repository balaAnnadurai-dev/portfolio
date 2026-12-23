import { education } from "../app/data";

export default function Education() {
  return (
    <section>
      <h2>Education</h2>
      <div className="grid">
        {education.map((e) => <div className="card" key={e}>{e}</div>)}
      </div>
    </section>
  );
}
