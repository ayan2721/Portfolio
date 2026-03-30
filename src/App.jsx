import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Achievements from "./components/Achievements";
import Platforms from "./components/Platforms";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="bg-slate-900 min-h-screen text-slate-100 font-sans selection:bg-blue-500 selection:text-white scroll-smooth relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.1),transparent_50%)] pointer-events-none opacity-50 bg-fixed"></div>

      <Navbar />

      <main className="flex flex-col">
        <Hero />
        <About />

        <Skills />
        <Projects />
        <Certifications />
        <Achievements/>
        <Platforms />
        <Education />
        <Contact />
      </main>

      <footer className="py-8 text-center text-slate-400 text-sm border-t border-white/10 glass">
        &copy; {new Date().getFullYear()} AYAN AHMAD KHAN
      </footer>
    </div>
  );
}

export default App;
