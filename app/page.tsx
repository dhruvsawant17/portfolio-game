import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Crosshair from "../components/Crosshair";
import ClickEffects from "../components/ClickEffects";
import LoadingScreen from "../components/LoadingScreen";
import BulletHoles from "../components/BulletHoles";
import MouseSpotlight from "../components/MouseSpotlight";

export default function Home() {
  return (
    <main className="bg-black text-white">

      <LoadingScreen />

      <Navbar />

      <Crosshair />

      <ClickEffects />

      <MouseSpotlight />

      <Hero />

      <About />

      <Skills />

      <Projects />

      <Contact />

      <Footer />

      <BulletHoles />

    </main>
  );
}