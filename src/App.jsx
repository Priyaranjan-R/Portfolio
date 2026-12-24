import React, { useEffect, useState } from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";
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
    <div className="relative min-h-screen overflow-x-hidden bg-[#f7eede] font-sans text-[#171717]">
      <div className="relative z-10">
        <Navbar />
        <Toaster />
        {showScroll && <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Scroll to top" className="fixed bottom-6 right-6 z-50 rounded-full border border-[#59879f]/40 bg-[#171717] px-4 py-3 text-sm text-[#f7eede] shadow-lg hover:bg-[#59879f]">↑ Top</button>}
        <main><Hero /><About /><Experience /><Projects /><Skills /><Certifications /><Contact /></main>
        <footer className="border-t border-[#ded5c7] bg-[#f7eede] px-6 py-6 text-center text-xs text-[#827b70]">Built with React · Vite · Tailwind CSS</footer>
      </div>
    </div>
  );
}
export default App;
