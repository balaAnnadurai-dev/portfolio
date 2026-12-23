// import Link from "next/link";

const sections = [
  ["The starting point", "A legacy Classic application on the USAA insurance platform needed to move to a modern React architecture."],
  ["My work", "Migrated it to React.js and Redux Toolkit, integrated REST APIs for policy and account data, and built reusable Formik forms."],
  ["Performance", "Optimised rendering with memoization and conditional rendering."],
  ["Quality", "Wrote unit and integration tests with Jest and React Testing Library, in an Agile/Scrum team with regular code reviews."],
];

export default function CaseStudy() {
  return (
    <main className="case">
     <a href="/#work">Back to portfolio</a>
      <h1>Moving an insurance app to React</h1>
      {sections.map(([title, text]) => (
        <section key={title}><h2>{title}</h2><p>{text}</p></section>
      ))}
    </main>
  );
}
