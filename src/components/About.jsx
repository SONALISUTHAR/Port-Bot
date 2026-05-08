import { portfolioData } from '../data/portfolioData';
import { useScrollFade } from '../hooks/useScrollFade';

const { about, education, certifications } = portfolioData;

function SectionLabel({ comment, file }) {
  return (
    <div className="mb-10">
      <p className="syn-comment text-sm mb-1">{comment}</p>
      <div className="flex items-center gap-3">
        <span className="syn-keyword text-2xl md:text-3xl font-bold">function </span>
        <span className="syn-function text-2xl md:text-3xl font-bold">{file}</span>
        <span className="text-[#D4D4D4] text-2xl md:text-3xl font-bold">() &#123;</span>
      </div>
    </div>
  );
}

export default function About() {
  const ref = useScrollFade();

  return (
    <section id="about" className="py-24 px-6 bg-[#252526]">
      <div ref={ref} className="section-fade max-w-6xl mx-auto">
        <SectionLabel comment="// WHO I AM" file="aboutMe" />

        <div className="grid md:grid-cols-2 gap-10">
          {/* Summary as a code comment block */}
          <div className="editor-card p-0 overflow-hidden">
            <div className="editor-tab">
              <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
              <span className="active-tab">summary.md</span>
            </div>
            <div className="p-6">
              <p className="syn-comment text-xs leading-relaxed mb-6">
                {'/*'}<br />
                &nbsp;* {about.summary.split('. ').join('.\n * ')}<br />
                &nbsp;{'*/'}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 mt-4">
                {[
                  { val: '1.5+', key: 'yearsExp' },
                  { val: '4+',   key: 'projects' },
                  { val: '80+',  key: 'modules' },
                  { val: '40%',  key: 'efficiency' },
                ].map(({ val, key }) => (
                  <div key={key} className="bg-[#1E1E1E] border border-[#3E3E42] rounded p-3 text-center">
                    <p className="syn-number text-xl font-bold">{val}</p>
                    <p className="text-[#858585] text-xs mt-0.5">{key}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Highlights + Education */}
          <div className="space-y-4">
            {/* Highlights */}
            <div className="editor-card p-0 overflow-hidden">
              <div className="editor-tab">
                <span className="w-2 h-2 rounded-full bg-[#28C840]" />
                <span className="active-tab">highlights.js</span>
              </div>
              <div className="p-5">
                <p className="syn-keyword text-xs mb-3">const <span className="syn-function">highlights</span> <span className="text-[#D4D4D4]">= [</span></p>
                <ul className="space-y-2 pl-4">
                  {about.highlights.map((item, i) => (
                    <li key={i} className="text-xs flex items-start gap-2">
                      <span className="syn-string shrink-0">"{item}"</span>
                      <span className="text-[#858585]">{i < about.highlights.length - 1 ? ',' : ''}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-[#D4D4D4] text-xs mt-2">];</p>
              </div>
            </div>

            {/* Education */}
            <div className="editor-card p-0 overflow-hidden">
              <div className="editor-tab">
                <span className="w-2 h-2 rounded-full bg-[#FF5F57]" />
                <span className="active-tab">education.json</span>
              </div>
              <div className="p-5 text-xs space-y-1">
                <p className="text-[#D4D4D4]">&#123;</p>
                <p className="pl-4"><span className="syn-type">"degree"</span>: <span className="syn-string">"{education.degree}"</span>,</p>
                <p className="pl-4"><span className="syn-type">"institution"</span>: <span className="syn-string">"{education.institution}"</span>,</p>
                <p className="pl-4"><span className="syn-type">"cgpa"</span>: <span className="syn-number">{education.cgpa}</span>,</p>
                <p className="pl-4"><span className="syn-type">"certifications"</span>: [<span className="syn-string">"{certifications[0]}"</span>]</p>
                <p className="text-[#D4D4D4]">&#125;</p>
              </div>
            </div>
          </div>
        </div>

        <p className="text-[#D4D4D4] text-2xl font-bold mt-10">&#125;</p>
      </div>
    </section>
  );
}
