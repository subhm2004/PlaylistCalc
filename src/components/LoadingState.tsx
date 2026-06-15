import { Loader2 } from 'lucide-react';

export default function LoadingState() {
  return (
    <div className="animate-fade-in mx-auto max-w-md px-4 py-20 sm:px-6">
      <div className="card p-10 text-center">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-yt-red/10">
          <Loader2 className="h-7 w-7 animate-spin text-yt-red" />
        </div>
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
          Fetching playlist data
        </h3>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          Pulling video details from YouTube API...
        </p>
        <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
          <div className="h-full w-full animate-shimmer rounded-full bg-gradient-to-r from-yt-red/20 via-yt-red to-yt-red/20 bg-[length:200%_100%]" />
        </div>
        <p className="mt-3 text-xs text-zinc-400 dark:text-zinc-500">
          Large playlists may take a few seconds
        </p>
      </div>
    </div>
  );
}
