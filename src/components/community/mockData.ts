export interface User {
  id: string;
  name: string;
  avatarId: number;
  isExpert?: boolean;
  score: number;
  badges: string[];
}

export interface Comment {
  id: string;
  postId: string;
  author: User;
  content: string;
  upvotes: number;
  createdAt: string;
  isHelpful?: boolean;
  replies: Comment[];
}

export interface Post {
  id: string;
  circleId: string;
  author: User;
  title: string;
  content: string;
  imageUrl?: string;
  tags: string[];
  upvotes: number;
  replyCount: number;
  viewCount: number;
  createdAt: string;
  isSaved?: boolean;
  comments: Comment[];
}

export interface Circle {
  id: string;
  name: string;
  memberCount: number;
  onlineCount: number;
  isPremium?: boolean;
}

const mockUsers: Record<string, User> = {
  user1: { id: 'user1', name: 'Anonymous Sister #2481', avatarId: 1, score: 120, badges: ['🌸 Supportive Sister'] },
  user2: { id: 'user2', name: 'Anonymous Sister #1902', avatarId: 2, score: 340, badges: ['🌿 Wellness Guide'] },
  user3: { id: 'user3', name: 'Anonymous Sister #556', avatarId: 3, score: 85, badges: [] },
  user4: { id: 'user4', name: 'Anonymous Sister #3812', avatarId: 5, score: 45, badges: [] },
  user5: { id: 'user5', name: 'Anonymous Sister #992', avatarId: 6, score: 920, badges: ['⭐ Super Contributor'] },
  expert1: { id: 'expert1', name: 'Dr. Ananya (Verified)', avatarId: 4, isExpert: true, score: 1500, badges: ['✨ Community Mentor', '💎 Trusted Contributor'] },
};

export const MOCK_CIRCLES: Circle[] = [
  { id: 'c1', name: 'Cooling Oasis', memberCount: 2341, onlineCount: 145 },
  { id: 'c2', name: 'Sleep Sanctuary', memberCount: 1892, onlineCount: 89 },
  { id: 'c3', name: 'Emotional Wellness', memberCount: 3421, onlineCount: 210 },
  { id: 'c4', name: 'Nutrition & Hormones', memberCount: 4521, onlineCount: 312 },
  { id: 'c5', name: 'Fitness & Recovery', memberCount: 1254, onlineCount: 45 },
  { id: 'c6', name: 'Success Stories', memberCount: 890, onlineCount: 12 },
  { id: 'c7', name: 'Ask the Specialists', memberCount: 560, onlineCount: 34, isPremium: true },
];

export const TRENDING_TOPICS = [
  { id: 't1', title: 'Best Yoga Poses', postCount: 124 },
  { id: 't2', title: 'Managing Brain Fog', postCount: 89 },
  { id: 't3', title: 'Weight Changes', postCount: 256 },
  { id: 't4', title: 'Success Stories', postCount: 45 },
];

export const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    circleId: 'c1',
    author: mockUsers.user1,
    title: 'Has anyone found relief for nighttime hot flashes?',
    content: "I've tried adjusting room temperature and hydration but still wake up multiple times drenched in sweat. It's really affecting my sleep quality and my mood the next day. Any herbal teas or specific bedtime routines that have actually worked for you?",
    tags: ['Hot Flashes', 'Sleep Support'],
    upvotes: 125,
    replyCount: 34,
    viewCount: 1042,
    createdAt: '2h ago',
    comments: [
      {
        id: 'c1_1',
        postId: 'p1',
        author: mockUsers.user2,
        content: 'I started magnesium glycinate before bed and noticed a huge improvement. Also, try keeping a frozen water bottle near your feet!',
        upvotes: 84,
        createdAt: '1h ago',
        isHelpful: true,
        replies: []
      }
    ]
  },
  {
    id: 'p2',
    circleId: 'c4',
    author: mockUsers.user2,
    title: 'My favorite cooling smoothie recipe',
    content: "I've been dealing with intense heat waves during the day. I started making this green smoothie with cucumber, mint, spinach, and coconut water. It really helps bring my body temperature down from the inside out! Highly recommend giving it a try.",
    imageUrl: 'https://images.unsplash.com/photo-1615478503562-b2d5e0d07584?q=80&w=600&auto=format&fit=crop',
    tags: ['Nutrition', 'Cooling Foods', 'Recipes'],
    upvotes: 89,
    replyCount: 12,
    viewCount: 532,
    createdAt: '5h ago',
    comments: []
  },
  {
    id: 'p3',
    circleId: 'c2',
    author: mockUsers.user4,
    title: 'Waking up at 3 AM every single night',
    content: "Like clockwork, I am awake at 3 AM. I can't fall back asleep until right before my alarm goes off. Melatonin gives me weird dreams. What else can I try to stay asleep?",
    tags: ['Insomnia', 'Sleep Support'],
    upvotes: 210,
    replyCount: 45,
    viewCount: 1200,
    createdAt: '1d ago',
    comments: []
  },
  {
    id: 'p4',
    circleId: 'c5',
    author: mockUsers.user5,
    title: 'Gentle morning stretches for joint stiffness',
    content: "My knees and hips have been so stiff lately. My physiotherapist recommended this 10-minute morning flow, and it's been a game changer. Wanted to share my setup with you all!",
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop',
    tags: ['Joint Pain', 'Movement', 'Morning Routine'],
    upvotes: 342,
    replyCount: 28,
    viewCount: 1540,
    createdAt: '1d ago',
    isSaved: true,
    comments: []
  },
  {
    id: 'p5',
    circleId: 'c3',
    author: mockUsers.user3,
    title: 'Dealing with sudden mood swings',
    content: "One minute I am completely fine, and the next I feel an overwhelming sense of anger or sadness. It's confusing for me and my family. Does it get better? How do you cope in the moment?",
    tags: ['Mental Health', 'Mood Swings'],
    upvotes: 156,
    replyCount: 62,
    viewCount: 980,
    createdAt: '2d ago',
    comments: []
  },
  {
    id: 'p6',
    circleId: 'c4',
    author: mockUsers.user1,
    title: 'Started Seed Cycling today!',
    content: "Just bought my pumpkin and flax seeds to start the first phase of seed cycling. I put them in these cute little jars. Fingers crossed this helps with hormone balancing!",
    imageUrl: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=600&auto=format&fit=crop',
    tags: ['Seed Cycling', 'Hormones', 'Nutrition'],
    upvotes: 112,
    replyCount: 15,
    viewCount: 420,
    createdAt: '2d ago',
    comments: []
  },
  {
    id: 'p7',
    circleId: 'c7',
    author: mockUsers.user2,
    title: 'What should I ask my doctor at my first menopause consultation?',
    content: "I finally booked an appointment with a specialist for next week. I want to make the most of my 30 minutes. What are the most important questions I should ask?",
    tags: ['Doctor Visit', 'Advice'],
    upvotes: 275,
    replyCount: 88,
    viewCount: 2100,
    createdAt: '3d ago',
    comments: []
  },
  {
    id: 'p8',
    circleId: 'c6',
    author: mockUsers.expert1,
    title: 'Success Story: Finding your new normal',
    content: "Just a reminder from your community mentor that the transition phase DOES end. It took me three years to figure out my triggers and routine, but I feel more empowered and energetic now than I did in my 30s. Don't give up!",
    tags: ['Motivation', 'Success Stories'],
    upvotes: 540,
    replyCount: 112,
    viewCount: 3500,
    createdAt: '4d ago',
    comments: []
  },
  {
    id: 'p9',
    circleId: 'c1',
    author: mockUsers.user5,
    title: 'Breathable bedding recommendations',
    content: "I just invested in some bamboo sheets and it has made a huge difference for my night sweats. They are so cool to the touch. Here is a picture of my new setup.",
    imageUrl: 'https://images.unsplash.com/photo-1522771731475-b9b5f54117b4?q=80&w=600&auto=format&fit=crop',
    tags: ['Night Sweats', 'Sleep Support', 'Products'],
    upvotes: 95,
    replyCount: 22,
    viewCount: 610,
    createdAt: '4d ago',
    comments: []
  },
  {
    id: 'p10',
    circleId: 'c3',
    author: mockUsers.user4,
    title: 'Brain fog is affecting my work',
    content: "I keep forgetting words mid-sentence during meetings. It's so embarrassing. My manager noticed it today. Has anyone tried any supplements like Lion's Mane or Ginkgo Biloba for cognitive support?",
    tags: ['Brain Fog', 'Workplace', 'Supplements'],
    upvotes: 188,
    replyCount: 54,
    viewCount: 1320,
    createdAt: '5d ago',
    comments: []
  }
];
