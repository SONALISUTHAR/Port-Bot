import { Mail, Phone, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useScrollFade } from '../hooks/useScrollFade';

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

export default function Contact() {
  const ref = useScrollFade();

  return (
    <section id="contact" className="py-24 px-6 bg-[#1E1E1E] bg-grid">
      <div ref={ref} className="section-fade max-w-3xl mx-auto">

        <div className="mb-10 text-center">
          <p className="syn-comment text-sm mb-1">{'// LET\'S CONNECT'}</p>
          <p className="text-2xl md:text-3xl font-bold">
            <span className="syn-keyword">await </span>
            <span className="syn-function">contact</span>
            <span className="text-[#D4D4D4]">(</span>
            <span className="syn-string">"sonali"</span>
            <span className="text-[#D4D4D4]">)</span>
          </p>
        </div>

        {/* Terminal window */}
        <div className="editor-card p-0 overflow-hidden mb-8">
          <div className="bg-[#323233] px-4 py-3 flex items-center gap-2 border-b border-[#3E3E42]">
            <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
            <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
            <span className="w-3 h-3 rounded-full bg-[#28C840]" />
            <span className="ml-4 text-[#858585] text-xs">terminal</span>
          </div>
          <div className="p-6 space-y-3 font-mono text-sm">
            <p>
              <span className="syn-comment">sonali@portfolio</span>
              <span className="text-[#858585]">:~$ </span>
              <span className="text-[#D4D4D4]">cat contact.json</span>
            </p>
            <div className="pl-4 space-y-1 text-xs">
              <p className="text-[#D4D4D4]">&#123;</p>
              <p className="pl-4"><span className="syn-type">"email"</span>: <span className="syn-string">"{hero.email}"</span>,</p>
              <p className="pl-4"><span className="syn-type">"phone"</span>: <span className="syn-string">"{hero.phone}"</span>,</p>
              <p className="pl-4"><span className="syn-type">"location"</span>: <span className="syn-string">"{hero.location}"</span>,</p>
              <p className="pl-4"><span className="syn-type">"status"</span>: <span className="syn-keyword">true</span>, <span className="syn-comment">// open to opportunities</span></p>
              <p className="text-[#D4D4D4]">&#125;</p>
            </div>
            <p>
              <span className="syn-comment">sonali@portfolio</span>
              <span className="text-[#858585]">:~$ </span>
              <span className="animate-blink text-primary">|</span>
            </p>
          </div>
        </div>

        {/* Contact cards */}
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {[
            { icon: <Mail size={16} />, label: 'email', value: hero.email, href: `mailto:${hero.email}` },
            { icon: <Phone size={16} />, label: 'phone', value: hero.phone, href: `tel:${hero.phone}` },
            { icon: <MapPin size={16} />, label: 'location', value: hero.location, href: '#' },
          ].map(({ icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              className="editor-card p-4 flex flex-col items-center gap-2 text-center"
            >
              <span className="syn-type">{icon}</span>
              <p className="syn-comment text-[10px]">// {label}</p>
              <p className="text-[#D4D4D4] text-xs">{value}</p>
            </a>
          ))}
        </div>

        {/* Social buttons */}
        <div className="flex justify-center gap-4">
          <a
            href={hero.github}
            className="flex items-center gap-2 px-5 py-2.5 text-xs border border-[#3E3E42] text-[#858585] hover:border-primary hover:text-primary transition-all rounded font-mono"
          >
            <GithubIcon /> github.open()
          </a>
          <a
            href={hero.linkedin}
            className="flex items-center gap-2 px-5 py-2.5 text-xs border border-primary text-primary hover:bg-primary hover:text-dark transition-all rounded font-mono"
          >
            <LinkedinIcon /> linkedin.connect()
          </a>
        </div>
      </div>
    </section>
  );
}
