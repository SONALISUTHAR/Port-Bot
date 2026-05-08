import { portfolioData } from '../data/portfolioData';
import { useScrollFade } from '../hooks/useScrollFade';

const { skills } = portfolioData;

const tokenStyle = {
  "Frontend":               "syn-type border-[#4EC9B0]/30 bg-[#4EC9B0]/5",
  "Frameworks & Libraries": "syn-purple border-[#C586C0]/30 bg-[#C586C0]/5",
  "State Management":       "syn-keyword border-[#569CD6]/30 bg-[#569CD6]/5",
  "API & Integration":      "syn-function border-[#DCDCAA]/30 bg-[#DCDCAA]/5",
  "Auth & Architecture":    "syn-string border-[#CE9178]/30 bg-[#CE9178]/5",
  "DevOps & Tools":         "syn-number border-[#B5CEA8]/30 bg-[#B5CEA8]/5",
  "Testing":                "syn-comment border-[#6A9955]/30 bg-[#6A9955]/5",
  "Design & Methodology":   "text-[#858585] border-[#858585]/30 bg-[#858585]/5",
};

export default function Skills() {
  const ref = useScrollFade();

  return (
    <section id="skills" className="py-24 px-6 bg-[#1E1E1E] bg-grid">
      <div ref={ref} className="section-fade max-w-6xl mx-auto">

        <div className="mb-10">
          <p className="syn-comment text-sm mb-1">{'// WHAT I WORK WITH'}</p>
          <div className="flex items-center gap-3">
            <span className="syn-keyword text-2xl md:text-3xl font-bold">import </span>
            <span className="syn-function text-2xl md:text-3xl font-bold">skills</span>
            <span className="syn-keyword text-2xl md:text-3xl font-bold"> from </span>
            <span className="syn-string text-2xl md:text-3xl font-bold">'./expertise'</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="editor-card p-0 overflow-hidden">
              <div className="editor-tab">
                <span className="w-2 h-2 rounded-full bg-[#4EC9B0]" />
                <span className="active-tab text-[10px]">{category}</span>
              </div>
              <div className="p-4">
                <p className="text-[#858585] text-xs mb-3">
                  <span className="syn-keyword">const </span>
                  <span className="syn-function">{category.replace(/\s+&?\s*/g, '_').toLowerCase()}</span>
                  <span className="text-[#D4D4D4]"> = [</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {items.map(skill => (
                    <span
                      key={skill}
                      className={`px-2.5 py-1 rounded text-xs font-mono border ${tokenStyle[category] || 'text-[#D4D4D4] border-[#3E3E42]'}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <p className="text-[#D4D4D4] text-xs mt-3">]</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
