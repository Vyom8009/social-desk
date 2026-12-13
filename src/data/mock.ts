export type Platform = 'LinkedIn' | 'Instagram' | 'X' | 'YouTube Shorts';
export type PostStatus = 'Draft' | 'Needs approval' | 'Scheduled' | 'Posted';
export type Post = { id: number; title: string; text: string; platform: Platform; status: PostStatus; date: string; approved?: boolean };
export const platforms: Platform[] = ['LinkedIn', 'Instagram', 'X', 'YouTube Shorts'];
export const trends = [
  { id: 1, title: 'AI-powered design workflows', category: 'Technology', growth: '+248%', description: 'How AI copilots help creative teams ideate, prototype and ship.' },
  { id: 2, title: 'The future of product design systems', category: 'Design', growth: '+186%', description: 'Scalable tokens, governance and design-to-code collaboration.' },
  { id: 3, title: 'Building in public: creator journeys', category: 'Creator economy', growth: '+124%', description: 'Transparent lessons, experiments and launch stories.' },
  { id: 4, title: 'Short-form video storytelling', category: 'Social media', growth: '+92%', description: 'Hooks, narrative structures and visual pacing for vertical video.' }
];
export const initialPosts: Post[] = [
  { id: 101, title: 'AI is changing the design process', text: 'The best design teams are not replacing creativity with AI. They are giving creativity a faster starting point.', platform: 'LinkedIn', status: 'Needs approval', date: '2026-12-15' },
  { id: 102, title: 'Design systems that scale', text: 'A design system is more than a component library. It is a shared language between product, design and engineering.', platform: 'Instagram', status: 'Scheduled', date: '2026-12-16', approved: true },
  { id: 103, title: 'Build in public, learn in public', text: 'Small experiments. Honest notes. Consistent shipping. That is the compounding effect of building in public.', platform: 'X', status: 'Draft', date: '2026-12-17' }
];
export const accounts = [
  { name: 'LinkedIn', handle: '@vyomuxui', connected: true },
  { name: 'Instagram', handle: '@vyom.uxui', connected: true },
  { name: 'X', handle: '@vyomuxui', connected: false },
  { name: 'YouTube Shorts', handle: '@vyomdesign', connected: false }
];
