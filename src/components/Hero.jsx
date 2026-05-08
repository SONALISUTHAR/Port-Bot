import { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, ArrowDown } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const GithubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const { hero } = portfolioData;

const roles = [
  'React.js Developer',
  'Frontend Engineer',
  'SPA Architect',
  'UI Performance Optimizer',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;
    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
      } else {
        timeout = setTimeout(() => setTyping(false), 1800);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
      } else {
        setRoleIndex((roleIndex + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden px-6 bg-grid">

      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 w-full">

        {/* Terminal window chrome */}
        <div className="editor-card overflow-hidden">
          {/* Title bar */}
          <div className="bg-[#323233] px-4 py-3 flex items-center gap-2 border-b border-[#3E3E42]">
            <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
            <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
            <span className="w-3 h-3 rounded-full bg-[#28C840]" />
            <span className="ml-4 text-[#858585] text-xs">portfolio.jsx — VS Code</span>
          </div>

          {/* Code content */}
          <div className="p-6 md:p-10">

            {/* Line 1 — comment */}
            <div className="flex items-start gap-4 mb-2">
              <span className="line-num text-xs">1</span>
              <span className="syn-comment text-sm">{'// 👋 Hello, World! Welcome to my portfolio'}</span>
            </div>

            {/* Line 2 — blank */}
            <div className="flex items-start gap-4 mb-2">
              <span className="line-num text-xs">2</span>
              <span />
            </div>

            {/* Line 3 — const name */}
            <div className="flex items-start gap-4 mb-2">
              <span className="line-num text-xs">3</span>
              <p className="text-sm md:text-base">
                <span className="syn-keyword">const </span>
                <span className="syn-function">developer</span>
                <span className="text-[#D4D4D4]"> = </span>
                <span className="syn-string">&#123;</span>
              </p>
            </div>

            {/* Line 4 — name */}
            <div className="flex items-start gap-4 mb-2">
              <span className="line-num text-xs">4</span>
              <p className="text-sm md:text-base pl-6">
                <span className="syn-type">name</span>
                <span className="text-[#D4D4D4]">: </span>
                <span className="syn-string text-2xl md:text-4xl font-bold glow-teal">"{hero.name}"</span>
                <span className="text-[#D4D4D4]">,</span>
              </p>
            </div>

            {/* Line 5 — role (typewriter) */}
            <div className="flex items-start gap-4 mb-2">
              <span className="line-num text-xs">5</span>
              <p className="text-sm md:text-base pl-6">
                <span className="syn-type">role</span>
                <span className="text-[#D4D4D4]">: </span>
                <span className="syn-string text-lg md:text-xl font-semibold">
                  "{displayed}<span className="animate-blink text-primary">|</span>"
                </span>
                <span className="text-[#D4D4D4]">,</span>
              </p>
            </div>

            {/* Line 6 — location */}
            <div className="flex items-start gap-4 mb-2">
              <span className="line-num text-xs">6</span>
              <p className="text-sm pl-6">
                <span className="syn-type">location</span>
                <span className="text-[#D4D4D4]">: </span>
                <span className="syn-string">"{hero.location}"</span>
                <span className="text-[#D4D4D4]">,</span>
              </p>
            </div>

            {/* Line 7 — available */}
            <div className="flex items-start gap-4 mb-2">
              <span className="line-num text-xs">7</span>
              <p className="text-sm pl-6">
                <span className="syn-type">available</span>
                <span className="text-[#D4D4D4]">: </span>
                <span className="syn-keyword">true</span>
                <span className="text-[#D4D4D4]">,</span>
              </p>
            </div>

            {/* Line 8 — tagline */}
            <div className="flex items-start gap-4 mb-2">
              <span className="line-num text-xs">8</span>
              <p className="text-sm pl-6">
                <span className="syn-type">tagline</span>
                <span className="text-[#D4D4D4]">: </span>
                <span className="syn-string text-xs md:text-sm leading-relaxed">
                  "{hero.tagline}"
                </span>
                <span className="text-[#D4D4D4]">,</span>
              </p>
            </div>

            {/* Line 9 — closing brace */}
            <div className="flex items-start gap-4 mb-8">
              <span className="line-num text-xs">9</span>
              <span className="syn-string text-sm">&#125;</span>
            </div>

            {/* CTA Buttons — terminal commands */}
            <div className="flex flex-wrap gap-4 mb-8 pl-2">
              <a
                href="mailto:sonalisuthar83@gmail.com"
                className="flex items-center gap-2 px-5 py-2.5 text-sm border border-primary text-primary hover:bg-primary hover:text-dark transition-all duration-200 rounded font-mono"
              >
                <span className="syn-comment">$</span> contact.send()
              </a>
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-2 px-5 py-2.5 text-sm border border-[#3E3E42] text-[#858585] hover:border-accent hover:text-accent transition-all duration-200 rounded font-mono"
              >
                <span className="syn-comment">$</span> projects.view()
              </button>
            </div>

            {/* Social links */}
            <div className="flex flex-wrap items-center gap-4 pl-2">
              {[
                { icon: <GithubIcon />, href: hero.github, label: 'github' },
                { icon: <LinkedinIcon />, href: hero.linkedin, label: 'linkedin' },
                { icon: <Mail size={14} />, href: `mailto:${hero.email}`, label: hero.email },
                { icon: <Phone size={14} />, href: `tel:${hero.phone}`, label: hero.phone },
              ].map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-center gap-1.5 text-[#858585] hover:text-primary text-xs transition-colors"
                >
                  <span className="text-comment">{'// '}</span>
                  {icon}
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="text-center mt-8">
          <button
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-[#3E3E42] hover:text-primary transition-colors text-xs flex flex-col items-center gap-1 mx-auto"
          >
            <span className="syn-comment">// scroll to explore</span>
            <ArrowDown size={16} className="animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}
