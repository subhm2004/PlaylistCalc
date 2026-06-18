import { useRef, useState, useEffect, useCallback } from 'react';
import { YouTubeVideo } from '../types/youtube';
import { VideoTag } from '../services/storage';

const ROW_HEIGHT = 108;

interface VirtualVideoListProps {
  videos: YouTubeVideo[];
  renderRow: (video: YouTubeVideo, index: number) => React.ReactNode;
}

export default function VirtualVideoList({ videos, renderRow }: VirtualVideoListProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [containerHeight, setContainerHeight] = useState(600);
  const listKey = videos.map((v) => v.id).join('\0');

  const totalHeight = videos.length * ROW_HEIGHT;
  const overscan = 3;
  const maxScrollTop = Math.max(0, totalHeight - containerHeight);
  const clampedScrollTop = Math.min(scrollTop, maxScrollTop);
  const startIndex = Math.max(0, Math.floor(clampedScrollTop / ROW_HEIGHT) - overscan);
  const visibleCount = Math.ceil(containerHeight / ROW_HEIGHT) + overscan * 2;
  const endIndex = Math.min(videos.length, startIndex + visibleCount);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.scrollTop = 0;
    setScrollTop(0);
  }, [listKey]);

  const onScroll = useCallback(() => {
    if (containerRef.current) setScrollTop(containerRef.current.scrollTop);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setContainerHeight(el.clientHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  if (videos.length === 0) return null;

  return (
    <div
      ref={containerRef}
      onScroll={onScroll}
      className="card max-h-[70vh] overflow-y-auto scrollbar-thin"
      style={{ contain: 'strict' }}
    >
      <div style={{ height: totalHeight, position: 'relative' }}>
        {videos.slice(startIndex, endIndex).map((video, i) => (
          <div
            key={video.id}
            style={{
              position: 'absolute',
              top: (startIndex + i) * ROW_HEIGHT,
              left: 0,
              right: 0,
              height: ROW_HEIGHT,
            }}
            className="border-b border-zinc-100 dark:border-zinc-800"
          >
            {renderRow(video, startIndex + i)}
          </div>
        ))}
      </div>
    </div>
  );
}

export function VideoTagBadge({ tag, onClick }: { tag: VideoTag; onClick: () => void }) {
  const stop = (e: React.MouseEvent) => { e.preventDefault(); e.stopPropagation(); onClick(); };
  if (!tag) {
    return (
      <button onClick={stop}
        className="mt-1 shrink-0 rounded px-1.5 py-0.5 text-[10px] text-zinc-300 hover:text-zinc-500 dark:text-zinc-600"
        title="Add tag">tag</button>
    );
  }
  return (
    <button onClick={stop}
      className={`mt-1 shrink-0 rounded px-1.5 py-0.5 text-[10px] font-medium ${
        tag === 'important'
          ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
          : 'bg-zinc-200 text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300'
      }`}>{tag}</button>
  );
}
