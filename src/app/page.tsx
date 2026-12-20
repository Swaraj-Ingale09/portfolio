import SmoothScroll from "@/components/SmoothScroll";
import GridBg from "@/components/GridBg";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Projects from "@/components/Projects";
import { ExploreProvider } from "@/components/ExploreContext";
import GitHubStats from "@/components/GitHubStats";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import CinematicDivider from "@/components/CinematicDivider";
import { BackgroundEnhancements, InteractiveOverlays } from "@/components/PortfolioEnhancements";

export default function Home() {
  return (
    <SmoothScroll>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <BackgroundEnhancements />
      <GridBg />

      <div style={{ position: "relative", zIndex: 10 }}>
        <Navbar />
        <main id="main-content">
          <Hero />
          <CinematicDivider color="#b8956a" />
          <About />
          <CinematicDivider color="#c27c7c" />
          <Skills />
          <CinematicDivider color="#7d8c6e" />
          <Education />
          <CinematicDivider color="#b8956a" />
          <ExploreProvider>
            <Projects />
          </ExploreProvider>
          <GitHubStats />
          <CinematicDivider color="#c27c7c" />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
        <InteractiveOverlays />
      </div>
    </SmoothScroll>
  );
}
