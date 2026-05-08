import { useState } from 'react';
import { useScrollFade } from '../hooks/useScrollFade';
import { useGitHubContributions } from '../hooks/useGitHubContributions';

const USERNAME = 'Sonali';
const GITEA_URL = 'http://147.79.66.211:3000';

// Color scale matching GitHub's green palette but teal-tinted for our theme
function getColor(count) {
  if (count === 0)  return '#161b22';
  if (count <= 2)   return '#0a3d2e';
  if (count <= 5)   return '#0e6640';
  if (count <= 9)   return '#1a9e5c';
  return '#4EC9B0';
}

const DAY_LABELS  = ['', 'Mon', '', 'Wed', '', 'Fri', ''];

function Tooltip({ day }) {
  if (!day) return null;
  const date  = new Date(day.date);
  const label = date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const count = day.contributionCount;
  return (
    <div className="absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1.5 bg-[#1E1E1E] border border-[#3E3E42] rounded text-[10px] whitespace-nowrap pointer-events-none shadow-lg">
      <p className="syn-function font-semibold">{count} contribution{count !== 1 ? 's' : ''}</p>
      <p className="syn-comment">{label}</p>
      <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#3E3E42]" />
    </div>
  );
}

function Skeleton() {
  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex gap-[3px] min-w-max animate-pulse">
        {[...Array(53)].map((_, w) => (
          <div key={w} className="flex flex-col gap-[3px]">
            {[...Array(7)].map((_, d) => (
              <div
                key={d}
                className="w-[11px] h-[11px] rounded-sm"
                style={{ backgroundColor: Math.random() > 0.65 ? '#1a9e5c33' : '#161b22' }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function GitHubStats() {
  const ref                    = useScrollFade();
  const { data, loading, error, source } = useGitHubContributions();
  const [tooltip, setTooltip]  = useState(null); // { day, weekIdx, dayIdx }

  // Build month labels from weeks data
  const monthLabels = [];
  if (data) {
    let lastMonth = -1;
    data.weeks.forEach((week, wi) => {
      const month = new Date(week.contributionDays[0]?.date).getMonth();
      if (month !== lastMonth) {
        monthLabels.push({ wi, label: new Date(week.contributionDays[0]?.date).toLocaleDateString('en-US', { month: 'short' }) });
        lastMonth = month;
      }
    });
  }

  return (
    <section id="github" className="py-24 px-6 bg-[#252526]">
      <div ref={ref} className="section-fade max-w-5xl mx-auto">

        {/* Section header */}
        <div className="mb-10">
          <p className="syn-comment text-sm mb-1">{'// OPEN SOURCE ACTIVITY'}</p>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="syn-keyword text-2xl md:text-3xl font-bold">await </span>
            <span className="syn-function text-2xl md:text-3xl font-bold">github</span>
            <span className="text-[#D4D4D4] text-2xl md:text-3xl font-bold">.</span>
            <span className="syn-function text-2xl md:text-3xl font-bold">contributions</span>
            <span className="text-[#D4D4D4] text-2xl md:text-3xl font-bold">(</span>
            <span className="syn-string text-2xl md:text-3xl font-bold">"{USERNAME}"</span>
            <span className="text-[#D4D4D4] text-2xl md:text-3xl font-bold">)</span>
          </div>
        </div>

        {/* Main card */}
        <div className="editor-card p-0 overflow-hidden">

          {/* Tab bar */}
          <div className="editor-tab justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#28C840]" />
              <span className="active-tab">contribution-graph.live</span>
            </div>
            <div className="flex items-center gap-3">
              {data && (
                <span className="syn-number text-[10px]">
                  {data.totalContributions.toLocaleString()} contributions in the last year
                </span>
              )}
              <span className="flex items-center gap-1 text-[10px]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#28C840] animate-pulse" />
                <span className="syn-comment">live</span>
              </span>
            </div>
          </div>

          <div className="p-6">
            <p className="syn-comment text-xs mb-5">
              {'// real-time contribution data · source: '}{source || '...'}
            </p>

            {/* Loading */}
            {loading && <Skeleton />}

            {/* Error */}
            {error && (
              <div className="py-8 text-center space-y-3">
                <p className="syn-string text-sm">{'// error: ' + error}</p>
                <div className="text-left inline-block bg-[#1E1E1E] border border-[#3E3E42] rounded p-4 text-xs space-y-2">
                  <p className="syn-comment font-bold">{'// Fix checklist:'}</p>
                  <p><span className="syn-keyword">1. </span><span className="text-[#D4D4D4]">Login to </span><a href="http://147.79.66.211:3000" target="_blank" rel="noreferrer" className="syn-type underline">147.79.66.211:3000</a></p>
                  <p><span className="syn-keyword">2. </span><span className="text-[#D4D4D4]">Settings </span><span className="syn-comment">→</span><span className="text-[#D4D4D4]"> Applications </span><span className="syn-comment">→</span><span className="text-[#D4D4D4]"> Generate Token</span></p>
                  <p><span className="syn-keyword">3. </span><span className="text-[#D4D4D4]">Paste in </span><span className="syn-string">.env</span><span className="text-[#D4D4D4]"> → </span><span className="syn-type">VITE_GITEA_TOKEN=xxx</span></p>
                  <p><span className="syn-keyword">4. </span><span className="text-[#D4D4D4]">Restart: </span><span className="syn-function">npm run dev</span></p>
                </div>
              </div>
            )}

            {/* Heatmap */}
            {data && !loading && (
              <div className="overflow-x-auto pb-2">
                <div className="min-w-max">

                  {/* Month labels */}
                  <div className="flex gap-[3px] mb-1 pl-8">
                    {data.weeks.map((_, wi) => {
                      const found = monthLabels.find(m => m.wi === wi);
                      return (
                        <div key={wi} className="w-[11px] text-[9px] syn-comment text-center">
                          {found ? found.label : ''}
                        </div>
                      );
                    })}
                  </div>

                  {/* Grid with day labels */}
                  <div className="flex gap-1">
                    {/* Day labels */}
                    <div className="flex flex-col gap-[3px] mr-1 justify-around">
                      {DAY_LABELS.map((d, i) => (
                        <div key={i} className="h-[11px] text-[9px] syn-comment text-right pr-1 leading-[11px]">
                          {d}
                        </div>
                      ))}
                    </div>

                    {/* Weeks */}
                    <div className="flex gap-[3px]">
                      {data.weeks.map((week, wi) => (
                        <div key={wi} className="flex flex-col gap-[3px]">
                          {week.contributionDays.map((day, di) => (
                            <div
                              key={di}
                              className="relative w-[11px] h-[11px] rounded-sm cursor-pointer transition-all duration-150 hover:ring-1 hover:ring-primary hover:ring-offset-1 hover:ring-offset-[#2D2D30]"
                              style={{ backgroundColor: getColor(day.contributionCount) }}
                              onMouseEnter={() => setTooltip({ day, wi, di })}
                              onMouseLeave={() => setTooltip(null)}
                            >
                              {tooltip?.wi === wi && tooltip?.di === di && (
                                <Tooltip day={day} />
                              )}
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Legend */}
                  <div className="flex items-center justify-between mt-4 flex-wrap gap-2">
                    <a
                      href={`${GITEA_URL}/${USERNAME}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-[10px] syn-comment hover:text-primary transition-colors"
                    >
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                      147.79.66.211:3000/{USERNAME} ↗
                    </a>

                    <div className="flex items-center gap-1.5 text-[9px] syn-comment">
                      <span>Less</span>
                      {['#161b22','#0a3d2e','#0e6640','#1a9e5c','#4EC9B0'].map((c, i) => (
                        <div
                          key={i}
                          className="w-[11px] h-[11px] rounded-sm border border-[#3E3E42]"
                          style={{ backgroundColor: c }}
                        />
                      ))}
                      <span>More</span>
                    </div>
                  </div>

                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
