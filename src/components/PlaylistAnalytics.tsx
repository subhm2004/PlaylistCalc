import { useState } from 'react';
import { BarChart2, Tv, Zap, GraduationCap, AlertTriangle } from 'lucide-react';
import { YouTubePlaylist } from '../types/youtube';
import {
  getChannelBreakdown, getUploadTimeline, getBingeScore,
  getStudyWeeks, getLongestVideo, formatMonthLabel,
} from '../utils/analytics';
import { formatDuration, formatLargeDuration } from '../services/youtube';
import { useLanguage } from '../contexts/LanguageContext';

interface PlaylistAnalyticsProps {
  playlist: YouTubePlaylist;
}

export default function PlaylistAnalytics({ playlist }: PlaylistAnalyticsProps) {
  const { t } = useLanguage();
  const [lecturesPerDay, setLecturesPerDay] = useState(2);

  const channels = getChannelBreakdown(playlist.videos);
  const timeline = getUploadTimeline(playlist.videos);
  const binge = getBingeScore(playlist.totalDuration);
  const longest = getLongestVideo(playlist.videos);
  const weeks = getStudyWeeks(playlist.videos.length, lecturesPerDay);
  const maxTimeline = Math.max(...timeline.map((m) => m.count), 1);
  const maxChannelDur = Math.max(...channels.map((c) => c.duration), 1);

  return (
    <div className="space-y-6">
      {playlist.deletedVideoCount > 0 && (
        <div className="flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950/30">
          <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" />
          <div>
            <p className="text-sm font-semibold text-amber-800 dark:text-amber-200">
              {playlist.deletedVideoCount} {t('deletedVideos')}
            </p>
            <p className="text-xs text-amber-600 dark:text-amber-400">{t('deletedHint')}</p>
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Binge Score */}
        <div className="card p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-950/50">
              <Zap className="h-4 w-4 text-orange-600" />
            </div>
            <h3 className="text-sm font-semibold">{t('bingeScore')}</h3>
          </div>
          <div className="text-center">
            <span className="text-4xl">{binge.emoji}</span>
            <p className="mt-2 text-lg font-bold text-zinc-900 dark:text-white">{binge.label}</p>
            <p className="mt-1 text-sm text-zinc-500">{binge.description}</p>
          </div>
        </div>

        {/* Longest Video */}
        {longest && (
          <div className="card p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-100 dark:bg-red-950/50">
                <Tv className="h-4 w-4 text-yt-red" />
              </div>
              <h3 className="text-sm font-semibold">{t('longestVideo')}</h3>
            </div>
            <p className="line-clamp-2 font-medium text-zinc-900 dark:text-white">{longest.title}</p>
            <p className="mt-2 font-mono text-2xl font-bold text-yt-red">
              {formatDuration(longest.durationSeconds)}
            </p>
            <p className="mt-1 text-xs text-zinc-400">{longest.channelTitle}</p>
          </div>
        )}

        {/* Study Estimator */}
        <div className="card p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-950/50">
              <GraduationCap className="h-4 w-4 text-indigo-600" />
            </div>
            <h3 className="text-sm font-semibold">{t('studyEstimator')}</h3>
          </div>
          <div className="flex items-center gap-3">
            <label className="text-sm text-zinc-500">{t('lecturesPerDay')}</label>
            <input
              type="range" min="1" max="10" value={lecturesPerDay}
              onChange={(e) => setLecturesPerDay(parseInt(e.target.value))}
              className="flex-1 accent-yt-red"
            />
            <span className="font-mono text-sm font-bold">{lecturesPerDay}</span>
          </div>
          <p className="mt-4 text-center">
            <span className="font-mono text-3xl font-bold text-zinc-900 dark:text-white">{weeks}</span>
            <span className="ml-2 text-sm text-zinc-500">{t('weeksToFinish')}</span>
          </p>
        </div>

        {/* Upload Timeline */}
        {timeline.length > 1 && (
          <div className="card p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-950/50">
                <BarChart2 className="h-4 w-4 text-blue-600" />
              </div>
              <h3 className="text-sm font-semibold">{t('uploadTimeline')}</h3>
            </div>
            <div className="flex items-end gap-1 h-24">
              {timeline.map((m) => (
                <div key={m.month} className="flex flex-1 flex-col items-center gap-1">
                  <div
                    className="w-full rounded-t bg-blue-500 transition-all"
                    style={{ height: `${(m.count / maxTimeline) * 100}%`, minHeight: m.count > 0 ? '4px' : '0' }}
                    title={`${m.count} videos`}
                  />
                  <span className="text-[9px] text-zinc-400 rotate-0 truncate w-full text-center">
                    {formatMonthLabel(m.month)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Channel Breakdown */}
      {channels.length > 1 && (
        <div className="card p-6">
          <h3 className="mb-4 text-sm font-semibold">{t('channelBreakdown')}</h3>
          <div className="space-y-3">
            {channels.slice(0, 6).map((ch) => (
              <div key={ch.name}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="truncate font-medium text-zinc-700 dark:text-zinc-300">{ch.name}</span>
                  <span className="shrink-0 text-zinc-400">
                    {ch.count} videos · {formatLargeDuration(ch.duration).formatted}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-violet-500"
                    style={{ width: `${(ch.duration / maxChannelDur) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
