import { portfolioData } from '../data/portfolioData';
import { useScrollFade } from '../hooks/useScrollFade';

const { projects } = portfolioData;

const categoryColor = {
  'EdTech':        'syn-keyword',
  'FinTech / SaaS':'syn-function',
  'HealthTech':    'syn-string',
  'SaaS':          'syn-purple',
};

export default function Projects() {
  const ref = useScrollFade();

  return (
    <section id="projects" className="py-24 px-6 bg-[#1E1E1E] bg-grid">
      <div ref={ref} className="section-fade max-w-6xl mx-auto">

        <div className="mb-10">
          <p className="syn-comment text-sm mb-1">{'// WHAT I\'VE BUILT'}</p>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="syn-keyword text-2xl md:text-3xl font-bold">export default </span>
            <span className="syn-function text-2xl md:text-3xl font-bold">Projects</span>
            <span className="text-[#D4D4D4] text-2xl md:text-3xl font-bold">[]</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div key={i} className="editor-card p-0 overflow-hidden flex flex-col">
              {/* Tab */}
              <div className="editor-tab justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  <span className="active-tab">{project.name.toLowerCase().replace(/\s+/g, '_')}.jsx</span>
                </div>
                <span className={`text-[10px] font-mono ${categoryColor[project.category] || 'text-[#858585]'}`}>
                  #{project.category}
                </span>
              </div>

              <div className="p-5 flex flex-col flex-1">
                {/* Object definition */}
                <div className="text-xs mb-4 space-y-1">
                  <p><span className="syn-keyword">const </span><span className="syn-function">{project.name.replace(/\s+/g, '')}</span><span className="text-[#D4D4D4]"> = &#123;</span></p>
                  <p className="pl-4"><span className="syn-type">name</span><span className="text-[#D4D4D4]">: </span><span className="syn-string">"{project.name}"</span>,</p>
                  <p className="pl-4"><span className="syn-type">description</span><span className="text-[#D4D4D4]">: </span><span className="syn-comment text-[11px] leading-relaxed">/* {project.description} */</span>,</p>
                </div>

                {/* Tech stack */}
                <div className="mb-4">
                  <p className="text-xs pl-4 mb-2"><span className="syn-type">stack</span><span className="text-[#D4D4D4]">: [</span></p>
                  <div className="flex flex-wrap gap-1.5 pl-8">
                    {project.tech.map(t => (
                      <span key={t} className="px-2 py-0.5 text-[10px] border border-[#3E3E42] syn-string rounded bg-[#1E1E1E]">
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="text-[#D4D4D4] text-xs pl-4 mt-1">],</p>
                </div>

                {/* Features */}
                <div className="mb-4">
                  <p className="text-xs pl-4 mb-2"><span className="syn-type">features</span><span className="text-[#D4D4D4]">: [</span></p>
                  <ul className="pl-8 space-y-1">
                    {project.features.map((f, j) => (
                      <li key={j} className="text-[11px] flex items-start gap-1.5">
                        <span className="syn-comment shrink-0">{'// '}</span>
                        <span className="text-[#D4D4D4]">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-[#D4D4D4] text-xs pl-4 mt-1">],</p>
                </div>

                {/* Impact */}
                <div className="mt-auto bg-[#1E1E1E] border border-[#4EC9B0]/20 rounded p-3">
                  <p className="text-xs pl-0 mb-1"><span className="syn-type">impact</span><span className="text-[#D4D4D4]">: </span></p>
                  <p className="syn-comment text-[11px] leading-relaxed pl-2">{'// '}{project.impact}</p>
                </div>

                <p className="text-[#D4D4D4] text-xs mt-3">&#125;;</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
