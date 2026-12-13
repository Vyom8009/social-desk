'use client';

import { useMemo, useState } from 'react';
import { accounts, initialPosts, platforms, trends, type Platform, type Post, type PostStatus } from '../data/mock';
import { generateDrafts, researchTrends } from '../lib/ai';

type Section = 'Overview' | 'Research' | 'Composer' | 'Calendar' | 'Analytics' | 'Connections';
const sections: Section[] = ['Overview', 'Research', 'Composer', 'Calendar', 'Analytics', 'Connections'];

export default function Home() {
  const [section, setSection] = useState<Section>('Overview');
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [connected, setConnected] = useState(accounts.map((account) => account.connected));
  const [topic, setTopic] = useState('AI-powered design workflows');
  const [query, setQuery] = useState('');
  const [drafts, setDrafts] = useState<Awaited<ReturnType<typeof generateDrafts>>>([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [modal, setModal] = useState<number | null>(null);
  const [researchResults, setResearchResults] = useState(trends);
  const [search, setSearch] = useState('');
  const visiblePosts = useMemo(() => posts.filter((post) => `${post.title} ${post.platform} ${post.status}`.toLowerCase().includes(search.toLowerCase())), [posts, search]);

  const inform = (message: string) => { setNotice(message); window.setTimeout(() => setNotice(''), 2800); };
  const runResearch = async () => { setBusy(true); try { setResearchResults(await researchTrends(query)); } finally { setBusy(false); } };
  const createDrafts = async () => { setBusy(true); try { setDrafts(await generateDrafts(topic)); } finally { setBusy(false); } };
  const addDraft = (draft: (typeof drafts)[number]) => {
    setPosts((current) => [{ ...draft, status: 'Needs approval', date: '2026-12-20', approved: false }, ...current]);
    inform('Draft added. Approve it before scheduling.');
  };
  const updateStatus = (id: number, status: PostStatus) => setPosts((current) => current.map((post) => post.id === id ? { ...post, status, approved: status === 'Scheduled' ? true : post.approved } : post));
  const approve = (id: number) => setPosts((current) => current.map((post) => post.id === id ? { ...post, approved: true } : post));

  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark">✦</span> social<span className="brand-accent">desk</span></div>
      <div className="workspace"><b>Vyom UxUi</b><small>Design Studio</small></div>
      <button className="primary full" onClick={() => setSection('Composer')}>＋ Create post</button>
      <p className="nav-label">WORKSPACE</p>
      <nav>{sections.map((item) => <button key={item} className={section === item ? 'nav active' : 'nav'} onClick={() => setSection(item)}>{item}</button>)}</nav>
      <div className="sidebar-foot">Make every post count<small>Your creative workspace</small></div>
    </aside>
    <main className="main">
      <header className="topbar"><span>Social Desk / <b>{section}</b></span><span className="avatar">V</span></header>
      <div className="content">
        <div className="eyebrow">WORKSPACE / {section.toUpperCase()}</div>
        <div className="heading"><div><h1>{section === 'Overview' ? 'Good morning, Vikram 👋' : section}</h1><p>Research trends, create content and plan your social presence.</p></div><button className="primary" onClick={() => setSection('Composer')}>＋ Create post</button></div>

        {section === 'Overview' && <>
          <section className="hero"><small>✦ YOUR CREATOR PULSE</small><h2>Make something worth <em>stopping for.</em></h2><p>Your next great post starts with a good insight. Let’s make it happen.</p><button className="secondary" onClick={() => setSection('Research')}>Explore trending topics →</button></section>
          <div className="metrics">{[['Total impressions','48.2K','+18.6%'],['Engagement rate','6.8%','+1.2%'],['New followers','+1,284','+12.4%'],['Posts published','32','+8.3%']].map(([label,value,change]) => <article className="panel metric" key={label}><small>{label}</small><strong>{value}</strong><span>↗ {change} vs last month</span></article>)}</div>
          <h2 className="section-title">Upcoming content</h2><PostList posts={visiblePosts.slice(0, 4)} onStatus={updateStatus} onApprove={approve} />
        </>}

        {section === 'Research' && <section className="panel"><h2>Discover what’s trending</h2><p>Explore sample topics relevant to your creative audience.</p><div className="inline-form"><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search trends..." /><button className="primary" onClick={runResearch} disabled={busy}>{busy ? 'Researching…' : '✦ Research'}</button></div><div className="trend-grid">{researchResults.map((trend) => <article className="trend panel" key={trend.id}><span className="pill">{trend.category}</span><h3>{trend.title}</h3><p>{trend.description}</p><b>{trend.growth} interest</b><button className="text-button" onClick={() => { setTopic(trend.title); setSection('Composer'); }}>Create content →</button></article>)}</div>{researchResults.length === 0 && <p>No sample trends match that search. Try another keyword.</p>}</section>}

        {section === 'Composer' && <div className="composer"><section className="panel"><h2>AI post composer</h2><p>Generate sample copy for each social platform.</p><label>What would you like to post about?</label><textarea value={topic} onChange={(event) => setTopic(event.target.value)} rows={4} /><button className="primary" onClick={createDrafts} disabled={busy}>{busy ? 'Generating…' : '✦ Generate platform drafts'}</button><p className="hint">Drafts are simulated locally; no external AI service is called.</p></section><section><h2 className="section-title">Generated drafts</h2>{drafts.length === 0 ? <div className="empty panel">Your generated drafts will appear here.</div> : drafts.map((draft) => <article className="panel draft" key={draft.id}><span className="pill">{draft.platform}</span><h3>{draft.title}</h3><p>{draft.text}</p><button className="secondary" onClick={() => addDraft(draft)}>＋ Add to content queue</button></article>)}</section></div>}

        {section === 'Calendar' && <section className="panel"><h2>Content calendar</h2><p>Sample schedule for your upcoming posts.</p><PostList posts={visiblePosts} onStatus={updateStatus} onApprove={approve} /></section>}

        {section === 'Analytics' && <div className="metrics">{[['Impressions','48.2K'],['Engagement','6.8%'],['Followers gained','1,284'],['Published posts','32']].map(([label,value]) => <article className="panel metric" key={label}><small>{label}</small><strong>{value}</strong><span>Sample analytics data</span></article>)}</div>}

        {section === 'Connections' && <section className="panel"><h2>Connected accounts</h2><p>Demo connections only. No real sign-in or credentials are requested.</p><div className="account-grid">{accounts.map((account,index) => <article className="panel account" key={account.name}><h3>{account.name}</h3><p>{account.handle}</p><span className="pill">{connected[index] ? 'Connected (sample)' : 'Not connected'}</span><button className="secondary" onClick={() => setModal(index)}>{connected[index] ? 'View demo account' : 'Connect demo account'}</button></article>)}</div></section>}
      </div>
    </main>
    {modal !== null && <div className="backdrop" role="presentation" onClick={() => setModal(null)}><section className="modal panel" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(event) => event.stopPropagation()}><button className="close" onClick={() => setModal(null)}>×</button><h2 id="modal-title">{accounts[modal].name} demo connection</h2><p>This is a sample sign-in flow. Never enter a real password here.</p><p className="sample">Account: {accounts[modal].handle}</p><button className="primary full" onClick={() => { setConnected((current) => current.map((value,index) => index === modal ? !value : value)); setModal(null); inform('Demo connection updated.'); }}>Confirm sample connection</button></section></div>}
    {notice && <div className="toast" role="status">✓ {notice}</div>}
  </div>;
}

function PostList({ posts, onStatus, onApprove }: { posts: Post[]; onStatus: (id: number, status: PostStatus) => void; onApprove: (id: number) => void }) {
  return <div className="post-list">{posts.map((post) => <article className="panel post" key={post.id}><div className="post-top"><span className="pill">{post.platform}</span><span className={`status ${post.status.toLowerCase().replaceAll(' ', '-')}`}>{post.status}</span></div><h3>{post.title}</h3><p>{post.text}</p><small>{post.date}</small><div className="post-actions">{(post.status === 'Draft' || post.status === 'Needs approval') && !post.approved && <button className="secondary" onClick={() => onApprove(post.id)}>Approve</button>}{(post.status === 'Draft' || post.status === 'Needs approval') && <button className="primary" disabled={!post.approved} onClick={() => onStatus(post.id, 'Scheduled')}>Schedule</button>}</div></article>)}</div>;
}
