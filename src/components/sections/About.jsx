import { Award, ExternalLink, Flame, GitBranch, Quote, ScanEye, ShieldCheck, Target, Waypoints } from 'lucide-react';
import SectionHeading from '../shared/SectionHeading';

const icons = [Waypoints, GitBranch, ShieldCheck, ScanEye];
const storyIcons = { Award, Flame, ShieldCheck, Target };

const About = ({ section, isDark, index }) => (
  <>
    <SectionHeading index={index} title={section.title} isDark={isDark} />

    {section.quote && (
      <div
        className={`relative overflow-hidden rounded-2xl border p-5 md:p-6 mb-6 transition-colors duration-300 ${
          isDark
            ? 'bg-gradient-to-r from-amber-500/10 via-purple-500/10 to-emerald-500/10 border-amber-500/30'
            : 'bg-gradient-to-r from-amber-50/80 via-purple-50/60 to-emerald-50/80 border-amber-200 shadow-sm'
        }`}
      >
        <div className="flex items-start gap-3.5">
          <div
            className={`shrink-0 p-2 rounded-xl ${
              isDark ? 'bg-amber-400/15 text-amber-300' : 'bg-amber-100 text-amber-700'
            }`}
          >
            <Quote size={20} />
          </div>
          <div>
            <blockquote
              className={`font-display text-base md:text-lg font-semibold leading-snug ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
            >
              “{section.quote}”
            </blockquote>
            <p className={`mt-1.5 font-mono text-xs tracking-wider ${isDark ? 'text-amber-300/80' : 'text-amber-800'}`}>
              — {section.quoteAuthor}
            </p>
          </div>
        </div>
      </div>
    )}

    <p className={`max-w-3xl leading-relaxed ${isDark ? 'text-slate-300' : 'text-gray-700'}`}>{section.intro}</p>

    {section.stories && section.stories.length > 0 && (
      <>
        <h3 className={`font-mono text-xs tracking-[0.22em] uppercase mt-8 mb-4 ${isDark ? 'text-purple-300' : 'text-purple-700'}`}>
          {section.storiesTitle}
        </h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {section.stories.map((story) => {
            const StoryIcon = storyIcons[story.icon] || Award;
            return (
              <article
                key={story.title}
                className={`rounded-xl border p-5 transition-colors duration-300 ${
                  isDark ? 'bg-slate-800/40 border-slate-700/80' : 'bg-white border-gray-200 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <div
                    className={`p-1.5 rounded-lg ${
                      isDark ? 'bg-emerald-500/15 text-emerald-300' : 'bg-emerald-100 text-emerald-700'
                    }`}
                  >
                    <StoryIcon size={16} />
                  </div>
                  <span
                    className={`font-mono text-[11px] uppercase tracking-wider font-medium ${
                      isDark ? 'text-emerald-300' : 'text-emerald-700'
                    }`}
                  >
                    {story.badge}
                  </span>
                </div>
                <h4 className={`font-display font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {story.title}
                </h4>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-gray-600'}`}>
                  {story.body}
                </p>
              </article>
            );
          })}
        </div>
      </>
    )}

    <h3 className={`font-mono text-xs tracking-[0.22em] uppercase mt-8 mb-4 ${isDark ? 'text-emerald-300' : 'text-emerald-700'}`}>{section.practicesTitle}</h3>
    <div className="grid sm:grid-cols-2 gap-4">
      {section.practices.map((practice, idx) => { const Icon = icons[idx]; return (
        <article key={practice.name} className={`rounded-xl border p-5 ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-gray-200 shadow-sm'}`}>
          <div className="flex items-center gap-3 mb-2"><Icon size={18} className={isDark ? 'text-amber-300' : 'text-amber-600'} /><h4 className={`font-display font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{practice.name}</h4></div>
          <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-gray-600'}`}>{practice.description}</p>
        </article>
      ); })}
    </div>
    <details className={`group mt-7 rounded-xl border p-5 ${isDark ? 'bg-slate-900/40 border-slate-700' : 'bg-gray-50 border-gray-200'}`}>
      <summary className={`cursor-pointer font-display font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{section.earlierTitle}</summary>
      <p className={`mt-3 text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-gray-600'}`}>{section.earlierSummary}</p>
      <a href={section.earlierLink} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1 mt-3 text-sm ${isDark ? 'text-emerald-300' : 'text-emerald-700'}`}>GitHub <ExternalLink size={13} /></a>
    </details>
    <p className={`mt-5 text-sm font-mono ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>{section.languages}</p>
  </>
);

export default About;
