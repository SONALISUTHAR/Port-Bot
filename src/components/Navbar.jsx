import { useState, useEffect } from 'react';

const navLinks = ['about', 'skills', 'experience', 'projects', 'achievements', 'github', 'contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 font-mono ${scrolled ? 'bg-[#1E1E1E]/95 backdrop-blur-md border-b border-[#3E3E42]' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">

        {/* Logo — looks like a file name */}
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
          <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
          <span className="w-3 h-3 rounded-full bg-[#28C840]" />
          <span className="ml-3 text-[#858585] text-sm">
            <span className="syn-comment">~/</span>
            <span className="text-accent font-semibold">sonali</span>
            <span className="syn-comment">.portfolio</span>
          </span>
        </div>

        {/* Desktop nav — file tabs */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map(link => (
            <li key={link}>
              <button
                onClick={() => scrollTo(link)}
                className="px-4 py-2 text-xs text-[#858585] hover:text-[#D4D4D4] hover:bg-[#2D2D30] rounded transition-all duration-150 border border-transparent hover:border-[#3E3E42]"
              >
                <span className="syn-comment">// </span>
                <span className="syn-type">{link}</span>
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => { document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
          className="hidden md:flex items-center gap-1 px-4 py-2 text-xs border border-primary text-primary hover:bg-primary hover:text-dark transition-all duration-200 rounded cursor-pointer"
        >
          <span className="syn-comment">$</span> hire_me
        </button>

        {/* Mobile toggle */}
        <button className="md:hidden text-[#858585] text-xs" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '[×]' : '[≡]'}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#252526] border-t border-[#3E3E42] px-6 py-4 flex flex-col gap-3">
          {navLinks.map(link => (
            <button key={link} onClick={() => scrollTo(link)} className="text-left text-sm">
              <span className="syn-comment">// </span>
              <span className="syn-type">{link}</span>
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
