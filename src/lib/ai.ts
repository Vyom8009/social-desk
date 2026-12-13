import { platforms, trends, type Platform } from '../data/mock';

export async function researchTrends(topic = '') {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const query = topic.trim().toLowerCase();
  return trends.filter((trend) => !query || `${trend.title} ${trend.category} ${trend.description}`.toLowerCase().includes(query));
}

export async function generateDrafts(topic: string) {
  await new Promise((resolve) => setTimeout(resolve, 350));
  const subject = topic.trim() || 'AI-powered design workflows';
  const copy: Record<Platform, string> = {
    LinkedIn: `${subject} is changing how we approach creative work. The opportunity is not to automate thinking — it is to make more room for it. What has worked for you?`,
    Instagram: `A fresh perspective on ${subject} ✨ Better ideas start with curiosity. Save this for your next creative session. #Design #CreativeProcess`,
    X: `${subject} isn't about doing more for the sake of it. It's about making space for better work. Start small. Test often.`,
    'YouTube Shorts': `[0–2s] The one thing changing ${subject}. [2–8s] Show the old workflow, then the new approach. [8–15s] Share one practical takeaway.`
  };
  return platforms.map((platform, index) => ({ id: Date.now() + index, platform, title: `${subject} — ${platform} edition`, text: copy[platform] }));
}

export async function generateImage(prompt: string) {
  await new Promise((resolve) => setTimeout(resolve, 250));
  return { prompt, src: `https://placehold.co/960x540/eef2ff/4f46e5?text=${encodeURIComponent('AI Visual Preview')}` };
}
