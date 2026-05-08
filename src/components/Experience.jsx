import { portfolioData } from '../data/portfolioData';
import { useScrollFade } from '../hooks/useScrollFade';

const { experience } = portfolioData;

export default function Experience() {
  const ref = useScrollFade();

  return (
    <section id="experience" className="py-24 px-6 bg-[#252526]">
      <div ref={ref} className="section-fade max-w-4xl mx-auto">

        <div className="mb-10">
          <p className="syn-comment text-sm mb-1">{'// MY JOURNEY'}</p>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="syn-keyword text-2xl md:text-3xl font-bold">class </span>
            <span className="syn-function text-2xl md:text-3xl font-bold">WorkExperience</span>
            <span className="syn-keyword text-2xl md:text-3xl font-bold"> extends </span>
            <span className="syn-type text-2xl md:text-3xl font-bold">Career</span>
            <span className="text-[#D4D4D4] text-2xl md:text-3xl font-bold"> &#123;</span>
          </div>
        </div>

        <div className="space-y-6 pl-0 md:pl-6 border-l border-[#3E3E42]">
          {experience.map((job, i) => (
            <div key={i} className="relative">
              {/* Git commit dot */}
              <div className="absolute -left-[25px] top-5 w-3 h-3 rounded-full bg-primary border-2 border-[#252526] hidden md:block" />

              <div className="editor-card p-0 overflow-hidden">
                {/* Tab bar */}
                <div className="editor-tab justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    <span className="active-tab">{job.title}</span>
                  </div>
                  <span className="syn-comment text-[10px]">{job.period}</span>
                </div>

                <div className="p-5">
                  {/* Company */}
                  <p className="text-xs mb-4">
                    <span className="syn-keyword">@company </span>
                    <span className="syn-string">"{job.company}"</span>
                  </p>

                  {/* Bullets as array items */}
                  <p className="text-[#858585] text-xs mb-2">
                    <span className="syn-keyword">const </span>
                    <span className="syn-function">achievements</span>
                    <span className="text-[#D4D4D4]"> = [</span>
                  </p>
                  <ul className="space-y-2 pl-4">
                    {job.bullets.map((b, j) => (
                      <li key={j} className="text-xs flex items-start gap-2">
                        <span className="syn-comment shrink-0 mt-0.5">{'// '}</span>
                        <span className="text-[#D4D4D4] leading-relaxed">{b}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-[#D4D4D4] text-xs mt-2">];</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-[#D4D4D4] text-2xl font-bold mt-10">&#125;</p>
      </div>
    </section>
  );
}
