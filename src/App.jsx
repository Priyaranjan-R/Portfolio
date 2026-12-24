import React, { useEffect, useState } from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";
import BackgroundFX from "./components/BackgroundFX";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import { Toaster } from "./components/ui/toaster";

function App() {
  const [showScroll, setShowScroll] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowScroll(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#09090f] font-sans text-white">
      <BackgroundFX />
      <div className="relative z-10">
        <Navbar />
        <Toaster />
        {showScroll && <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Scroll to top" className="fixed bottom-6 right-6 z-50 rounded-full border border-cyan-300/40 bg-zinc-900/90 px-4 py-3 text-sm text-cyan-200 shadow-lg backdrop-blur hover:bg-zinc-800">↑ Top</button>}
        <main><Hero /><About /><Experience /><Projects /><Skills /><Certifications /><Contact /></main>
        <footer className="border-t border-white/10 px-6 py-6 text-center text-xs text-zinc-600">Built with React · Vite · Tailwind CSS</footer>
      </div>
    </div>
  );
}
export default App;
