import {
  ChevronDown,
  Flame,
  Orbit,
  EyeOff,
  RotateCcw,
  Moon,
} from 'lucide-react';

const AUDIENCE_POINTS = [
  'Para quem cansou de previsões genéricas e busca autoconhecimento de verdade.',
  'Para quem quer alinhar decisões e projetos ao tempo certo, em vez de lutar contra a maré.',
  'Aqui você não encontra promessas fáceis nem controle do futuro.',
  'Você encontra clareza, preparo e consciência para conduzir a própria história em 2026.',
];

const HIGHLIGHTS = [
  {
    icon: <Flame size={18} />,
    title: 'Marte, o regente de 2026',
    description:
      'Como agir com coragem e firmeza sem cair em impulsos ou conflitos desnecessários.',
  },
  {
    icon: <Orbit size={18} />,
    title: 'Os grandes movimentos do ano',
    description:
      'As mudanças de Júpiter, Saturno, Urano e Netuno, e como elas impactam decisões, economia e vida pessoal.',
  },
  {
    icon: <EyeOff size={18} />,
    title: 'Lilith e a sombra coletiva',
    description:
      'Onde a rebeldia, o poder e a verdade exigem postura ética e maturidade.',
  },
  {
    icon: <RotateCcw size={18} />,
    title: 'Mercúrio retrógrado sem medo',
    description:
      'Como usar períodos de revisão como vantagem estratégica, não como obstáculo.',
  },
  {
    icon: <Moon size={18} />,
    title: 'Eclipses e luas',
    description:
      'O mapa emocional de 2026 para saber quando avançar e quando recuar.',
  },
];

export function BookHighlightsGrid({ className = '' }: { className?: string }) {
  return (
    <div className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {HIGHLIGHTS.map((item) => (
        <div key={item.title} className="flex gap-3 text-left">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-bronze/10 text-bronze">
            {item.icon}
          </span>
          <div>
            <p className="text-sm font-semibold text-noturno">{item.title}</p>
            <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function BookMoreInfoContent() {
  return (
    <div
      className="mt-6 space-y-5 border-t border-line pt-6 text-left"
      style={{ animation: 'accordion-open 0.25s ease-out' }}
    >
      <div>
        <p className="text-sm font-semibold text-noturno">
          Para quem é este guia?
        </p>
        <ul className="mt-2 space-y-1.5">
          {AUDIENCE_POINTS.map((point) => (
            <li
              key={point}
              className="flex gap-2 text-sm leading-relaxed text-ink-soft"
            >
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-bronze" />
              {point}
            </li>
          ))}
        </ul>
      </div>

      <p className="text-sm leading-relaxed text-ink-soft">
        2026 exige ação, mas com estratégia. Regido por Marte, o Ano da
        Conquista pede clareza e decisões conscientes. Este não é um livro de
        previsões, mas um manual estratégico para atravessar os próximos 12
        meses com mais direção.
      </p>

      <p className="text-sm leading-relaxed text-ink-soft">
        O Guia Astrológico 2026 é um manual prático para entender os ciclos do
        ano e agir no momento certo. Astrologia + Psicologia, traduzidas para a
        vida real.
      </p>
    </div>
  );
}

export function BookMoreInfoToggle({
  open,
  onToggle,
  className = '',
}: {
  open: boolean;
  onToggle: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className={`inline-flex items-center justify-center gap-1.5 px-2 py-2.5 text-sm font-semibold text-bronze transition-all hover:text-bronze-dark ${className}`}
    >
      {open ? 'Ver menos' : 'Saiba mais'}
      <ChevronDown
        size={15}
        className="transition-transform duration-300"
        style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
      />
    </button>
  );
}
