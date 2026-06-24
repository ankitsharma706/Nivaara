import React from 'react';
import { Users, TrendingUp, ShieldCheck } from 'lucide-react';
import { MOCK_CIRCLES, TRENDING_TOPICS } from './mockData';

export const CommunitySidebar: React.FC = () => {
  return (
    <div className="space-y-6">
      
      {/* Joinable Circles */}
      <div className="bg-nivarra-surface border border-nivarra-border/50 rounded-2xl p-5 shadow-sm">
        <h3 className="text-xs font-black text-nivarra-text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
          <Users size={14} />
          Sister Circles
        </h3>
        
        <div className="space-y-1">
          {MOCK_CIRCLES.map((circle) => (
            <div key={circle.id} className="group flex items-center justify-between p-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-xl transition-colors cursor-pointer">
              <div className="flex-1 min-w-0 pr-3">
                <div className="flex items-center gap-1.5">
                  <h4 className="text-sm font-bold text-nivarra-text-primary truncate group-hover:text-nivarra-rose transition-colors">
                    {circle.name}
                  </h4>
                  {circle.isPremium && (
                    <ShieldCheck size={12} className="text-amber-500 shrink-0" />
                  )}
                </div>
                <p className="text-[11px] text-nivarra-text-secondary mt-0.5">
                  {(circle.memberCount / 1000).toFixed(1)}k Sisters • {circle.onlineCount} Online
                </p>
              </div>
              <button className="shrink-0 text-xs font-bold text-nivarra-rose bg-[#fce8f0]/50 dark:bg-[#c4789e]/10 hover:bg-[#fce8f0] dark:hover:bg-[#c4789e]/20 px-3 py-1.5 rounded-full transition-colors border-none cursor-pointer">
                Join
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Trending Discussions */}
      <div className="bg-nivarra-surface border border-nivarra-border/50 rounded-2xl p-5 shadow-sm">
        <h3 className="text-xs font-black text-nivarra-text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
          <TrendingUp size={14} />
          Trending Today
        </h3>
        
        <div className="space-y-4">
          {TRENDING_TOPICS.map((topic, index) => (
            <div key={topic.id} className="group cursor-pointer">
              <div className="flex items-start gap-3">
                <span className="text-sm font-black text-slate-300 dark:text-slate-700 mt-0.5 shrink-0 w-4 text-center">
                  {index + 1}
                </span>
                <div>
                  <h4 className="text-sm font-semibold text-nivarra-text-primary leading-tight group-hover:text-nivarra-rose transition-colors line-clamp-2">
                    {topic.title}
                  </h4>
                  <p className="text-[11px] text-nivarra-text-secondary mt-1">
                    {topic.postCount} engagements
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Privacy Shield */}
      <div className="bg-gradient-to-br from-[#fce8f0]/30 to-[#e8f4fc]/30 dark:from-[#c4789e]/10 dark:to-[#5BAF97]/10 border border-nivarra-border/50 rounded-2xl p-5 shadow-sm relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-xs font-black text-nivarra-text-primary uppercase tracking-wider mb-3 flex items-center gap-2">
            <ShieldCheck size={16} className="text-emerald-500" />
            Privacy Shield
          </h3>
          <ul className="text-xs text-nivarra-text-secondary space-y-2">
            <li className="flex items-center gap-2"><span className="text-emerald-500 font-bold">✓</span> Anonymous posting</li>
            <li className="flex items-center gap-2"><span className="text-emerald-500 font-bold">✓</span> No public identities</li>
            <li className="flex items-center gap-2"><span className="text-emerald-500 font-bold">✓</span> Safe moderation</li>
            <li className="flex items-center gap-2"><span className="text-emerald-500 font-bold">✓</span> Sensitive-topic protection</li>
          </ul>
        </div>
      </div>

    </div>
  );
};
