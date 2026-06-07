/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Heart, 
  Sparkles, 
  MessageSquare, 
  Send, 
  CheckCircle, 
  EyeOff, 
  User, 
  ArrowLeft, 
  Star,
  Quote
} from 'lucide-react';
import { dbStore } from '../lib/dbStore';
import { UserExperience } from '../types';

export function ShareExperiencePage() {
  const navigate = useNavigate();
  const [experiences, setExperiences] = useState<UserExperience[]>([]);
  const [category, setCategory] = useState<'story' | 'feedback' | 'suggestion'>('story');
  const [content, setContent] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [rating, setRating] = useState<number>(5);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setExperiences(dbStore.getExperiences());
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    dbStore.addExperience(category, content, isAnonymous, rating);
    setExperiences(dbStore.getExperiences());
    
    // Clear form
    setContent('');
    setIsAnonymous(false);
    setRating(5);
    setSubmitted(true);
    
    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  return (
    <div className="space-y-8 w-full pb-12 animate-fade-in text-nivarra-text-primary">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-nivarra-border dark:border-[#2C283A] pb-6">
        <div>
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center gap-1.5 text-xs font-semibold text-nivarra-text-secondary hover:text-nivarra-rose cursor-pointer mb-2 bg-transparent border-none outline-none py-1 px-0"
          >
            <ArrowLeft size={14} /> Back
          </button>
          <span className="text-xs uppercase tracking-widest text-[#C4789E] font-semibold bg-[#C4789E]/10 px-3 py-1 rounded-full">Support Circle</span>
          <h1 className="text-3xl font-bold mt-2 text-nivarra-text-primary tracking-tight">Share Your Experience</h1>
          <p className="text-sm text-nivarra-text-secondary leading-relaxed mt-1.5 max-w-2xl font-normal">
            Express your voice, share your personal menopause recovery story, or suggest ways we can make Nivarra better. We read every submission.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* SUBMISSION FORM PANEL (7 cols) */}
        <div className="lg:col-span-7 bg-nivarra-surface rounded-radius-lg border border-nivarra-border/50 shadow-card p-6 md:p-8 space-y-6">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-nivarra-text-primary">Your Safe Submission Portal</h2>
            <p className="text-xs text-nivarra-text-secondary">Select a submission focus, tell us your thoughts, and confirm if you want to publish anonymously.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* CATEGORY SELECTOR PILLS */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-nivarra-text-muted uppercase tracking-wider block">Submission Type</label>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'story', label: 'Share Recovery Story', color: 'text-nivarra-rose bg-nivarra-rose/5 border-nivarra-rose/20' },
                  { id: 'feedback', label: 'Submit App Feedback', color: 'text-nivarra-lavender bg-[#9B84C4]/5 border-[#9B84C4]/20' },
                  { id: 'suggestion', label: 'Propose Suggestion', color: 'text-nivarra-teal bg-[#6EC4A7]/5 border-[#6EC4A7]/20' }
                ].map((tab) => {
                  const active = category === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCategory(tab.id as any)}
                      className={`text-xs px-4 py-2.5 rounded-xl font-semibold border transition-all cursor-pointer ${
                        active 
                          ? 'border-nivarra-rose bg-nivarra-rose text-white shadow-xs' 
                          : 'bg-nivarra-base border-nivarra-border text-nivarra-text-secondary hover:bg-nivarra-surface'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RATING SLIDER / STARS - ONLY applicable for feedback or suggestions */}
            <div className="space-y-2">
              <label id="rating-label" className="text-xs font-bold text-nivarra-text-muted uppercase tracking-wider block">
                {category === 'story' ? 'Story Warmth/Inspiration' : 'Experience Rating'}
              </label>
              <div className="flex items-center gap-1.5 py-1">
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = rating >= star;
                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="cursor-pointer bg-transparent border-none p-0.5 outline-none transition-transform hover:scale-115 text-gold-500 rounded-sm"
                    >
                      {category === 'story' ? (
                        <Heart 
                          size={24} 
                          className={`transition-colors ${
                            active ? 'fill-nivarra-rose text-nivarra-rose' : 'text-nivarra-border'
                          }`}
                        />
                      ) : (
                        <Star 
                          size={24} 
                          className={`transition-colors ${
                            active ? 'fill-[#E8A94A] text-[#E8A94A]' : 'text-nivarra-border'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
                <span className="text-xs font-semibold text-nivarra-text-secondary pl-2">
                  {rating} / 5 Quality Rating
                </span>
              </div>
            </div>

            {/* CONTENT AREA */}
            <div className="space-y-2">
              <label htmlFor="experience-textarea" className="text-xs font-bold text-nivarra-text-muted uppercase tracking-wider block">Write Your Thoughts</label>
              <textarea
                id="experience-textarea"
                rows={5}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={
                  category === 'story'
                    ? 'Help sisterhood circle by telling how you navigated hot flashes, hormonal transitions, or daily healing rituals...'
                    : 'What parts of Nivarra did you enjoy? What could we expand or adjust?'
                }
                className="w-full bg-nivarra-base border border-nivarra-border rounded-xl px-4 py-3 text-xs font-semibold text-nivarra-text-primary focus:border-nivarra-rose outline-none transition-colors leading-relaxed"
                required
              />
            </div>

            {/* ANONYMITY TOGGLE */}
            <div className="flex items-center justify-between p-4 bg-nivarra-base border border-nivarra-border rounded-xl">
              <div className="space-y-0.5 max-w-sm">
                <span className="text-xs font-bold text-nivarra-text-primary flex items-center gap-1.5">
                  <EyeOff size={14} className="text-nivarra-text-muted" /> Share Anonymously
                </span>
                <p className="text-[10px] text-nivarra-text-secondary font-normal">
                  Your story will be shared publicly showing 'Anonymous Sister' as the author to protect your privacy.
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer select-none">
                <input 
                  type="checkbox" 
                  id="anonymous-toggle-input"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="sr-only peer" 
                />
                <div className="w-9 h-5 bg-nivarra-border rounded-full peer peer-checked:bg-nivarra-rose after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:h-4 after:w-4 after:rounded-full after:transition-all peer-checked:after:translate-x-full" />
              </label>
            </div>

            {/* SUBMIT ACTIONS */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                id="submit-experience-btn"
                className="bg-nivarra-rose hover:opacity-95 text-white text-xs font-bold px-6 py-3 rounded-xl cursor-pointer border-none transition-all shadow-xs flex items-center gap-1.5 justify-center h-11 flex-1"
              >
                <Send size={13} />
                <span>Submit to Nivarra</span>
              </button>
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="bg-transparent hover:bg-nivarra-surface text-nivarra-text-secondary text-xs font-bold px-6 py-3 rounded-xl cursor-pointer border border-nivarra-border transition-all h-11"
              >
                Cancel
              </button>
            </div>

            {/* SUBMITTED SUCCESS TOAST */}
            {submitted && (
              <div className="p-4 bg-nivarra-teal/10 border border-nivarra-teal/30 text-nivarra-teal rounded-xl text-xs font-semibold flex items-center gap-2 animate-fade-in">
                <CheckCircle size={16} />
                <span>Thank you. Your experience has been saved in Nivarra local storage cache!</span>
              </div>
            )}
          </form>
        </div>

        {/* COMPASSIONATE VIEWPORT PORTAL (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#C4789E]/5 border border-[#C4789E]/20 rounded-radius-lg p-5 space-y-3.5">
            <div className="flex items-center gap-2 text-[#C4789E]">
              <Sparkles size={16} />
              <span className="text-xs uppercase tracking-widest font-bold">SUPPORTIVE SANCTUARY</span>
            </div>
            <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">
              Every story, feedback, and concern is fully processed to improve our Satvik recipes, physical tracking tools, medical education, and community forums. We stay together.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold text-nivarra-text-muted uppercase tracking-wider block">Recent Submissions ({experiences.length})</h3>
            
            {experiences.length === 0 ? (
              <div className="p-8 border border-dashed border-nivarra-border rounded-xl text-center text-xs text-nivarra-text-secondary font-normal">
                No stories shared yet. Be the first to share!
              </div>
            ) : (
              <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1 scrollbar-thin">
                {experiences.map((exp) => (
                  <div 
                    key={exp.id} 
                    className="p-4 bg-nivarra-base border border-nivarra-border rounded-xl shadow-xs space-y-2.5 hover:border-nivarra-rose/20 transition-all"
                  >
                    <div className="flex justify-between items-center text-[10px] font-bold text-nivarra-text-muted uppercase tracking-wider">
                      <span className="flex items-center gap-1">
                        {exp.is_anonymous ? <EyeOff size={11} /> : <User size={11} />}
                        {exp.is_anonymous ? 'Anonymous Sister' : exp.user_display_name}
                      </span>
                      <span className={`px-2 py-0.5 rounded ${
                        exp.category === 'story' 
                          ? 'bg-nivarra-rose/10 text-nivarra-rose' 
                          : exp.category === 'feedback' 
                          ? 'bg-[#9B84C4]/10 text-[#9B84C4]'
                          : 'bg-[#6EC4A7]/10 text-[#5BAF97]'
                      }`}>
                        {exp.category}
                      </span>
                    </div>

                    <p className="text-xs text-nivarra-text-secondary font-normal italic leading-relaxed flex gap-1 relative pl-4">
                      <span className="absolute left-0 top-0 text-nivarra-rose/50 font-serif text-lg leading-none">“</span>
                      {exp.content}
                    </p>

                    <div className="flex justify-between items-center text-[10px] text-nivarra-text-muted pl-4">
                      <span>{new Date(exp.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: exp.rating || 5 }).map((_, i) => (
                          <Heart key={i} size={8} className="fill-nivarra-rose text-nivarra-rose" />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
