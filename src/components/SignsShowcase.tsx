import { useRef, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { ZodiacGlyph } from './ZodiacGlyph';
import { SIGN_ICONS } from '../lib/zodiac-icons';
import { SIGN_LABELS } from '../lib/astro-labels';
import { SIGN_PSYCHOLOGY } from '../lib/sign-psychology';

const SIGNS: { key: string; dates: string; element: string; ruler: string }[] =
  [
    { key: 'Aries', dates: '21/03 – 19/04', element: 'Fogo', ruler: 'Marte' },
    { key: 'Taurus', dates: '20/04 – 20/05', element: 'Terra', ruler: 'Vênus' },
    { key: 'Gemini', dates: '21/05 – 20/06', element: 'Ar', ruler: 'Mercúrio' },
    { key: 'Cancer', dates: '21/06 – 22/07', element: 'Água', ruler: 'Lua' },
    { key: 'Leo', dates: '23/07 – 22/08', element: 'Fogo', ruler: 'Sol' },
    {
      key: 'Virgo',
      dates: '23/08 – 22/09',
      element: 'Terra',
      ruler: 'Mercúrio',
    },
    { key: 'Libra', dates: '23/09 – 22/10', element: 'Ar', ruler: 'Vênus' },
    {
      key: 'Scorpio',
      dates: '23/10 – 21/11',
      element: 'Água',
      ruler: 'Plutão',
    },
    {
      key: 'Sagittarius',
      dates: '22/11 – 21/12',
      element: 'Fogo',
      ruler: 'Júpiter',
    },
    {
      key: 'Capricorn',
      dates: '22/12 – 19/01',
      element: 'Terra',
      ruler: 'Saturno',
    },
    { key: 'Aquarius', dates: '20/01 – 18/02', element: 'Ar', ruler: 'Urano' },
    { key: 'Pisces', dates: '19/02 – 20/03', element: 'Água', ruler: 'Netuno' },
  ];

/**
 * Vitrine dos 12 signos: grade de cartas com o glifo real de cada signo,
 * datas, elemento e regente. Ao passar o mouse (ou tocar), o cartão vira
 * revelando as informações. Ao clicar, o signo fica selecionado e um
 * painel abaixo revela sua luz e sombra na Astrologia Psicológica.
 */
export function SignsShowcase() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string>('Aries');
  const detailRef = useRef<HTMLDivElement>(null);

  const selectedSign = SIGNS.find((s) => s.key === selected) ?? SIGNS[0];
  const psychology = SIGN_PSYCHOLOGY[selected];

  return (
    <div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {SIGNS.map((sign) => {
          const isFlipped = hovered === sign.key;
          const isSelected = selected === sign.key;
          return (
            <button
              key={sign.key}
              type="button"
              onClick={() => {
                setSelected(sign.key);
                detailRef.current?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                });
              }}
              onMouseEnter={() => setHovered(sign.key)}
              onMouseLeave={() =>
                setHovered((current) => (current === sign.key ? null : current))
              }
              className={`group relative aspect-[4/5] overflow-hidden rounded-2xl border bg-white text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-noturno/10 ${
                isSelected
                  ? 'border-bronze ring-2 ring-bronze/40'
                  : 'border-line'
              }`}
            >
              <div
                className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 transition-opacity duration-300"
                style={{ opacity: isFlipped ? 0 : 1 }}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-bronze-light/30 text-bronze">
                  <ZodiacGlyph svg={SIGN_ICONS[sign.key]} size={26} />
                </span>
                <span className="font-display text-sm font-semibold text-noturno">
                  {SIGN_LABELS[sign.key]}
                </span>
              </div>

              <div
                className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-noturno p-4 text-center transition-opacity duration-300"
                style={{ opacity: isFlipped ? 1 : 0 }}
              >
                <ZodiacGlyph
                  svg={SIGN_ICONS[sign.key]}
                  size={22}
                  className="text-bronze-light"
                />
                <span className="font-display text-sm font-semibold text-offwhite">
                  {SIGN_LABELS[sign.key]}
                </span>
                <span className="text-[11px] text-offwhite/60">
                  {sign.dates}
                </span>
                <span className="mt-1 text-[11px] font-medium uppercase tracking-wide text-bronze-light">
                  {sign.element} · {sign.ruler}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {psychology && (
        <div
          ref={detailRef}
          key={selected}
          className="mt-8 scroll-mt-24 overflow-hidden rounded-2xl border-2 border-bronze/25 bg-white shadow-lg shadow-bronze/10"
          style={{ animation: 'rise-fade 0.3s ease-out' }}
        >
          <div className="border-b border-line bg-noturno px-6 py-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-bronze-light/20 text-bronze-light">
                <ZodiacGlyph svg={SIGN_ICONS[selected]} size={24} />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze-light">
                  {SIGN_LABELS[selected]} · {selectedSign.dates}
                </p>
                <h3 className="font-display text-lg font-semibold text-offwhite sm:text-xl">
                  {psychology.title}
                </h3>
              </div>
            </div>
          </div>

          <div className="grid gap-6 p-6 sm:grid-cols-2 sm:p-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-bronze">
                <Sun size={14} />A luz (essência)
              </span>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
                {psychology.luz}
              </p>
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-marte">
                <Moon size={14} />A sombra (desafio)
              </span>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
                {psychology.sombra}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
