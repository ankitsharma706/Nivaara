import React, { useState } from 'react';
import { CommunityHero } from './CommunityHero';
import { CommunitySidebar } from './CommunitySidebar';
import { PostFeed } from './PostFeed';
import { PostDetailPage } from './PostDetailPage';
import { CreatePostModal } from './CreatePostModal';
import { Post } from './mockData';
import { PlusCircle } from 'lucide-react';

interface CommunityPlatformProps {
  isCreateFormOpen: boolean;
}

export const CommunityPlatform: React.FC<CommunityPlatformProps> = ({ isCreateFormOpen }) => {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  

  return (
    <div className="space-y-6 animate-fade-in relative">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Main Content Area (8 cols) */}
        <div className="lg:col-span-8">
          {selectedPost ? (
            <PostDetailPage 
              post={selectedPost} 
              onBack={() => setSelectedPost(null)} 
            />
          ) : (
            <PostFeed isCreateFormOpen={isCreateFormOpen} onPostClick={setSelectedPost} />
          )}
        </div>

        {/* Sidebar Area (4 cols) */}
        <div className="lg:col-span-4 hidden lg:block sticky top-6">
          <CommunitySidebar />
        </div>
      </div>

      {/* Removed Modals */}
    </div>
  );
};
