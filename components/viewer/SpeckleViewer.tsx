'use client';

import dynamic from 'next/dynamic';
import { ViewerFallback } from './ViewerFallback';

const SpeckleViewerInternal = dynamic(
  () => import('./SpeckleViewerInternal').then(mod => mod.SpeckleViewerInternal),
  {
    ssr: false,
    loading: () => <ViewerFallback message="Initializing 3D Viewer..." />
  }
);

interface SpeckleViewerProps {
  streamUrl?: string;
}

export function SpeckleViewer({ streamUrl }: SpeckleViewerProps) {
  return (
    <div className="w-full">
      {streamUrl ? (
        <SpeckleViewerInternal streamUrl={streamUrl} />
      ) : (
        <ViewerFallback message="Speckle stream not connected" />
      )}
    </div>
  );
}
