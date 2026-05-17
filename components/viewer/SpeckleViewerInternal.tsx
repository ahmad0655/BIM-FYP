'use client';

import { useEffect, useRef, useState } from 'react';
import { LegacyViewer, DefaultViewerParams, ViewerEvent } from '@speckle/viewer';
import { ViewerFallback } from './ViewerFallback';

interface SpeckleViewerInternalProps {
  streamUrl: string;
}

type ViewerState = 'loading' | 'ready' | 'error';

function isSpeckleEmbedUrl(url: string) {
  return url.includes('app.speckle.systems/projects/') || url.includes('#embed=');
}

export function SpeckleViewerInternal({ streamUrl }: SpeckleViewerInternalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<LegacyViewer | null>(null);
  const [state, setState] = useState<ViewerState>('loading');
  const useEmbed = isSpeckleEmbedUrl(streamUrl);

  useEffect(() => {
    if (useEmbed) {
      return;
    }

    let disposed = false;
    const container = containerRef.current;

    async function mountViewer() {
      if (!container) return;

      setState('loading');
      const viewer = new LegacyViewer(container, {
        ...DefaultViewerParams,
        showStats: false,
        verbose: false,
      });

      viewerRef.current = viewer;
      viewer.on(ViewerEvent.LoadComplete, () => {
        if (!disposed) setState('ready');
      });

      try {
        await viewer.init();
        await viewer.loadObjectAsync(streamUrl, undefined, true, true);
      } catch (error) {
        console.error('Speckle viewer failed to load', error);
        if (!disposed) setState('error');
      }
    }

    mountViewer();

    return () => {
      disposed = true;
      viewerRef.current?.dispose();
      viewerRef.current = null;
      if (container) {
        container.replaceChildren();
      }
    };
  }, [streamUrl, useEmbed]);

  if (useEmbed) {
    return (
      <div className="relative min-h-[620px] w-full bg-[#f6f8fb]">
        <iframe
          title="Speckle project model"
          src={streamUrl}
          className="absolute inset-0 h-full w-full border-0 bg-[#f6f8fb]"
          allow="fullscreen; clipboard-write"
        />
        <div className="pointer-events-none absolute bottom-4 left-4 rounded-md border border-border bg-white/90 px-3 py-2 text-xs font-medium text-muted shadow-sm backdrop-blur">
          Live Speckle model
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-[620px] w-full bg-white">
      <div ref={containerRef} className="absolute inset-0" />
      {state === 'loading' && (
        <div className="absolute inset-0">
          <ViewerFallback message="Loading Speckle model" />
        </div>
      )}
      {state === 'error' && (
        <div className="absolute inset-0">
          <ViewerFallback message="Unable to load Speckle model" />
        </div>
      )}
      {state === 'ready' && (
        <div className="pointer-events-none absolute bottom-4 left-4 rounded-md border border-border bg-white/90 px-3 py-2 text-xs font-medium text-muted shadow-sm backdrop-blur">
          Live Speckle model
        </div>
      )}
    </div>
  );
}
