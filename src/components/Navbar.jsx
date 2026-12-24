import React from "react";

export default function Navbar() {
  const links = [["About", "#about"], ["Experience", "#experience"], ["Projects", "#projects"], ["Skills", "#skills"], ["Contact", "#contact"]];
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-[#ded5c7]/80 bg-[#f7eede]/85 px-5 py-4 text-sm text-[#514d47] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <a href="#hero" className="font-semibold tracking-tight text-[#171717]">PR<span className="text-[#c46a46]">.</span></a>
        <div className="flex flex-wrap justify-end gap-3 sm:gap-6">{links.map(([label, href]) => <a key={href} href={href} className="transition hover:text-[#59879f]">{label}</a>)}</div>
      </div>
    </nav>
  );
}
