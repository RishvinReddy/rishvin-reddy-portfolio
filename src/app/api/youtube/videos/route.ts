import { NextResponse } from 'next/server';

export const revalidate = 3600;

const API_BASE = 'https://www.googleapis.com/youtube/v3';
const DEFAULT_CHANNEL_ID = 'UCdZTEx4HGOLAlT9HzbAEmVg';

// Video IDs to exclude from the public portfolio feed (e.g. old test live streams, unlisted tests)
const DEFAULT_EXCLUDED_IDS = new Set<string>([
  'wtmfUlSyYhY', // "Rishvin Reddy Live Stream"
]);

const FALLBACK_VIDEOS = [
  {
    id: 'YSq04cWQ8as',
    youtubeId: 'YSq04cWQ8as',
    title: 'HeatCredit | Heat Resilience Decision Engine | Environmental Hacks 2026',
    description:
      'HeatCredit connects facility-level vulnerability assessments with environmental information, mitigation interventions, budget-constrained optimization, scenario comparison, and decision reports.',
    publishedAt: '2026-10-11T13:22:46+00:00',
    thumbnail: 'https://i.ytimg.com/vi/YSq04cWQ8as/hqdefault.jpg',
    duration: '',
    views: '18',
    url: 'https://www.youtube.com/watch?v=YSq04cWQ8as',
    category: 'Research & Projects' as const,
  },
  {
    id: 'q5arsdyfGIM',
    youtubeId: 'q5arsdyfGIM',
    title: 'AI Media Pipeline with Cloudinary | Pixels to Products 2026 | SecureFlow AI',
    description:
      'Project submission for the Pixels to Products — Cloudinary AI Hackathon 2026, organized by HackIndia × Cloudinary.',
    publishedAt: '2026-10-03T11:27:07+00:00',
    thumbnail: 'https://i.ytimg.com/vi/q5arsdyfGIM/hqdefault.jpg',
    duration: '',
    views: '14',
    url: 'https://www.youtube.com/watch?v=q5arsdyfGIM',
    category: 'Software Engineering' as const,
  },
  {
    id: 'gx-8eKf8pK0',
    youtubeId: 'gx-8eKf8pK0',
    title: 'WBOS — WhatsApp Business Operating System | AWS First Commit 2026',
    description:
      'WBOS is an AWS-native, event-driven business operations platform that turns WhatsApp conversations into actionable business workflows.',
    publishedAt: '2026-09-20T13:25:02+00:00',
    thumbnail: 'https://i.ytimg.com/vi/gx-8eKf8pK0/hqdefault.jpg',
    duration: '',
    views: '107',
    url: 'https://www.youtube.com/watch?v=gx-8eKf8pK0',
    category: 'IoT & Systems' as const,
  },
  {
    id: 'ojuEyPnzpBo',
    youtubeId: 'ojuEyPnzpBo',
    title: 'Rishvin Labs — Engineering What’s Next | Technology, AI & Innovation',
    description:
      'Rishvin Labs is a technology and product engineering studio focused on building scalable software, intelligent systems, AI-powered solutions, automation, IoT platforms, cybersecurity architectures, and experimental technology.',
    publishedAt: '2026-08-27T04:39:40+00:00',
    thumbnail: 'https://i.ytimg.com/vi/ojuEyPnzpBo/hqdefault.jpg',
    duration: '',
    views: '13',
    url: 'https://www.youtube.com/watch?v=ojuEyPnzpBo',
    category: 'Cybersecurity' as const,
  },
];

function isExcludedVideo(id: string): boolean {
  if (DEFAULT_EXCLUDED_IDS.has(id)) return true;
  const envExcluded = process.env.YOUTUBE_EXCLUDED_IDS;
  if (envExcluded) {
    const ids = envExcluded.split(',').map((s) => s.trim());
    if (ids.includes(id)) return true;
  }
  return false;
}

function decodeXmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");
}

function extractXmlTag(block: string, tag: string): string {
  const escaped = tag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = block.match(new RegExp(`<${escaped}[^>]*>([\\s\\S]*?)<\\/${escaped}>`));
  return match ? decodeXmlEntities(match[1].trim()) : '';
}

async function fetchVideosFromRssFeed(channelId: string) {
  const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`;
  const response = await fetch(feedUrl, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`YouTube RSS feed request failed: ${response.status}`);
  }

  const xml = await response.text();
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];

  return entries
    .map((entry) => {
      const id = extractXmlTag(entry, 'yt:videoId');
      if (!id || isExcludedVideo(id)) return null;

      const title = extractXmlTag(entry, 'title') || 'Untitled video';
      const description = extractXmlTag(entry, 'media:description');
      const publishedAt = extractXmlTag(entry, 'published');
      const thumbMatch = entry.match(/<media:thumbnail[^>]*url="([^"]+)"/);
      const viewsMatch = entry.match(/<media:statistics[^>]*views="(\d+)"/);

      return {
        id,
        youtubeId: id,
        title,
        description,
        publishedAt,
        thumbnail: thumbMatch?.[1] ?? `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        duration: '',
        views: viewsMatch?.[1] ?? null,
        url: `https://www.youtube.com/watch?v=${id}`,
        category: determineCategory(title, description),
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);
}

type PlaylistItem = {
  contentDetails?: {
    videoId?: string;
    videoPublishedAt?: string;
  };
  snippet?: {
    title?: string;
    description?: string;
    publishedAt?: string;
    thumbnails?: Record<string, { url: string; width?: number; height?: number }>;
  };
};

type VideoDetails = {
  id: string;
  contentDetails?: {
    duration?: string;
  };
  statistics?: {
    viewCount?: string;
  };
};

function formatIsoDuration(iso?: string): string {
  if (!iso) return '';
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return '';
  const hours = match[1] ? parseInt(match[1], 10) : 0;
  const minutes = match[2] ? parseInt(match[2], 10) : 0;
  const seconds = match[3] ? parseInt(match[3], 10) : 0;
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function determineCategory(
  title: string,
  desc: string
): 'Cybersecurity' | 'IoT & Systems' | 'Software Engineering' | 'Research & Projects' {
  const text = `${title} ${desc}`.toLowerCase();

  if (
    /\b(cyber|cybersecurity|security|threat|vulnerability|penetration|forensic|forensics|malware|biometric|cryptography|tamper)\b/i.test(
      text
    )
  ) {
    return 'Cybersecurity';
  }
  if (
    /\b(iot|esp32|sensor|sensors|mqtt|hardware|embedded|arduino|operating system|wbos|telemetry)\b/i.test(
      text
    )
  ) {
    return 'IoT & Systems';
  }
  if (
    /\b(climate|heatcredit|hackathon|research|resilience|patent|environmental|paper|prototype)\b/i.test(
      text
    )
  ) {
    return 'Research & Projects';
  }
  return 'Software Engineering';
}

async function youtubeGet(resource: string, params: Record<string, string>) {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) {
    throw new Error('YouTube API key is not configured');
  }

  const url = new URL(`${API_BASE}/${resource}`);
  for (const [name, value] of Object.entries(params)) {
    url.searchParams.set(name, value);
  }
  url.searchParams.set('key', key);

  const response = await fetch(url.toString(), {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`YouTube API request failed: ${response.status}`);
  }

  return response.json();
}

export async function GET() {
  try {
    const channelId = process.env.YOUTUBE_CHANNEL_ID || DEFAULT_CHANNEL_ID;

    let result;

    if (process.env.YOUTUBE_API_KEY) {
      try {
        // UC... channel IDs map to UU... uploads playlist IDs.
        const uploadsPlaylistId = channelId.replace(/^UC/, 'UU');
        if (uploadsPlaylistId === channelId) {
          return NextResponse.json(
            { error: 'Invalid YouTube channel ID' },
            { status: 500 }
          );
        }

        const playlistItems: PlaylistItem[] = [];
        let pageToken: string | undefined;

        // Follow pagination to retrieve the full available upload history.
        do {
          const params: Record<string, string> = {
            part: 'snippet,contentDetails',
            playlistId: uploadsPlaylistId,
            maxResults: '50',
          };
          if (pageToken) params.pageToken = pageToken;

          const data = await youtubeGet('playlistItems', params);
          playlistItems.push(...(data.items ?? []));
          pageToken = data.nextPageToken;
        } while (pageToken);

        const uniqueItems = Array.from(
          new Map(
            playlistItems
              .filter((item) => {
                const vid = item.contentDetails?.videoId;
                return vid && !isExcludedVideo(vid);
              })
              .map((item) => [item.contentDetails!.videoId!, item])
          ).values()
        );

        const videos: VideoDetails[] = [];

        // videos.list accepts up to 50 IDs per request.
        for (let i = 0; i < uniqueItems.length; i += 50) {
          const ids = uniqueItems
            .slice(i, i + 50)
            .map((item) => item.contentDetails!.videoId!)
            .join(',');

          const data = await youtubeGet('videos', {
            part: 'contentDetails,statistics',
            id: ids,
          });
          videos.push(...(data.items ?? []));
        }

        const detailsById = new Map(videos.map((video) => [video.id, video]));

        result = uniqueItems.map((item) => {
          const id = item.contentDetails!.videoId!;
          const snippet = item.snippet;
          const details = detailsById.get(id);
          const title = snippet?.title ?? 'Untitled video';
          const description = snippet?.description ?? '';

          return {
            id,
            youtubeId: id,
            title,
            description,
            publishedAt: item.contentDetails?.videoPublishedAt ?? snippet?.publishedAt ?? '',
            thumbnail:
              snippet?.thumbnails?.maxres?.url ??
              snippet?.thumbnails?.high?.url ??
              snippet?.thumbnails?.medium?.url ??
              snippet?.thumbnails?.default?.url ??
              `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
            duration: formatIsoDuration(details?.contentDetails?.duration),
            views: details?.statistics?.viewCount ?? null,
            url: `https://www.youtube.com/watch?v=${id}`,
            category: determineCategory(title, description),
          };
        });
      } catch (apiError) {
        console.warn('YouTube Data API failed, falling back to public RSS feed:', apiError);
        result = await fetchVideosFromRssFeed(channelId);
      }
    } else {
      result = await fetchVideosFromRssFeed(channelId);
    }

    // Newest uploads first.
    result.sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );

    return NextResponse.json(
      { videos: result, total: result.length },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        },
      }
    );
  } catch (error) {
    console.warn('YouTube video library error, serving static fallback videos:', error);
    return NextResponse.json(
      { videos: FALLBACK_VIDEOS, total: FALLBACK_VIDEOS.length, fallback: true },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=3600',
        },
      }
    );
  }
}
