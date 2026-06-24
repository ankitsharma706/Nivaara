import React, { useState } from 'react';
import { ArrowLeft, ChevronUp, MessageSquare, Bookmark, Share, ShieldCheck, MoreHorizontal, Send } from 'lucide-react';
import { Post, Comment, MOCK_CIRCLES } from './mockData';

interface PostDetailPageProps {
  post: Post;
  onBack: () => void;
}

export const PostDetailPage: React.FC<PostDetailPageProps> = ({ post, onBack }) => {
  const [replyText, setReplyText] = useState('');
  const circleName = MOCK_CIRCLES.find(c => c.id === post.circleId)?.name || 'Unknown Circle';

  const renderComment = (comment: Comment, isNested = false) => {
    return (
      <div key={comment.id} className={`flex gap-3 ${isNested ? 'ml-8 mt-4 pl-4 border-l-2 border-nivarra-border/50' : 'mt-6'}`}>
        <div className="w-8 h-8 rounded-full bg-[#fce8f0] dark:bg-[#c4789e]/20 flex items-center justify-center text-nivarra-rose font-bold text-xs shrink-0">
          A{comment.author.avatarId}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold text-nivarra-text-primary">
              {comment.author.name}
            </span>
            {comment.author.isExpert && (
              <ShieldCheck size={12} className="text-amber-500 shrink-0" />
            )}
            <span className="text-[10px] text-nivarra-text-secondary">
              {comment.createdAt}
            </span>
          </div>
          <p className="text-sm text-nivarra-text-primary leading-relaxed mb-2">
            {comment.content}
          </p>
          <div className="flex items-center gap-4">
            <button className={`flex items-center gap-1.5 px-2 py-1 rounded-full transition-colors border-none cursor-pointer ${
              comment.isHelpful 
                ? 'bg-[#fce8f0] dark:bg-[#c4789e]/20 text-nivarra-rose' 
                : 'bg-transparent text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}>
              <ChevronUp size={14} strokeWidth={comment.isHelpful ? 3 : 2} />
              <span className="text-[11px] font-bold">{comment.upvotes}</span>
            </button>
            <button className="text-[11px] font-semibold text-slate-500 hover:text-nivarra-text-primary transition-colors bg-transparent border-none cursor-pointer">
              Reply
            </button>
            <button className="text-slate-400 hover:text-nivarra-text-primary transition-colors bg-transparent border-none cursor-pointer ml-auto">
              <MoreHorizontal size={14} />
            </button>
          </div>

          {/* Render Nested Replies */}
          {comment.replies && comment.replies.length > 0 && (
            <div className="mt-2">
              {comment.replies.map(reply => renderComment(reply, true))}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-nivarra-surface border border-nivarra-border/50 rounded-2xl shadow-card overflow-hidden flex flex-col h-auto">
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 bg-nivarra-surface/80 backdrop-blur-md border-b border-nivarra-border/50 px-4 py-3 flex items-center justify-between">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-nivarra-text-secondary hover:text-nivarra-text-primary transition-colors bg-transparent border-none cursor-pointer p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <ArrowLeft size={18} />
          <span className="text-sm font-bold hidden sm:inline">Back to Feed</span>
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-nivarra-text-muted hidden sm:inline">In</span>
          <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-[#fce8f0]/50 dark:bg-[#c4789e]/10 text-nivarra-rose">
            {circleName}
          </span>
        </div>
      </div>

      <div className="p-6 md:p-8 space-y-8">
        {/* Post Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-[#fce8f0] dark:bg-[#c4789e]/20 flex items-center justify-center text-nivarra-rose font-bold text-sm shrink-0">
            A{post.author.avatarId}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-bold text-nivarra-text-primary">
                {post.author.name}
              </span>
              {post.author.isExpert && (
                <ShieldCheck size={14} className="text-amber-500" />
              )}
            </div>
            <span className="text-xs text-nivarra-text-secondary">
              Posted {post.createdAt}
            </span>
          </div>
        </div>

        {/* Post Content */}
        <h1 className="text-xl md:text-2xl font-black text-nivarra-text-primary mb-4 leading-tight">
          {post.title}
        </h1>
        <div className="prose prose-sm dark:prose-invert max-w-none mb-6">
          <p className="text-base text-nivarra-text-primary leading-relaxed whitespace-pre-wrap">
            {post.content}
          </p>
        </div>

        {/* Image Attachment Preview */}
        {post.imageUrl && (
          <div className="mb-6 rounded-2xl overflow-hidden border border-nivarra-border shadow-sm">
            <img src={post.imageUrl} alt="Post attachment" className="w-full h-auto" />
          </div>
        )}

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.map(tag => (
              <span key={tag} className="text-[11px] font-bold px-3 py-1.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Action Bar */}
        <div className="flex items-center justify-between py-4 border-y border-nivarra-border/50 mb-8">
          <div className="flex items-center gap-2 sm:gap-4">
            <button className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#fce8f0]/50 dark:bg-[#c4789e]/20 text-nivarra-rose transition-colors border-none cursor-pointer">
              <ChevronUp size={18} strokeWidth={2.5} />
              <span className="text-sm font-bold">{post.upvotes} Helpful</span>
            </button>
            <div className="flex items-center gap-1.5 px-4 py-2 text-slate-500">
              <MessageSquare size={16} />
              <span className="text-sm font-semibold">{post.replyCount} Replies</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2.5 rounded-full text-slate-400 hover:text-nivarra-rose hover:bg-[#fce8f0]/50 dark:hover:bg-[#c4789e]/20 transition-colors bg-transparent border-none cursor-pointer">
              <Bookmark size={18} />
            </button>
            <button className="p-2.5 rounded-full text-slate-400 hover:text-nivarra-rose hover:bg-[#fce8f0]/50 dark:hover:bg-[#c4789e]/20 transition-colors bg-transparent border-none cursor-pointer">
              <Share size={18} />
            </button>
          </div>
        </div>

        {/* Comments Section */}
        <div>
          <h3 className="text-lg font-black text-nivarra-text-primary mb-6">Discussion</h3>
          
          {/* Write Comment Box */}
          <div className="flex gap-3 mb-8">
            <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 font-bold text-xs shrink-0">
              ME
            </div>
            <div className="flex-1 relative">
              <textarea 
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Share your experience or offer support..."
                className="w-full bg-slate-50 dark:bg-slate-800/50 border border-nivarra-border focus:border-nivarra-rose focus:ring-1 focus:ring-nivarra-rose rounded-xl p-3 pr-12 text-sm text-nivarra-text-primary outline-none resize-none min-h-[80px]"
              />
              <button className="absolute bottom-3 right-3 p-2 rounded-full bg-nivarra-rose text-white hover:opacity-90 transition-opacity border-none cursor-pointer disabled:opacity-50" disabled={!replyText.trim()}>
                <Send size={14} className="ml-0.5" />
              </button>
            </div>
          </div>

          {/* Comment List */}
          <div className="space-y-2">
            {post.comments.length > 0 ? (
              post.comments.map(comment => renderComment(comment))
            ) : (
              <div className="text-center py-8 text-nivarra-text-secondary text-sm">
                No replies yet. Be the first to offer support!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
