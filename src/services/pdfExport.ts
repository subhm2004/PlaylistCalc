import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { YouTubePlaylist } from '../types/youtube';
import { formatDuration, formatLargeDuration } from './youtube';

export function exportToPDF(playlist: YouTubePlaylist, progress?: { watched: number; total: number }) {
  const doc = new jsPDF();
  const duration = formatLargeDuration(playlist.totalDuration);

  doc.setFontSize(18);
  doc.text('PlaylistCalc Report', 14, 20);
  doc.setFontSize(11);
  doc.setTextColor(100);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 28);
  doc.setTextColor(0);
  doc.setFontSize(14);
  doc.text(playlist.title.substring(0, 80), 14, 40);
  doc.setFontSize(10);

  const summary: string[][] = [
    ['Channel', playlist.channelTitle],
    ['Total Videos', String(playlist.videos.length)],
    ['Total Duration', duration.formatted],
    ['Total Views', playlist.videos.reduce((s, v) => s + parseInt(v.viewCount || '0'), 0).toLocaleString()],
    ['Unavailable', String(playlist.deletedVideoCount)],
  ];
  if (progress) {
    summary.push(['Progress', `${progress.watched}/${progress.total}`]);
  }

  autoTable(doc, {
    startY: 48,
    head: [['Metric', 'Value']],
    body: summary,
    theme: 'striped',
    headStyles: { fillColor: [255, 0, 0] },
  });

  const startY = (doc as jsPDF & { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? 90;

  const videoRows = playlist.videos.slice(0, 100).map((v, i) => [
    String(i + 1),
    v.title.substring(0, 60),
    formatDuration(v.durationSeconds),
    v.channelTitle.substring(0, 25),
  ]);

  autoTable(doc, {
    startY: startY + 10,
    head: [['#', 'Title', 'Duration', 'Channel']],
    body: videoRows,
    theme: 'grid',
    styles: { fontSize: 8 },
    headStyles: { fillColor: [39, 39, 42] },
  });

  doc.save(`${playlist.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_report.pdf`);
}
