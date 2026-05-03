import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import EmailReveal from "@/components/EmailReveal";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Awards from "@/components/Awards";
import Connect from "@/components/Connect";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <EmailReveal />
        <About />
        <Projects />
        <Experience />
        <Awards />
        <Connect />
      </main>
    </>
  );
}
