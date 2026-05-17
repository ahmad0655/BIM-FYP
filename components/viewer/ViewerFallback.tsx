'use client';

import { motion } from 'framer-motion';

interface ViewerFallbackProps {
  message?: string;
}

export function ViewerFallback({ message = 'Preparing 3D model' }: ViewerFallbackProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="relative grid min-h-[520px] w-full place-items-center bg-[linear-gradient(135deg,#f8fafc_0%,#ffffff_45%,#eef4ff_100%)]"
    >
      <div className="absolute inset-0 opacity-70 [background-image:linear-gradient(#d9e0ea_1px,transparent_1px),linear-gradient(90deg,#d9e0ea_1px,transparent_1px)] [background-size:48px_48px]" />
      <div className="relative mx-6 w-full max-w-xl rounded-lg border border-border bg-white/95 p-6 text-center shadow-sm">
        <div className="mx-auto mb-5 h-24 w-40 rounded-md border border-border bg-muted-surface p-3">
          <div className="grid h-full grid-cols-3 gap-2">
            <span className="rounded-sm bg-brand-soft" />
            <span className="rounded-sm bg-white shadow-inner" />
            <span className="rounded-sm bg-brand-soft" />
            <span className="col-span-2 rounded-sm bg-white shadow-inner" />
            <span className="rounded-sm bg-brand-soft" />
          </div>
        </div>
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.12em] text-brand">3D model viewport</p>
        <h3 className="mb-3 text-2xl font-semibold text-foreground">{message}</h3>
        <p className="text-sm leading-6 text-muted">
          Model context and project metrics remain available for the expo presentation.
        </p>
      </div>
    </motion.div>
  );
}
