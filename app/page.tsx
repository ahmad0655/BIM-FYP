'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import { SpeckleViewer } from '@/components/viewer/SpeckleViewer';
import { SPECKLE_CONFIG } from '@/lib/speckle-config';

const navItems = ['Overview', 'Model', 'Videos'];

const groupMembers = [
  {
    name: 'Ahmad Nadeem',
    workDivision: '4D & 5D Dynamic Scheduling, VR Integration',
    id: 'FA22-CVE-065',
    linkedIn: 'https://www.linkedin.com/in/ahmad065',
  },
  {
    name: 'Mohammad Asad',
    workDivision: 'BIM Modeling',
    id: 'FA22-CVE-034',
    linkedIn: 'https://www.linkedin.com/in/asad-mohammad-3a0849274',
  },
  {
    name: 'Muhammad Ali',
    workDivision: 'Project Planning',
    id: 'FA22-CVE-003',
    linkedIn: 'https://www.linkedin.com/in/muhammad-ali-4764b3380',
  },
];

const modelViews = [
  {
    id: 'speckle',
    label: 'Live Speckle Model',
    eyebrow: 'Interactive BIM viewer',
    title: 'Live project model',
    description: 'Speckle integration viewport',
    type: 'speckle',
  },
  {
    id: 'architectural',
    label: 'Architectural Model',
    eyebrow: 'Render 01',
    title: 'Architectural model render',
    description: 'Architectural massing, envelope, and visual composition',
    type: 'image',
    src: '/renders/ARCHITECTURAL MODEL RENDER 01.png',
  },
  {
    id: 'plumbing',
    label: 'Plumbing Model',
    eyebrow: 'Render 01',
    title: 'Plumbing model render',
    description: 'Plumbing system routing and service coordination',
    type: 'image',
    src: '/renders/PLUMBING MODEL RENDER 01.png',
  },
  {
    id: 'structural-rebar',
    label: 'Structural Rebar Model',
    eyebrow: 'Render 01',
    title: 'Structural rebar model render',
    description: 'Reinforcement detailing and structural coordination',
    type: 'image',
    src: '/renders/STRUCTURAL REBAR MODEL RENDER 01.png',
  },
  {
    id: 'structural-without-rebar',
    label: 'Structural Without Rebar',
    eyebrow: 'Render 01',
    title: 'Structural model render without rebar',
    description: 'Primary structural frame view without reinforcement overlay',
    type: 'image',
    src: '/renders/STRUCTURAL WITHOUT REBAR MODEL RENDER 01.png',
  },
] as const;

type ModelViewId = (typeof modelViews)[number]['id'];

const videoViews = [
  {
    id: 'navisworks',
    label: '4D & 5D Simulation',
    eyebrow: 'Navisworks sequence',
    title: '4D-5D Navisworks simulation',
    description: 'Demonstrates time and cost-linked construction sequencing for the final year defense.',
    embedUrl: 'https://www.youtube.com/embed/uJtUTOY-j64',
    platform: 'YouTube',
  },
  {
    id: 'vr',
    label: 'VR Walkthrough',
    eyebrow: 'Immersive review',
    title: 'Virtual reality walkthrough',
    description: 'Shows how the BIM model is experienced through virtual reality for spatial review.',
    embedUrl: 'https://www.youtube.com/embed/olCzzZeanxY',
    platform: 'YouTube',
  },
  {
    id: 'group-clip',
    label: 'Group 15 Clip',
    eyebrow: 'Presentation video',
    title: 'Group 15 presentation clip',
    description: 'Summarizes the project workflow, team contribution, and final defense demonstration.',
    embedUrl: 'https://www.youtube.com/embed/hDQN06eTiSw',
    platform: 'YouTube',
  },
] as const;

type VideoViewId = (typeof videoViews)[number]['id'];

export default function Home() {
  const [activeViewId, setActiveViewId] = useState<ModelViewId>('speckle');
  const [activeVideoId, setActiveVideoId] = useState<VideoViewId>('navisworks');
  const [mountedVideoIds, setMountedVideoIds] = useState<VideoViewId[]>(['navisworks']);
  const activeView = modelViews.find((view) => view.id === activeViewId) ?? modelViews[0];
  const activeVideo = videoViews.find((video) => video.id === activeVideoId) ?? videoViews[0];

  function selectVideo(videoId: VideoViewId) {
    setActiveVideoId(videoId);
    setMountedVideoIds((current) => (current.includes(videoId) ? current : [...current, videoId]));
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 lg:px-8">
          <a href="#overview" className="flex items-center gap-3 text-foreground hover:text-foreground">
            <span className="relative h-12 w-12 overflow-hidden rounded-md border border-border bg-white">
              <Image
                src="/logo.jpeg"
                alt="FYDP-FA22 logo"
                fill
                sizes="48px"
                className="object-cover"
                priority
              />
            </span>
            <span>
              <span className="block text-sm font-semibold leading-4">FYDP-FA22</span>
              <span className="block text-xs text-muted">Group 15</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 rounded-md border border-border bg-muted-surface p-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="rounded px-3 py-2 text-sm font-medium text-muted hover:bg-white hover:text-foreground hover:no-underline"
              >
                {item}
              </a>
            ))}
          </nav>

          <a
            href="#model"
            className="inline-flex min-w-[190px] items-center justify-center rounded-md bg-brand px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-foreground hover:text-white hover:no-underline"
          >
            Open Combined model
          </a>
        </div>
      </header>

      <section id="overview" className="mx-auto max-w-[1440px] px-5 py-8 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="grid gap-6 xl:grid-cols-[minmax(0,60fr)_minmax(520px,40fr)]"
        >
          <div className="rounded-lg border border-border bg-white p-5 shadow-sm lg:p-7">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-brand">
              Final year Defense Project 
            </p>
            <h1 className="max-w-4xl text-4xl font-semibold leading-[1.05] text-foreground md:text-6xl">
              &quot;Integration of 4D and 5D BIM for Construction Visualization Through Virtual Reality.&quot;
            </h1>
          </div>

          <aside className="rounded-lg border border-border bg-white p-5 shadow-sm lg:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="mb-1 text-sm font-semibold text-foreground">Group members</p>
                <p className="text-sm text-muted">Project roles and registration IDs</p>
              </div>
              <span className="rounded-md border border-border px-3 py-1 text-sm font-medium text-muted">FYP</span>
            </div>
            <div className="overflow-hidden rounded-md border border-border">
              <table className="w-full text-left text-sm">
                <thead className="bg-muted-surface text-xs uppercase tracking-[0.08em] text-muted">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Name</th>
                    <th className="px-4 py-3 font-semibold">Work Division</th>
                    <th className="px-4 py-3 font-semibold">ID</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border bg-white">
                  {groupMembers.map((member) => (
                    <tr key={member.id}>
                      <td className="px-4 py-4 font-medium text-foreground">{member.name}</td>
                      <td className="px-4 py-4 text-muted">{member.workDivision}</td>
                      <td className="px-4 py-4 font-mono text-muted">
                        <a
                          href={member.linkedIn}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-sm hover:text-brand"
                          aria-label={`${member.name} LinkedIn profile`}
                        >
                          <span>{member.id}</span>
                          <span
                            aria-hidden="true"
                            className="grid h-5 w-5 shrink-0 place-items-center rounded bg-[#0a66c2] text-[10px] font-bold leading-none text-white"
                          >
                            in
                          </span>
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </aside>
        </motion.div>
      </section>

      <section id="model" className="mx-auto grid max-w-[1440px] gap-6 px-5 pb-8 lg:grid-cols-[320px_minmax(0,1fr)] lg:px-8">
        <aside className="rounded-lg border border-border bg-white p-5 shadow-sm">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.12em] text-brand">Model views</p>
          <h2 className="mb-4 text-2xl font-semibold text-foreground">Viewer tabs</h2>
          <p className="mb-6 text-sm leading-6 text-muted">
            Switch between the interactive Speckle model and prepared project renders for the defense presentation.
          </p>

          <div className="space-y-2" role="tablist" aria-label="Model and render views">
            {modelViews.map((view) => (
              <motion.button
                key={view.id}
                type="button"
                role="tab"
                aria-selected={activeViewId === view.id}
                onClick={() => setActiveViewId(view.id)}
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.99 }}
                className={`relative w-full overflow-hidden rounded-md border px-3 py-3 text-left transition ${
                  activeViewId === view.id
                    ? 'border-brand bg-brand-soft text-foreground shadow-sm'
                    : 'border-border bg-muted-surface text-muted hover:border-brand/40 hover:bg-white hover:text-foreground'
                }`}
              >
                {activeViewId === view.id && (
                  <motion.span
                    layoutId="active-model-tab"
                    className="absolute inset-y-2 left-0 w-1 rounded-r bg-brand"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="block text-sm font-semibold">{view.label}</span>
                <span className="mt-1 block text-xs font-medium uppercase tracking-[0.08em] text-muted">
                  {view.eyebrow}
                </span>
              </motion.button>
            ))}
          </div>
        </aside>

        <div className="overflow-hidden rounded-lg border border-border bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border px-5 py-4">
            <div>
              <p className="text-sm font-semibold text-foreground">{activeView.title}</p>
              <p className="text-sm text-muted">{activeView.description}</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-muted">
              <span className="h-2 w-2 rounded-full bg-success" />
              {activeView.type === 'speckle' ? 'Viewer panel active' : 'Render preview active'}
            </div>
          </div>
          <div className="relative min-h-[652px] overflow-hidden bg-muted-surface">
            <motion.div
              className="absolute inset-0 bg-white"
              animate={{
                opacity: activeView.type === 'speckle' ? 1 : 0,
                scale: activeView.type === 'speckle' ? 1 : 0.985,
              }}
              transition={{ duration: 0.26, ease: 'easeOut' }}
              style={{
                pointerEvents: activeView.type === 'speckle' ? 'auto' : 'none',
              }}
            >
              <SpeckleViewer streamUrl={SPECKLE_CONFIG.streamUrl} />
            </motion.div>

            <AnimatePresence mode="wait">
              {activeView.type === 'image' && (
                <motion.div
                  key={activeView.id}
                  initial={{ opacity: 0, y: 14, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.99 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 bg-muted-surface p-4"
                >
                  <div className="relative h-full min-h-[620px] overflow-hidden rounded-md border border-border bg-white shadow-sm">
                    <Image
                      src={activeView.src}
                      alt={activeView.title}
                      fill
                      sizes="(min-width: 1024px) 1040px, 100vw"
                      className="object-contain p-3"
                      priority={activeView.id === 'architectural'}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section id="videos" className="mx-auto max-w-[1440px] px-5 pb-10 lg:px-8">
        <div className="overflow-hidden rounded-lg border border-border bg-white shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border px-5 py-4">
            <div>
              <p className="mb-1 text-sm font-semibold uppercase tracking-[0.12em] text-brand">Video gallery</p>
              <h2 className="text-2xl font-semibold text-foreground">Simulation and walkthrough videos</h2>
              <p className="mt-1 text-sm text-muted">
                Cached YouTube embeds keep opened videos mounted for smoother switching during presentation.
              </p>
            </div>
            <span className="rounded-md border border-border bg-muted-surface px-3 py-2 text-sm font-medium text-muted">
              Hosted on YouTube
            </span>
          </div>

          <div className="grid gap-0 lg:grid-cols-[320px_minmax(0,1fr)]">
            <aside className="border-b border-border bg-white p-5 lg:border-b-0 lg:border-r">
              <div className="space-y-2" role="tablist" aria-label="Project videos">
                {videoViews.map((video) => (
                  <motion.button
                    key={video.id}
                    type="button"
                    role="tab"
                    aria-selected={activeVideoId === video.id}
                    onClick={() => selectVideo(video.id)}
                    whileHover={{ x: 3 }}
                    whileTap={{ scale: 0.99 }}
                    className={`relative w-full overflow-hidden rounded-md border px-3 py-3 text-left transition ${
                      activeVideoId === video.id
                        ? 'border-brand bg-brand-soft text-foreground shadow-sm'
                        : 'border-border bg-muted-surface text-muted hover:border-brand/40 hover:bg-white hover:text-foreground'
                    }`}
                  >
                    {activeVideoId === video.id && (
                      <motion.span
                        layoutId="active-video-tab"
                        className="absolute inset-y-2 left-0 w-1 rounded-r bg-brand"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="block text-sm font-semibold">{video.label}</span>
                    <span className="mt-1 block text-xs font-medium uppercase tracking-[0.08em] text-muted">
                      {video.eyebrow} - {video.platform}
                    </span>
                  </motion.button>
                ))}
              </div>
            </aside>

            <div className="bg-muted-surface p-4">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-white px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">{activeVideo.title}</p>
                  <p className="text-sm text-muted">{activeVideo.description}</p>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-muted">
                  <span className="h-2 w-2 rounded-full bg-success" />
                  Cached player
                </div>
              </div>

              <div className="relative aspect-video overflow-hidden rounded-lg border border-border bg-[#0b1020] shadow-sm">
                <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-black/35 to-transparent" />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeVideoId}
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.24, ease: 'easeOut' }}
                    className="pointer-events-none absolute inset-0 z-20"
                  />
                </AnimatePresence>

                {videoViews
                  .filter((video) => mountedVideoIds.includes(video.id))
                  .map((video) => (
                    <iframe
                      key={video.id}
                      title={video.title}
                      src={video.embedUrl}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className={`absolute inset-0 h-full w-full bg-black object-contain transition-opacity duration-300 ${
                        activeVideoId === video.id
                          ? 'z-10 opacity-100'
                          : 'z-0 opacity-0 pointer-events-none'
                      }`}
                    />
                  ))}
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
