import React from 'react';
import { ChevronUp, MessageSquare, Bookmark, Share, Heart, ShieldCheck } from 'lucide-react';
import { Post, MOCK_CIRCLES } from './mockData';

interface CommunityPostCardProps {
  post: Post;
  onClick: () => void;
}

export const CommunityPostCard: React.FC<CommunityPostCardProps> = ({ post, onClick }) => {
  const circleName = MOCK_CIRCLES.find(c => c.id === post.circleId)?.name || 'Unknown Circle';

  return (
    <div 
      onClick={onClick}
      className="bg-nivarra-surface border border-nivarra-border/50 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-nivarra-rose/30 transition-all cursor-pointer group"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-3">
        <div className="w-8 h-8 rounded-full bg-[#fce8f0] dark:bg-[#c4789e]/20 flex items-center justify-center text-nivarra-rose font-bold text-xs shrink-0">
          A{post.author.avatarId}
        </div>
        <div className="flex-1 min-w-0 flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-bold text-nivarra-text-primary truncate">
            {post.author.name}
          </span>
          {post.author.isExpert && (
            <ShieldCheck size={12} className="text-amber-500 shrink-0" />
          )}
          <span className="text-xs text-nivarra-text-secondary mx-1">•</span>
          <span className="text-[11px] font-semibold text-nivarra-text-muted hover:text-nivarra-rose transition-colors">
            {circleName}
          </span>
          <span className="text-xs text-nivarra-text-secondary mx-1">•</span>
          <span className="text-[11px] text-nivarra-text-secondary">
            {post.createdAt}
          </span>
        </div>
      </div>

      {/* Content */}
      <h3 className="text-base font-bold text-nivarra-text-primary mb-2 leading-snug group-hover:text-nivarra-rose transition-colors">
        {post.title}
      </h3>
      <p className="text-sm text-nivarra-text-secondary line-clamp-2 leading-relaxed mb-4">
        {post.content}
      </p>

      {/* Image Attachment Preview */}
      {post.imageUrl && (
        <div className="mb-4 rounded-xl overflow-hidden border border-nivarra-border/50 max-h-64">
          <img src={post.imageUrl} alt="Post attachment" className="w-full h-full object-cover" />
        </div>
      )}

      {/* Tags */}
      {post.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map(tag => (
            <span key={tag} className="text-[10px] font-bold px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Action Bar */}
      <div className="flex items-center justify-between pt-3 border-t border-nivarra-border/30">
        <div className="flex items-center gap-4">
          {/* Upvote Button */}
          <button 
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-50 hover:bg-[#fce8f0]/50 dark:bg-slate-800/50 dark:hover:bg-[#c4789e]/20 text-slate-500 hover:text-nivarra-rose transition-colors border-none cursor-pointer"
          >
            <ChevronUp size={16} strokeWidth={2.5} />
            <span className="text-xs font-bold">{post.upvotes} Helpful</span>
          </button>

          {/* Comment Button */}
          <button 
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-slate-500 hover:text-nivarra-text-primary transition-colors bg-transparent border-none cursor-pointer"
          >
            <MessageSquare size={14} />
            <span className="text-xs font-semibold">{post.replyCount} Replies</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={(e) => e.stopPropagation()}
            className="p-2 rounded-full text-slate-400 hover:text-nivarra-rose hover:bg-[#fce8f0]/50 dark:hover:bg-[#c4789e]/20 transition-colors bg-transparent border-none cursor-pointer"
          >
            <Bookmark size={14} />
          </button>
          <button 
            onClick={(e) => e.stopPropagation()}
            className="p-2 rounded-full text-slate-400 hover:text-nivarra-rose hover:bg-[#fce8f0]/50 dark:hover:bg-[#c4789e]/20 transition-colors bg-transparent border-none cursor-pointer"
          >
            <Share size={14} />
          </button>
          <button 
            onClick={(e) => e.stopPropagation()}
            className="p-2 rounded-full text-slate-400 hover:text-nivarra-rose hover:bg-[#fce8f0]/50 dark:hover:bg-[#c4789e]/20 transition-colors bg-transparent border-none cursor-pointer hidden md:block"
          >
            <Heart size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
