import React, { useState } from 'react';
import { X, Image as ImageIcon, Link2, ShieldCheck, ChevronDown } from 'lucide-react';
import { MOCK_CIRCLES } from './mockData';

interface CreatePostModalProps {
  onClose: () => void;
  onSubmit: (post: any) => void;
}

export const CreatePostModal: React.FC<CreatePostModalProps> = ({ onClose, onSubmit }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [circleId, setCircleId] = useState('');
  const [tags, setTags] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content || !circleId) return;
    
    // Pass mock data back
    onSubmit({
      title,
      content,
      circleId,
      tags: tags.split(',').map(t => t.trim()).filter(Boolean)
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-nivarra-surface border border-nivarra-border w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-slide-up">
        {/* Header */}
        <div className="px-6 py-4 border-b border-nivarra-border/50 flex items-center justify-between bg-white dark:bg-[#1A1723]">
          <h2 className="text-lg font-black text-nivarra-text-primary">Create Discussion</h2>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-nivarra-text-secondary transition-colors border-none bg-transparent cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">
          <form id="create-post-form" onSubmit={handleSubmit} className="space-y-5">
            
            {/* Circle Selection */}
            <div>
              <label className="block text-xs font-bold text-nivarra-text-muted uppercase tracking-wider mb-2">Select Circle</label>
              <div className="relative">
                <select 
                  value={circleId}
                  onChange={(e) => setCircleId(e.target.value)}
                  className="w-full appearance-none bg-slate-50 dark:bg-slate-800/50 border border-nivarra-border focus:border-nivarra-rose focus:ring-1 focus:ring-nivarra-rose rounded-xl py-3 px-4 text-sm text-nivarra-text-primary outline-none cursor-pointer"
                  required
                >
                  <option value="" disabled>Choose a community...</option>
                  {MOCK_CIRCLES.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
                <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* Title */}
            <div>
              <input 
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Title (Keep it clear and supportive)"
                className="w-full bg-transparent border-b border-nivarra-border focus:border-nivarra-rose py-2 text-lg font-bold text-nivarra-text-primary outline-none placeholder:font-medium placeholder:text-slate-300 dark:placeholder:text-slate-600 transition-colors"
                required
                maxLength={300}
              />
            </div>

            {/* Body */}
            <div>
              <textarea 
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Share your experience, ask a question, or offer support..."
                className="w-full bg-slate-50 dark:bg-slate-800/50 border border-nivarra-border focus:border-nivarra-rose focus:ring-1 focus:ring-nivarra-rose rounded-xl p-4 text-sm text-nivarra-text-primary outline-none resize-none min-h-[200px]"
                required
              />
            </div>

            {/* Tags */}
            <div>
              <label className="block text-xs font-bold text-nivarra-text-muted uppercase tracking-wider mb-2">Tags (comma separated)</label>
              <input 
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="e.g. Hot Flashes, Sleep, Remedies"
                className="w-full bg-slate-50 dark:bg-slate-800/50 border border-nivarra-border focus:border-nivarra-rose focus:ring-1 focus:ring-nivarra-rose rounded-xl py-2 px-4 text-sm text-nivarra-text-primary outline-none"
              />
            </div>

          </form>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-nivarra-border/50 flex items-center justify-between bg-white dark:bg-[#1A1723]">
          <div className="flex items-center gap-2">
            <button type="button" className="p-2 text-slate-400 hover:text-nivarra-rose transition-colors border-none bg-transparent cursor-pointer rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
              <ImageIcon size={20} />
            </button>
            <button type="button" className="p-2 text-slate-400 hover:text-nivarra-rose transition-colors border-none bg-transparent cursor-pointer rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
              <Link2 size={20} />
            </button>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-xs text-nivarra-text-secondary hidden sm:flex">
              <ShieldCheck size={14} className="text-emerald-500" />
              <span>Posting anonymously</span>
            </div>
            <button 
              type="submit"
              form="create-post-form"
              disabled={!title || !content || !circleId}
              className="bg-nivarra-rose hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed text-white font-extrabold text-sm py-2 px-6 rounded-full shadow-card hover:shadow-lg transition-all border-none cursor-pointer"
            >
              Post Discussion
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
