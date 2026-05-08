import { portfolioData } from '../data/portfolioData';
import { useScrollFade } from '../hooks/useScrollFade';

const { achievements } = portfolioData;

export default function Achievements() {
  const ref = useScrollFade();

  return (
    <section id="achievements" className="py-24 px-6 bg-[#252526]">
      <div ref={ref} className="section-fade max-w-6xl mx-auto">

        <div className="mb-10">
          <p className="syn-comment text-sm mb-1">{'// IMPACT & CONTRIBUTIONS'}</p>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="syn-keyword text-2xl md:text-3xl font-bold">enum </span>
            <span className="syn-function text-2xl md:text-3xl font-bold">Achievements</span>
            <span className="text-[#D4D4D4] text-2xl md:text-3xl font-bold"> &#123;</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((item, i) => (
            <div key={i} className="editor-card p-0 overflow-hidden">
              <div className="editor-tab">
                <span className="syn-number text-[10px]">{String(i).padStart(2, '0')}</span>
                <span className="active-tab text-[10px]">{item.title.replace(/\s+/g, '_').toUpperCase()}</span>
              </div>
              <div className="p-5">
                <div className="text-2xl mb-3">{item.icon}</div>
                <p className="syn-function text-sm font-semibold mb-2">{item.title}</p>
                <p className="syn-comment text-xs leading-relaxed">{'// '}{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-[#D4D4D4] text-2xl font-bold mt-10">&#125;</p>
      </div>
    </section>
  );
}
