'use client';

import { motion } from 'framer-motion';
import { SpeckleViewer } from '@/components/viewer/SpeckleViewer';
import { SPECKLE_CONFIG } from '@/lib/speckle-config';

const navItems = ['Overview', 'Model', 'Insights', 'Expo'];

const kpis = [
  { label: 'Built area', value: '42,800', unit: 'sq ft', delta: '+12% optimized' },
  { label: 'Floors', value: '07', unit: 'levels', delta: 'mixed-use program' },
  { label: 'Model status', value: '96', unit: '%', delta: 'coordination ready' },
  { label: 'Review items', value: '18', unit: 'open', delta: '6 high priority' },
];

const milestones = [
  { title: 'Concept validation', status: 'Complete', detail: 'Massing, circulation, and public frontage approved.' },
  { title: 'Structural review', status: 'In review', detail: 'Core grid and floor plate coordination in progress.' },
  { title: 'Expo walkthrough', status: 'Ready', detail: 'Speckle model prepared for live presentation.' },
];

const groupMembers = [
  {
    name: 'Ahmad Nadeem',
    workDivision: '4D & 5D Dynamic Scheduling, VR Integration',
    id: 'FA22-CVE-065',
  },
  {
    name: 'Mohammad Asad',
    workDivision: 'BIM Modeling',
    id: 'FA22-CVE-034',
  },
  {
    name: 'Muhammad Ali',
    workDivision: 'Project Planning',
    id: 'FA22-CVE-003',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 lg:px-8">
          <a href="#overview" className="flex items-center gap-3 text-foreground hover:text-foreground">
            <span className="grid h-10 w-10 place-items-center rounded-md bg-foreground text-sm font-semibold text-white">
              RE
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
            className="rounded-md  px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand hover:text-white hover:no-underline"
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
          className="grid gap-6 xl:grid-cols-[minmax(0,1.45fr)_420px]"
        >
          <div className="rounded-lg border border-border bg-white p-5 shadow-sm lg:p-7">
            <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-brand">
                  Final year project expo
                </p>
                <h1 className="max-w-4xl text-4xl font-semibold leading-[1.05] text-foreground md:text-6xl">
                  Integration of 4D and 5D BIM for Construction Visualization Through Virtual Reality.
                </h1>
              </div>
              <div className="rounded-md border border-border bg-muted-surface px-4 py-3 text-right">
                <p className="mb-1 text-xs font-medium uppercase tracking-[0.12em] text-muted">Presentation</p>
                <p className="text-sm font-semibold text-foreground">Expo ready</p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-4">
              {kpis.map((kpi) => (
                <div key={kpi.label} className="rounded-md border border-border bg-muted-surface p-4">
                  <p className="mb-3 text-sm font-medium text-muted">{kpi.label}</p>
                  <div className="flex items-end gap-2">
                    <span className="text-3xl font-semibold leading-none text-foreground">{kpi.value}</span>
                    <span className="text-sm font-medium text-muted">{kpi.unit}</span>
                  </div>
                  <p className="mt-3 text-xs font-medium text-brand">{kpi.delta}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-lg border border-border bg-white p-5 shadow-sm lg:p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="mb-1 text-sm font-semibold text-foreground">Project health</p>
                <p className="text-sm text-muted">Model, review, and presentation readiness</p>
              </div>
              <span className="rounded-md bg-success-soft px-3 py-1 text-sm font-semibold text-success">On track</span>
            </div>

            <div className="space-y-4">
              {milestones.map((item) => (
                <div key={item.title} className="border-l-2 border-brand/30 pl-4">
                  <div className="mb-1 flex items-center justify-between gap-3">
                    <h2 className="text-base font-semibold text-foreground">{item.title}</h2>
                    <span className="text-xs font-semibold text-muted">{item.status}</span>
                  </div>
                  <p className="text-sm leading-6 text-muted">{item.detail}</p>
                </div>
              ))}
            </div>
          </aside>
        </motion.div>
      </section>

      <section id="model" className="mx-auto grid max-w-[1440px] gap-6 px-5 pb-8 lg:grid-cols-[320px_minmax(0,1fr)] lg:px-8">
        <aside className="rounded-lg border border-border bg-white p-5 shadow-sm">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.12em] text-brand">Model controls</p>
          <h2 className="mb-4 text-2xl font-semibold text-foreground">Speckle viewer</h2>
          <p className="mb-6 text-sm leading-6 text-muted">
            The dashboard is structured around the 3D model so judges can understand the project through spatial evidence, metrics, and review status.
          </p>

          <div className="space-y-3">
            {['Architecture', 'Structure', 'Public areas', 'Services'].map((layer, index) => (
              <label
                key={layer}
                className="flex items-center justify-between rounded-md border border-border bg-muted-surface px-3 py-3 text-sm font-medium text-foreground"
              >
                <span>{layer}</span>
                <input
                  type="checkbox"
                  defaultChecked={index < 3}
                  className="h-4 w-4 accent-brand"
                  aria-label={`${layer} layer`}
                />
              </label>
            ))}
          </div>
        </aside>

        <div className="overflow-hidden rounded-lg border border-border bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border px-5 py-4">
            <div>
              <p className="text-sm font-semibold text-foreground">Live project model</p>
              <p className="text-sm text-muted">Speckle integration viewport</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-muted">
              <span className="h-2 w-2 rounded-full bg-success" />
              Viewer panel active
            </div>
          </div>
          <SpeckleViewer streamUrl={SPECKLE_CONFIG.streamUrl} />
        </div>
      </section>

      <section id="insights" className="mx-auto grid max-w-[1440px] gap-6 px-5 pb-8 lg:grid-cols-[minmax(0,1fr)_420px] lg:px-8">
        <div className="rounded-lg border border-border bg-white p-5 shadow-sm lg:p-6">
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
                    <td className="px-4 py-4 font-mono text-muted">{member.id}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <aside id="expo" className="rounded-lg border border-border bg-foreground p-6 text-white shadow-sm">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.12em] text-brand-light">Expo narrative</p>
          <h2 className="mb-4 text-3xl font-semibold leading-tight">Show the model, then prove the decisions.</h2>
          <p className="mb-6 text-sm leading-6 text-white/70">
            This view keeps the presentation focused: a clean project status layer, a large model viewport, and supporting metrics that explain why the design works.
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-md bg-white/10 p-4">
              <p className="text-2xl font-semibold">3 min</p>
              <p className="text-xs text-white/65">model walkthrough</p>
            </div>
            <div className="rounded-md bg-white/10 p-4">
              <p className="text-2xl font-semibold">5</p>
              <p className="text-xs text-white/65">talking points</p>
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
