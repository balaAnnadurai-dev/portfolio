import ContactForm from "./ContactForm";
import { profile } from "../app/data";

export default function Contact() {
  return (
    <footer id="contact">
      <h2>Let’s build something together</h2>
      <p>{profile.location}</p>
      <ContactForm />
      <div className="actions">
        <a className="button" href={`mailto:${profile.email}`}>Email me</a>
        <a className="button ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
    </footer>
  );
}
