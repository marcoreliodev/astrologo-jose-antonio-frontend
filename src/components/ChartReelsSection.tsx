import { ReelEmbed } from './ReelEmbed';
import { ZodiacGlyph } from './ZodiacGlyph';
import { SIGN_ICONS } from '../lib/zodiac-icons';
import { PLANET_LABELS, SIGN_LABELS } from '../lib/astro-labels';
import type { ChartReelGroup } from '../types/charts';

export function ChartReelsSection({ groups }: { groups?: ChartReelGroup[] }) {
  const visibleGroups = (groups ?? []).filter((group) => group.reels?.length);

  if (visibleGroups.length === 0) {
    return null;
  }

  return (
    <div className="mb-8">
      <div className="mb-5">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze">
          Direto do Instagram
        </span>
        <h2 className="mt-1.5 font-display text-2xl font-semibold text-noturno">
          Vídeos sobre o seu mapa
        </h2>
        <p className="mt-1.5 text-sm text-ink-soft">
          Reels do José Antonio explicando as posições encontradas no seu mapa
          astral.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {visibleGroups.map((group) => (
          <div key={`${group.planet}-${group.sign}`} className="min-w-0">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-bronze/10 text-bronze">
                <ZodiacGlyph svg={SIGN_ICONS[group.signName]} size={18} />
              </span>
              <p className="font-display text-base font-semibold text-noturno">
                {PLANET_LABELS[group.planet] ?? group.planet} em{' '}
                {SIGN_LABELS[group.signName] ?? group.signName}
              </p>
            </div>

            <div className="flex flex-col gap-6">
              {group.reels.map((reel, index) => (
                <div key={`${reel.url}-${index}`} className="min-w-0">
                  <ReelEmbed url={reel.url} caption={reel.title} />
                  {reel.title && (
                    <p className="mt-2 text-center text-sm font-medium text-ink-soft">
                      {reel.title}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
