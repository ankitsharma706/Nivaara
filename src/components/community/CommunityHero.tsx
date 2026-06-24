import React from 'react';
import { Search } from 'lucide-react';
import { TRENDING_TOPICS } from './mockData';

interface CommunityHeroProps {
  onJoinClick: () => void;
}

export const CommunityHero: React.FC<CommunityHeroProps> = ({ onJoinClick }) => {
  return (
    <div className="bg-nivarra-surface border border-nivarra-border/50 rounded-2xl p-6 md:p-8 shadow-card flex flex-col md:flex-row gap-8 justify-between items-start md:items-center relative overflow-hidden">
      {/* Decorative Blobs */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-[#fce8f0]/40 dark:bg-[#c4789e]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-10 -mb-10 w-48 h-48 rounded-full bg-[#e8f4fc]/40 dark:bg-[#5BAF97]/5 blur-3xl pointer-events-none" />

      <div className="flex-1 z-10 space-y-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-nivarra-text-primary tracking-tight">Community & Support</h1>
          <p className="text-sm text-nivarra-text-secondary mt-1 font-medium">
            12,540 Sisters • <span className="text-emerald-600 dark:text-emerald-400">328 Active Today</span> • 145 New Discussions
          </p>
        </div>

        <div className="relative max-w-md">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search discussions, symptoms, or remedies..."
            className="w-full bg-slate-50 dark:bg-[#231F2E] border border-nivarra-border focus:border-nivarra-rose focus:ring-1 focus:ring-nivarra-rose outline-none rounded-full py-3 pl-11 pr-4 text-sm text-nivarra-text-primary shadow-sm transition-all"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2">
          <span className="text-xs font-bold text-nivarra-text-muted uppercase tracking-wider mr-2">Trending:</span>
          {TRENDING_TOPICS.slice(0, 4).map((topic) => (
            <span key={topic.id} className="text-xs px-3 py-1.5 rounded-full bg-[#fce8f0]/50 dark:bg-[#c4789e]/10 text-nivarra-rose font-semibold cursor-pointer hover:bg-[#fce8f0] dark:hover:bg-[#c4789e]/20 transition-colors">
              #{topic.title.split(' ')[0]}
            </span>
          ))}
        </div>
      </div>

      <div className="z-10 shrink-0 self-center">
        <button 
          onClick={onJoinClick}
          className="bg-nivarra-rose hover:opacity-95 text-white font-extrabold text-sm py-3 px-8 rounded-full shadow-card hover:shadow-lg transition-all border-none cursor-pointer flex items-center gap-2"
        >
          Join Sisterhood
        </button>
      </div>
    </div>
  );
};
