import { InstagramEmbed } from './InstagramEmbed';
import {
  extractInstagramShortcode,
  extractGoogleDriveFileId,
} from '../lib/external-links';

export function ReelEmbed({ url, caption }: { url: string; caption?: string }) {
  const instagramShortcode = extractInstagramShortcode(url);
  if (instagramShortcode) {
    return <InstagramEmbed shortcode={instagramShortcode} caption={caption} />;
  }

  const driveFileId = extractGoogleDriveFileId(url);
  if (driveFileId) {
    return (
      <div className="w-full overflow-hidden rounded-2xl bg-noturno">
        <iframe
          src={`https://drive.google.com/file/d/${driveFileId}/preview`}
          title={caption ?? 'Vídeo'}
          allow="autoplay"
          className="block w-full"
          style={{ aspectRatio: '9 / 16', border: 'none', minWidth: 0 }}
          loading="lazy"
        />
      </div>
    );
  }

  return null;
}
