'use client';

import React from 'react';
import { Sidebar, BottomNav, FAB, PostBar, OpinionCard } from '../components';

// Dummy data for posts
const dummyPosts = [
  {
    id: '1',
    author: {
      name: 'Alex Thompson',
      username: 'alexthompson',
      verified: true,
    },
    content: 'Bitcoin will hit $150k by end of 2026. The institutional adoption is just getting started, and with the halving effect kicking in, we\'re looking at a massive supply squeeze.',
    stake: 500,
    timestamp: '2h',
    stats: {
      agrees: 1243,
      disagrees: 342,
      reposts: 89,
      shares: 156,
      comments: 67,
    },
    isAiGenerated: false,
  },
  {
    id: '2',
    author: {
      name: 'Sarah Chen',
      username: 'sarahchen_ai',
      verified: true,
    },
    content: 'AI will NOT replace software engineers in the next 5 years. It will augment them. The complexity of real-world systems requires human judgment that current AI simply cannot replicate.',
    stake: 250,
    timestamp: '4h',
    stats: {
      agrees: 3421,
      disagrees: 1892,
      reposts: 432,
      shares: 289,
      comments: 234,
    },
    isAiGenerated: true,
  },
  {
    id: '3',
    author: {
      name: 'Marcus Johnson',
      username: 'marcusj',
    },
    content: 'The next big tech company will come from Africa. The talent pool is massive, costs are low, and mobile-first innovation is already happening there at scale.',
    media: [
      {
        url: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=600',
        type: 'image' as const,
      },
    ],
    stake: 100,
    timestamp: '6h',
    stats: {
      agrees: 892,
      disagrees: 234,
      reposts: 67,
      shares: 45,
      comments: 89,
    },
    isAiGenerated: false,
  },
  {
    id: '4',
    author: {
      name: 'Emily Roberts',
      username: 'emilyr',
      verified: true,
    },
    content: 'Remote work is here to stay. Companies forcing RTO will lose their best talent to competitors who understand that productivity isn\'t measured by seat time.',
    stake: 75,
    timestamp: '8h',
    stats: {
      agrees: 5621,
      disagrees: 1234,
      reposts: 892,
      shares: 567,
      comments: 445,
    },
    isAiGenerated: false,
  },
];

const Home = () => {
  const handlePostOpinion = () => {
    console.log('Open post opinion modal');
  };

  const handlePost = (data: { content: string; ipoAmount: string; media: { file: File; preview: string; type: string }[] }) => {
    console.log('New opinion posted:', data);
  };

  return (
    <div className="w-full min-h-screen bg-black">
      <div className="flex justify-center">
        <Sidebar walletBalance="125.50" />

        <main className="flex-1 max-w-[600px] min-h-screen border-r border-[#2F3336]">
          <nav className="sticky top-0 w-full h-[53px] bg-black/80 backdrop-blur-md border-b border-[#2F3336] flex items-center px-4 z-30">
            <h2 className="text-xl font-bold text-white">Feed</h2>
          </nav>

          {/* Post Bar */}
          <PostBar onPost={handlePost} />

          {/* Feed */}
          <div className="pb-20 md:pb-4">
            {dummyPosts.map((post) => (
              <OpinionCard
                key={post.id}
                {...post}
                onAgree={(id) => console.log('Agreed with:', id)}
                onDisagree={(id) => console.log('Disagreed with:', id)}
                onRepost={(id) => console.log('Reposted:', id)}
                onShare={(id) => console.log('Shared:', id)}
                onComment={(id) => console.log('Comment on:', id)}
              />
            ))}
          </div>
        </main>

        {/* Right Sidebar - Desktop only (for trends, suggestions, etc.) */}
        <aside className="hidden lg:block w-[350px] min-h-screen p-4">
          <div className="sticky top-4">
            {/* Search Bar */}
            <div className="mb-4">
              <input
                type="text"
                placeholder="Search Cloute"
                className="w-full px-4 py-3 bg-[#202327] rounded-full text-white placeholder-[#71767B] border border-transparent focus:border-[#8B5CF6] focus:bg-black outline-none transition-colors"
              />
            </div>

            {/* Trending Section */}
            <div className="bg-[#16181C] rounded-2xl p-4">
              <h3 className="text-xl font-bold text-white mb-4">Trending Opinions</h3>
              <div className="text-[#71767B] text-sm">
                <p>Trending markets will appear here</p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Mobile Bottom Navigation */}
      <BottomNav />

      {/* Mobile FAB */}
      <FAB onClick={handlePostOpinion} />
    </div>
  );
};

export default Home;