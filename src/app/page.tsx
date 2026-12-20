import dynamic from "next/dynamic";
import SmoothScroll from "@/components/SmoothScroll";
import GridBg from "@/components/GridBg";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import CinematicDivider from "@/components/CinematicDivider";

const Education = dynamic(() => import("@/components/Education"));
const Projects = dynamic(() => import("@/components/Projects"));
const GitHubStats = dynamic(() => import("@/components/GitHubStats"));
const Contact = dynamic(() => import("@/components/Contact"));
const Footer = dynamic(() => import("@/components/Footer"));
const BackToTop = dynamic(() => import("@/components/BackToTop"));
const ExploreProvider = dynamic(() => import("@/components/ExploreContext").then((m) => m.ExploreProvider));
const BackgroundEnhancements = dynamic(() =>
  import("@/components/PortfolioEnhancements").then((m) => m.BackgroundEnhancements)
);
const InteractiveOverlays = dynamic(() =>
  import("@/components/PortfolioEnhancements").then((m) => m.InteractiveOverlays)
);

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
