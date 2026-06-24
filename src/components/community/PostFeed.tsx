import React, { useState } from 'react';
import { MOCK_POSTS, Post } from './mockData';
import { CommunityPostCard } from './CommunityPostCard';
import { Filter, ChevronDown, Sparkle, Send, ImagePlus, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PostFeedProps {
  isCreateFormOpen?: boolean;
  onPostClick: (post: Post) => void;
}

export const PostFeed: React.FC<PostFeedProps> = ({ onPostClick, isCreateFormOpen = false }) => {

  const [filter, setFilter] = useState<'hot' | 'new' | 'top'>('hot');
  const [selectedCategory, setSelectedCategory] = useState('Cooling Oasis');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostImage, setNewPostImage] = useState<string | null>(null);
  const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    const newPost: Post = {
      id: 'p_' + Date.now(),
      circleId: 'c1',
      author: { id: 'me', name: 'Anonymous Sister (Me)', avatarId: 1, score: 0, badges: [] },
      title: newPostContent.split('\n')[0].substring(0, 40) + '...',
      content: newPostContent,
      imageUrl: newPostImage || undefined,
      tags: [selectedCategory.split(' ')[0]],
      upvotes: 0,
      replyCount: 0,
      viewCount: 0,
      createdAt: 'Just now',
      comments: []
    };

    setPosts([newPost, ...posts]);
    setNewPostContent('');
    setNewPostImage(null);
  };
  
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setNewPostImage(URL.createObjectURL(e.target.files[0]));
    }
  };



  return (
    <div className="space-y-6">
      
      {/* Create Post Inline Form */}
      <AnimatePresence>
        {isCreateFormOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, overflow: 'hidden' }}
            animate={{ opacity: 1, height: 'auto', overflow: 'visible' }}
            exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            {/* Create Post Inline Form */}
      <div className="bg-nivarra-surface rounded-2xl border border-nivarra-border/50 shadow-card p-6 space-y-4">
        <div className="flex items-center gap-2 text-nivarra-rose">
          <Sparkle size={16} className="fill-nivarra-rose" />
          <h2 className="text-md font-bold text-nivarra-text-primary">Share Your Menopause Guide or Question</h2>
        </div>
        <form onSubmit={handleCreatePost} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-semibold text-nivarra-text-muted uppercase block mb-1">Pick a Sister Circle</label>
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-slate-50 dark:bg-[#1f1b29] border border-nivarra-border px-3 py-2.5 rounded-xl text-xs font-semibold text-nivarra-text-primary outline-none focus:border-nivarra-rose cursor-pointer"
              >
                <option value="Cooling Oasis">Cooling Oasis (Temperature Comfort)</option>
                <option value="Somatic & Joints">Somatic & Joints (Joint Restorations)</option>
                <option value="Mental Balance">Mental Balance (Focus & Mood)</option>
              </select>
            </div>
            <div className="flex flex-col justify-end">
              <span className="text-[9px] uppercase font-bold text-nivarra-text-muted select-none">Secure Privacy Badge</span>
              <span className="text-xs bg-[#5BAF97]/10 text-emerald-600 dark:text-emerald-400 px-3 py-2 rounded-xl inline-block mt-0.5 font-bold text-center">
                ✓ Posted Anonymously to Sisterhood
              </span>
            </div>
          </div>

          <textarea 
            value={newPostContent}
            onChange={(e) => {
              setNewPostContent(e.target.value);
              e.target.style.height = 'auto';
              e.target.style.height = `${e.target.scrollHeight}px`;
            }}
            placeholder="Share comforting tips, cooling cardamom recipes, or post a supportive question for other sisters..."
            rows={1}
            style={{ minHeight: '60px' }}
            className="w-full bg-slate-50 dark:bg-[#1f1b29] border border-nivarra-border rounded-xl p-3 text-xs font-normal text-nivarra-text-primary focus:border-nivarra-rose outline-none resize-none leading-relaxed overflow-hidden"
            required
          />

          {/* Image Preview */}
          {newPostImage && (
            <div className="relative w-32 h-32 rounded-xl overflow-hidden border border-nivarra-border/50">
              <img src={newPostImage} alt="Upload preview" className="w-full h-full object-cover" />
              <button 
                type="button" 
                onClick={() => setNewPostImage(null)}
                className="absolute top-1 right-1 bg-black/50 text-white p-1 rounded-full hover:bg-black/70 cursor-pointer border-none"
              >
                <X size={12} />
              </button>
            </div>
          )}

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-1.5 text-nivarra-text-secondary hover:text-nivarra-rose transition-colors cursor-pointer text-xs font-bold bg-nivarra-base px-3 py-2 rounded-xl border border-nivarra-border hover:border-nivarra-rose/50 select-none">
              <ImagePlus size={14} />
              <span>Add Photo</span>
              <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
            </label>
            <button 
              type="submit"
              disabled={!newPostContent.trim()}
              className="bg-[#5BAF97] hover:opacity-95 disabled:opacity-50 text-white font-bold text-xs px-6 py-2.5 rounded-full cursor-pointer transition-all border-none flex items-center gap-1.5"
            >
              <Send size={12} />
              <span>Post Anonymously</span>
            </button>
          </div>
        </form>
      </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Feed List */}
      <div className="space-y-4">
        {posts.map(post => (
          <CommunityPostCard 
            key={post.id} 
            post={post} 
            onClick={() => onPostClick(post)} 
          />
        ))}
      </div>

      {/* Infinite Scroll Loader Mock */}
      <div className="py-8 flex justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-nivarra-rose/20 border-t-nivarra-rose animate-spin" />
      </div>
    </div>
  );
};
