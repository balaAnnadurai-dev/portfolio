import Chatbot from "../components/Chatbot";
import CommandMenu from "../components/CommandMenu";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ProjectCarousel from "../components/ProjectCarousel";
import SkillCards from "../components/SkillCards";
import Education from "../components/Education";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProjectCarousel />
        <SkillCards />
        <Education />
      </main>
      <Contact />
      <CommandMenu />
      <Chatbot />
    </>
  );
}