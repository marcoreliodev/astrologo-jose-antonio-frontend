import { useState } from 'react';
import {
  MessageCircle,
  Sparkles,
  Orbit,
  Compass,
  Link2,
  UserRoundPen,
  Wand2,
  ScrollText,
  BookOpen,
  Check,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { LandingHeader } from '../components/LandingHeader';
import { LandingFooter } from '../components/LandingFooter';
import { SocialCard } from '../components/SocialCard';
import {
  InstagramGlyph,
  TikTokGlyph,
  FacebookGlyph,
  YoutubeGlyph,
} from '../components/SocialGlyphs';
import { InstagramEmbed } from '../components/InstagramEmbed';
import { Reveal } from '../components/Reveal';
import { AnimatedCosmicBackdrop } from '../components/AnimatedCosmicBackdrop';
import { ZodiacWheel } from '../components/ZodiacWheel';
import { SpiralOrbit } from '../components/SpiralOrbit';
import { SignsShowcase } from '../components/SignsShowcase';
import { FaqAccordion } from '../components/FaqAccordion';
import { MAPA_FAQ_ITEMS, CONSULTA_FAQ_ITEMS } from '../lib/faq-data';
import {
  BookMoreInfoToggle,
  BookMoreInfoContent,
  BookHighlightsGrid,
} from '../components/BookMoreInfo';
import { FloatingGlyphs } from '../components/FloatingGlyphs';
import { HeroGenerateFlow } from '../components/HeroGenerateFlow';
import { ChartResultView } from '../components/ChartResultView';
import { CurrentEphemerisTable } from '../components/CurrentEphemerisTable';
import { useGenerateFlow } from '../context/GenerateFlowContext';
import {
  EXTERNAL_LINKS,
  FEATURED_REELS,
  BOOK_REELS,
} from '../lib/external-links';
import type { AstralChart } from '../types/charts';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-offwhite">
      <LandingHeader />
      <AboutSection />
      <ConsultoriaSection />
      <HowItWorksSection />
      <HeroSection />
      <InterpretacaoSection />
      <ConsultaFaqSection />
      <BookSection />
      <BookReelsSection />
      <SignsSection />
      <EphemerisSection />
      <MapaFaqSection />
      <ReelsSection />
      <SocialSection />
      <FinalCtaSection />
      <WhatsappSection />
      <LandingFooter />
    </div>
  );
}

function AboutSection() {
  return (
    <section className="relative overflow-hidden bg-noturno">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero-background.webp')" }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(8,30,72,0.55) 0%, rgba(8,20,48,0.75) 55%, rgba(8,20,48,0.95) 100%)',
        }}
      />
      <AnimatedCosmicBackdrop variant="hero" />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-6 pt-20 pb-10 text-center sm:pt-28 sm:pb-14">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-bronze-light">
            Astrologia · Autoconhecimento · Direção
          </span>
          <h1 className="mt-5 font-display text-4xl font-black uppercase leading-[1.05] text-offwhite sm:text-6xl">
            José Antonio
            <br />
            <span className="bronze-gradient-text">Coutinho Vinhas</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-offwhite/80">
            Há mais de 40 anos traduzindo a linguagem dos astros em clareza,
            direção e autoconhecimento real.
          </p>
        </Reveal>

        <Reveal
          delay={180}
          className="mt-14 flex flex-col items-center gap-2 text-offwhite/50"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em]">
            Conheça minha trajetória
          </span>
          <span
            className="h-9 w-px bg-gradient-to-b from-offwhite/50 to-transparent"
            style={{ animation: 'float-soft 1.8s ease-in-out infinite' }}
            aria-hidden
          />
        </Reveal>
      </div>

      <div className="relative mx-auto max-w-5xl px-6 pb-20 sm:pb-28">
        <div className="grid gap-12 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-14">
          <Reveal direction="left" className="flex justify-center">
            <div className="relative flex shrink-0 items-center justify-center">
              <SpiralOrbit
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                size="clamp(230px, 32vw, 320px)"
                duration={80}
                opacity={0.55}
              />
              <div
                className="absolute h-52 w-52 rounded-full opacity-60 blur-xl sm:h-64 sm:w-64"
                style={{
                  background:
                    'conic-gradient(from 180deg, #C70039, #B8860B, #081E48, #C70039)',
                  animation: 'orbit-spin 12s linear infinite',
                }}
                aria-hidden
              />
              <img
                src="/images/jose-antonio-perfil.png"
                alt="Astrólogo José Antonio"
                className="relative h-52 w-52 rounded-full border-4 border-offwhite/90 object-cover shadow-2xl sm:h-64 sm:w-64"
              />
            </div>
          </Reveal>

          <Reveal
            direction="right"
            delay={100}
            className="text-center sm:text-left"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-bronze-light">
              O Astrólogo
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-offwhite sm:text-4xl">
              José Antonio Coutinho Vinhas
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-offwhite/70">
              Há mais de 40 anos, José Antonio estuda a Astrologia como um
              caminho de autoconhecimento e desenvolvimento da consciência.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-offwhite/70">
              Sua missão é auxiliar cada pessoa a compreender, com profundidade
              e clareza, a própria dinâmica interior: seus talentos, desafios,
              padrões emocionais e potenciais de realização.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-offwhite/70">
              Unindo sólida formação astrológica à compreensão da natureza
              humana, transforma a linguagem simbólica do mapa astral em um
              instrumento de reflexão, crescimento e escolhas mais conscientes.
            </p>

            <div className="mx-auto mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:justify-start">
              <span className="inline-flex items-center rounded-full border border-offwhite/15 bg-offwhite/5 px-3.5 py-1.5 text-xs font-medium text-offwhite/80">
                +40 anos de estudo e experiência
              </span>
              <span className="inline-flex items-center rounded-full border border-offwhite/15 bg-offwhite/5 px-3.5 py-1.5 text-xs font-medium text-offwhite/80">
                Astrólogo
              </span>
            </div>
            <p className="mx-auto mt-2 text-xs text-offwhite/55 sm:mx-0">
              Também psicólogo e tarólogo
            </p>

            <div className="mx-auto mt-8 h-px w-20 bg-gradient-to-r from-bronze to-bronze-light sm:mx-0" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function HeroSection() {
  const [generatedChart, setGeneratedChart] = useState<AstralChart | null>(
    null
  );

  const resetFlow = () => {
    setGeneratedChart(null);
  };

  const heroBullets = [
    'Planetas, casas e aspectos calculados com precisão',
    'Dados astrológicos organizados com legendas para facilitar a identificação',
  ];

  return (
    <section className="relative overflow-hidden bg-noturno">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero-background.webp')" }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(8,30,72,0.75) 0%, rgba(14,42,94,0.85) 100%)',
        }}
      />
      <AnimatedCosmicBackdrop variant="hero" />

      {generatedChart ? (
        <div
          id="gerar-mapa"
          className="relative mx-auto max-w-6xl scroll-mt-20 px-6 py-16 lg:py-20"
        >
          <div className="mb-8 flex flex-col gap-4 rounded-2xl bg-offwhite/10 p-5 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-bronze-light">
                Mapa gerado com sucesso
              </span>
              <h2 className="mt-1 font-display text-2xl font-semibold text-offwhite">
                {generatedChart.name}
              </h2>
              <p className="mt-1 text-sm text-offwhite/60">
                {new Date(
                  generatedChart.birthYear,
                  generatedChart.birthMonth - 1,
                  generatedChart.birthDay
                ).toLocaleDateString('pt-BR', {
                  day: '2-digit',
                  month: 'long',
                  year: 'numeric',
                })}{' '}
                às {String(generatedChart.birthHour).padStart(2, '0')}:
                {String(generatedChart.birthMin).padStart(2, '0')} ·{' '}
                {generatedChart.city}
              </p>
            </div>
            <div className="flex shrink-0 gap-3">
              <Link
                to="/meus-mapas"
                className="inline-flex items-center gap-1.5 rounded-xl border border-offwhite/20 bg-offwhite/5 px-4 py-2.5 text-sm font-semibold text-offwhite transition-all hover:bg-offwhite/10"
              >
                Meus mapas
              </Link>
              <button
                type="button"
                onClick={resetFlow}
                className="inline-flex items-center gap-1.5 rounded-xl bg-marte px-4 py-2.5 text-sm font-semibold text-offwhite transition-all hover:bg-marte-dark"
              >
                <Sparkles size={16} />
                Gerar outro mapa
              </button>
            </div>
          </div>

          <div
            className="rounded-3xl bg-offwhite p-4 sm:p-6"
            style={{ animation: 'rise-fade 0.4s ease-out' }}
          >
            <ChartResultView chart={generatedChart} />
          </div>
        </div>
      ) : (
        <div
          id="gerar-mapa"
          className="relative mx-auto grid max-w-6xl scroll-mt-20 gap-y-14 lg:gap-x-20 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-24"
        >
          <div
            className="order-1 text-center lg:hidden"
            style={{ animation: 'rise-fade 0.5s ease-out' }}
          >
            {/* mobile */}
            <h1 className="font-display text-4xl font-black uppercase leading-[1.05] text-offwhite sm:text-5xl">
              <span className="bronze-gradient-text">Mapa astral</span>
              <br />
              gratuito
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-offwhite/70 sm:text-lg">
              Descubra o posicionamento dos astros no momento do seu nascimento.
            </p>
          </div>

          <div
            className="order-2 w-full lg:order-none lg:col-start-2 lg:row-start-1"
            style={{ animation: 'rise-fade 0.5s ease-out 0.1s both' }}
          >
            <div className="relative isolate mx-auto grid w-full max-w-sm place-items-center">
              <ZodiacWheel
                className="pointer-events-none col-start-1 row-start-1 aspect-square w-[170%] max-w-none opacity-70 sm:w-[155%]"
                glyphSize={24}
              />
              <div className="relative z-10 col-start-1 row-start-1 w-full">
                <HeroGenerateFlow onGenerated={setGeneratedChart} />
              </div>
            </div>
          </div>

          <div className="order-3 text-center lg:hidden">
            <ul className="mx-auto flex w-fit flex-col items-start gap-2.5 text-left">
              {heroBullets.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[15px] text-offwhite/80"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-bronze/20 text-bronze-light">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex items-stretch gap-4 rounded-2xl bg-offwhite/5 p-3 text-left">
              <img
                src="/images/jose-antonio.jpg"
                alt="Astrólogo José Antonio Coutinho Vinhas"
                className="w-24 shrink-0 rounded-xl object-cover sm:w-28"
                style={{ objectPosition: 'center top' }}
              />
              <div className="flex flex-1 flex-col justify-center py-1">
                <p className="font-display text-base font-bold text-bronze-light sm:text-lg">
                  José Antonio
                </p>
                <p className="mt-1 text-sm leading-snug text-offwhite/60">
                  Astrólogo com mais de 40 anos de estudo e experiência.
                </p>
                <a
                  href={EXTERNAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-lg border border-offwhite/20 px-4 py-1.5 text-xs font-semibold text-offwhite transition-all hover:bg-offwhite/10"
                >
                  Marcar consulta
                </a>
              </div>
            </div>
          </div>

          <div
            className="hidden lg:col-start-1 lg:row-start-1 lg:flex lg:flex-col lg:text-left"
            style={{ animation: 'rise-fade 0.5s ease-out' }}
          >
            {/* desktop */}
            <h1 className="font-display text-5xl font-black uppercase leading-[1.05] text-offwhite">
              <span className="bronze-gradient-text">Mapa astral</span>
              <br />
              gratuito
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-offwhite/70">
              Descubra o posicionamento dos astros no momento do seu nascimento.
            </p>

            <ul className="mt-6 flex w-fit flex-col items-start gap-2.5">
              {heroBullets.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[15px] text-offwhite/80"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-bronze/20 text-bronze-light">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex items-stretch gap-4 rounded-2xl bg-offwhite/5 p-3 text-left">
              <img
                src="/images/jose-antonio.jpg"
                alt="Astrólogo José Antonio Coutinho Vinhas"
                className="w-24 shrink-0 rounded-xl object-cover sm:w-28"
                style={{ objectPosition: 'center top' }}
              />
              <div className="flex flex-1 flex-col justify-center py-1">
                <p className="font-display text-base font-bold text-bronze-light sm:text-lg">
                  José Antonio
                </p>
                <p className="mt-1 text-sm leading-snug text-offwhite/60">
                  Astrólogo com mais de 40 anos de estudo e experiência.
                </p>
                <a
                  href={EXTERNAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-lg border border-offwhite/20 px-4 py-1.5 text-xs font-semibold text-offwhite transition-all hover:bg-offwhite/10"
                >
                  Marcar consulta
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function InterpretacaoSection() {
  return (
    <section className="relative overflow-hidden bg-noturno py-20 sm:py-28">
      <AnimatedCosmicBackdrop variant="about" />
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-bronze-light">
            O próximo passo
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-offwhite sm:text-4xl">
            Seu mapa astral foi calculado.
            <br />
            Agora vem a parte mais importante.
          </h2>
        </Reveal>

        <Reveal delay={100} className="mt-8 space-y-4 text-left sm:text-center">
          <p className="text-base leading-relaxed text-offwhite/75">
            O cálculo do mapa astral revela com precisão a posição dos planetas,
            dos signos, das casas e dos principais aspectos no exato momento do
            seu nascimento.
          </p>
          <p className="text-base leading-relaxed text-offwhite/75">
            Mas esses dados são apenas o começo.
            <br />O verdadeiro valor do mapa astral está na interpretação.
          </p>
          <p className="text-base leading-relaxed text-offwhite/75">
            É ela que revela como essas energias se manifestam na sua
            personalidade, nos seus relacionamentos, na sua carreira, nos
            desafios que se repetem ao longo da vida e nos potenciais que talvez
            você ainda nem tenha descoberto.
          </p>
          <p className="text-base leading-relaxed text-offwhite/75">
            Nenhum mapa astral é igual a outro. E nenhuma interpretação deveria
            ser baseada em significados prontos ou generalizações.
          </p>
          <p className="text-base leading-relaxed text-offwhite/75">
            Há mais de 40 anos, dedico-me a traduzir a linguagem simbólica da
            Astrologia de forma clara, profunda e personalizada, ajudando cada
            pessoa a compreender a própria história com mais consciência e
            direção.
          </p>
          <p className="text-base font-medium leading-relaxed text-offwhite">
            Mais do que explicar o seu mapa, a Consultoria Astrológica permite
            que você compreenda a si mesmo.
          </p>
        </Reveal>

        <Reveal delay={180} className="mt-10">
          <a
            href={EXTERNAL_LINKS.whatsapp}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-xl bg-marte px-6 py-3.5 text-[15px] font-semibold text-offwhite transition-transform hover:scale-[1.02] active:scale-[0.99]"
            style={{ animation: 'btn-pulse 2.2s ease-in-out infinite' }}
          >
            <Sparkles size={18} />
            Agende sua Consultoria Astrológica
          </a>
          <p className="mt-3 text-sm text-offwhite/60">
            Descubra o verdadeiro significado do seu mapa.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      icon: <UserRoundPen size={20} />,
      title: 'Informe seus dados',
      text: 'Nome, data, horário e cidade de nascimento — a matéria-prima do seu mapa.',
    },
    {
      icon: <Wand2 size={20} />,
      title: 'Calculamos seu mapa',
      text: 'Planetas, casas e aspectos são calculados com precisão astronômica.',
    },
    {
      icon: <Orbit size={20} />,
      title: 'Veja sua roda astral',
      text: 'Visualize seu mapa em uma roda interativa, com todos os detalhes explicados.',
    },
  ];

  return (
    <section
      id="como-funciona"
      className="relative overflow-hidden bg-offwhite py-20 sm:py-28"
    >
      <FloatingGlyphs />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal className="mb-14 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-bronze">
            Como funciona
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-noturno sm:text-4xl">
            Seu mapa astral em 3 passos
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-ink-soft">
            Simples, rápido e gratuito. Leva menos de um minuto para gerar o
            mapa completo.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 100}>
              <div className="relative flex flex-col items-center gap-4 rounded-2xl border border-line bg-white p-8 text-center">
                <span className="absolute -top-4 flex h-8 w-8 items-center justify-center rounded-full bg-marte text-sm font-bold text-offwhite">
                  {index + 1}
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-bronze-light/40 text-bronze">
                  {step.icon}
                </span>
                <h3 className="font-display text-lg font-semibold text-noturno">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-soft">
                  {step.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function EphemerisSection() {
  return (
    <section
      id="efemerides"
      className="relative overflow-hidden bg-offwhite py-20 sm:py-28"
    >
      <FloatingGlyphs />
      <div className="relative mx-auto max-w-3xl px-6">
        <Reveal className="mb-10 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-bronze">
            Céu de hoje
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-noturno sm:text-4xl">
            Posições atuais dos planetas
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-ink-soft">
            Confira as efemérides em tempo real: o signo e o grau em que cada
            planeta se encontra neste exato momento.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <CurrentEphemerisTable />
        </Reveal>
      </div>
    </section>
  );
}

function MapaFaqSection() {
  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-offwhite py-20 sm:py-28"
    >
      <FloatingGlyphs />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal className="mb-12 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-bronze">
            Perguntas frequentes
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-noturno sm:text-4xl">
            Tire suas dúvidas sobre o mapa astral
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <FaqAccordion items={MAPA_FAQ_ITEMS} />
        </Reveal>
      </div>
    </section>
  );
}

function ConsultoriaSection() {
  const mapItems = [
    {
      icon: <Orbit size={18} />,
      title: 'Planetas e signos',
      text: 'A posição exata do Sol, da Lua e de todos os planetas no momento do seu nascimento.',
    },
    {
      icon: <Compass size={18} />,
      title: 'As 12 casas astrológicas',
      text: 'A distribuição dos planetas pelas áreas da vida representadas em seu mapa.',
    },
    {
      icon: <Sparkles size={18} />,
      title: 'Aspectos planetários',
      text: 'Os principais ângulos e conexões entre os planetas, calculados com precisão.',
    },
    {
      icon: <ScrollText size={18} />,
      title: 'Mapas salvos',
      text: 'Armazene gratuitamente quantos mapas desejar em sua conta e consulte-os sempre que precisar.',
    },
    {
      icon: <Sparkles size={18} />,
      title: 'Interpretação personalizada (Consultoria Astrológica)',
      text: 'O cálculo mostra como o céu estava no momento do seu nascimento. A Consultoria Astrológica revela o que esse céu significa para a sua vida.',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-noturno py-20 sm:py-24">
      <AnimatedCosmicBackdrop variant="about" />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal className="mb-12 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-bronze">
            O que você recebe
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-offwhite sm:text-4xl">
            Um mapa astral completo
          </h2>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {mapItems.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 80}
              className={
                index === 4 ? 'sm:col-span-2 lg:col-span-4' : undefined
              }
            >
              <div
                className={`flex h-full flex-col gap-3 rounded-2xl border p-6 ${
                  index === 4
                    ? 'border-bronze-light/30 bg-bronze-light/10 sm:flex-row sm:items-center'
                    : 'border-offwhite/10 bg-offwhite/5'
                }`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-bronze-light/20 text-bronze-light">
                  {item.icon}
                </span>
                <div className="flex-1">
                  <h3 className="font-display text-base font-semibold text-offwhite">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-offwhite/65">
                    {item.text}
                  </p>
                </div>
                {index === 4 && (
                  <a
                    href={EXTERNAL_LINKS.whatsapp}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-2 inline-flex shrink-0 items-center gap-2 rounded-xl bg-marte px-5 py-2.5 text-sm font-semibold text-offwhite transition-all hover:bg-marte-dark sm:mt-0"
                  >
                    Marcar consulta
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ConsultaFaqSection() {
  return (
    <section
      id="faq-consultoria"
      className="relative overflow-hidden bg-offwhite py-20 sm:py-28"
    >
      <FloatingGlyphs />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal className="mb-12 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-bronze">
            Consulta com José Antonio
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-noturno sm:text-4xl">
            Dúvidas sobre a Consulta Astrológica
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <FaqAccordion items={CONSULTA_FAQ_ITEMS} />
        </Reveal>
      </div>
    </section>
  );
}

function WhatsappSection() {
  return (
    <section className="bg-marte py-16 sm:py-20">
      <Reveal className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-center">
        <span
          className="flex h-14 w-14 items-center justify-center rounded-full bg-offwhite/15"
          style={{ animation: 'float-soft 4s ease-in-out infinite' }}
        >
          <MessageCircle size={26} className="text-offwhite" />
        </span>
        <h2 className="font-display text-2xl font-semibold text-offwhite sm:text-3xl">
          Quer uma leitura personalizada do seu mapa?
        </h2>
        <p className="max-w-xl text-offwhite/85">
          Marque sua consulta diretamente pelo WhatsApp e aprofunde a
          interpretação do seu mapa astral com José Antonio.
        </p>
        <a
          href={EXTERNAL_LINKS.whatsapp}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-2 rounded-xl bg-offwhite px-6 py-3.5 text-[15px] font-semibold text-marte transition-transform hover:scale-[1.02] active:scale-[0.99]"
          style={{ animation: 'btn-pulse-light 2.2s ease-in-out infinite' }}
        >
          <MessageCircle size={18} />
          Marcar consulta no WhatsApp
        </a>
      </Reveal>
    </section>
  );
}

function BookSection() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section id="livro" className="bg-offwhite pb-20 pt-16 sm:pb-28 sm:pt-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="overflow-hidden rounded-2xl border border-line bg-white p-8 sm:p-10">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-start">
            <div className="mx-auto shrink-0 sm:mx-0">
              <img
                src="/images/capa-livro-2026.png"
                alt="Capa do livro Guia Astrológico 2026: O Ano da Conquista"
                className="w-32 rounded-md drop-shadow-lg sm:w-40"
              />
            </div>

            <div className="flex-1 text-center sm:text-left">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-bronze">
                Compreenda os grandes ciclos de 2026
              </span>
              <h2 className="mt-2 font-display text-xl font-semibold text-noturno sm:text-2xl">
                Guia Astrológico 2026 – O Ano da Conquista
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Conhecer o seu mapa astral revela quem você é. Compreender os
                grandes movimentos do céu mostra como 2026 poderá influenciar a
                sua jornada.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                No Guia Astrológico 2026, José Antonio reúne previsões
                astrológicas fundamentadas nos principais ciclos do ano e as
                traduz em uma linguagem clara, simbólica e estratégica, ajudando
                você a reconhecer oportunidades, enfrentar desafios e tomar
                decisões com mais consciência.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                Mais do que prever acontecimentos, este guia mostra como
                utilizar o conhecimento astrológico para se preparar melhor para
                eles.
              </p>
              <p className="mt-3 text-sm font-medium leading-relaxed text-noturno">
                Porque, em 2026, força sem estratégia é apenas desgaste.
              </p>

              <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-start">
                <Link
                  to="/livros"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-marte px-5 py-2.5 text-sm font-semibold text-offwhite transition-all hover:bg-marte-dark"
                  style={{ animation: 'btn-pulse 2.2s ease-in-out infinite' }}
                >
                  <BookOpen size={16} />
                  Comprar livro
                </Link>
                <a
                  href={EXTERNAL_LINKS.bookHotmart}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-noturno/15 px-5 py-2.5 text-sm font-semibold text-noturno transition-all hover:bg-noturno/5"
                >
                  Comprar na Hotmart
                </a>
                <BookMoreInfoToggle
                  open={showMore}
                  onToggle={() => setShowMore((v) => !v)}
                />
              </div>
            </div>
          </div>

          <BookHighlightsGrid className="mt-8 border-t border-line pt-8" />

          {showMore && <BookMoreInfoContent />}
        </Reveal>
      </div>
    </section>
  );
}

function BookReelsSection() {
  return (
    <section className="bg-offwhite pb-20 sm:pb-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-10 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-bronze">
            Direto do Instagram
          </span>
          <h2 className="mt-3 font-display text-2xl font-semibold text-noturno sm:text-3xl">
            Reels que ilustram o livro
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-ink-soft">
            Alguns vídeos de José Antonio comentando os temas do Guia
            Astrológico 2026: O Ano da Conquista.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BOOK_REELS.map((reel, index) => (
            <Reveal key={reel.shortcode || index} delay={index * 100}>
              <InstagramEmbed
                shortcode={reel.shortcode}
                caption={reel.caption}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SignsSection() {
  return (
    <section
      id="signos"
      className="relative overflow-hidden bg-offwhite py-20 sm:py-28"
    >
      <FloatingGlyphs />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal className="mb-12 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-bronze">
            O zodíaco
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-noturno sm:text-4xl">
            Os 12 Caminhos da Alma: a luz e a sombra do zodíaco
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-ink-soft">
            Na Astrologia Psicológica, o mapa não é um destino, mas um caminho
            de consciência. Cada signo representa uma força viva que, se
            consciente, transforma-se em potencialidade e luz; se inconsciente,
            manifesta-se como sombra, medos e padrões repetitivos.
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-base text-ink-soft">
            A sombra não é um defeito, mas tudo o que ainda não integramos:
            nossas defesas e feridas. O autoconhecimento é o convite para
            responder à pergunta essencial de cada signo. Descubra agora a
            essência mais profunda do seu signo solar.
          </p>
          <p className="mx-auto mt-4 max-w-lg text-sm font-medium text-bronze">
            Passe o mouse ou toque em cada signo para ler suas principais
            características de luz e sombra.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <SignsShowcase />
        </Reveal>
      </div>
    </section>
  );
}

function ReelsSection() {
  return (
    <section className="relative overflow-hidden bg-noturno py-20 sm:py-28">
      <AnimatedCosmicBackdrop variant="reels" />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal className="mb-12 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-bronze">
            Direto do Instagram
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-offwhite sm:text-4xl">
            Veja os últimos reels
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-offwhite/70">
            Um pouco do conteúdo astrológico que José Antonio compartilha todos
            os dias no Instagram.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_REELS.map((reel, index) => (
            <Reveal key={reel.shortcode || index} delay={index * 100}>
              <InstagramEmbed
                shortcode={reel.shortcode}
                caption={reel.caption}
              />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <a
            href={EXTERNAL_LINKS.instagram}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-xl border border-offwhite/20 bg-offwhite/5 px-6 py-3 text-sm font-semibold text-offwhite transition-all hover:bg-offwhite/10"
          >
            <InstagramGlyph className="h-4 w-4" />
            Ver mais no @astrologojoseantonio
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function SocialSection() {
  const socials = [
    {
      href: EXTERNAL_LINKS.instagram,
      icon: <InstagramGlyph className="h-5 w-5" />,
      label: 'Instagram',
      handle: '@astrologojoseantonio',
      accent: 'marte' as const,
    },
    {
      href: EXTERNAL_LINKS.tiktok,
      icon: <TikTokGlyph className="h-5 w-5" />,
      label: 'TikTok',
      handle: '@astrologojoseantonio',
      accent: 'noturno' as const,
    },
    {
      href: EXTERNAL_LINKS.facebook,
      icon: <FacebookGlyph className="h-5 w-5" />,
      label: 'Facebook',
      handle: 'Astrólogo José Antonio',
      accent: 'noturno' as const,
    },
    {
      href: EXTERNAL_LINKS.youtube,
      icon: <YoutubeGlyph className="h-5 w-5" />,
      label: 'YouTube',
      handle: '@astrologojoseantonio',
      accent: 'marte' as const,
    },
    {
      href: EXTERNAL_LINKS.bioSite,
      icon: <Link2 size={20} />,
      label: 'Todos os links',
      handle: 'bio.site/astrologo.joseantonio',
      accent: 'bronze' as const,
    },
  ];

  return (
    <section
      id="redes"
      className="relative overflow-hidden bg-offwhite py-20 sm:py-28"
    >
      <FloatingGlyphs />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal className="mb-12 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-bronze">
            Acompanhe
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-noturno sm:text-4xl">
            Conteúdo astrológico todos os dias
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-ink-soft">
            Previsões, bastidores e reflexões astrológicas nas redes sociais do
            astrólogo José Antonio.
          </p>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {socials.map((social, index) => (
            <Reveal key={social.label} delay={index * 60}>
              <SocialCard {...social} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCtaSection() {
  const { openFlow } = useGenerateFlow();

  return (
    <section className="relative overflow-hidden bg-noturno py-20 sm:py-28">
      <AnimatedCosmicBackdrop variant="hero" />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-8 px-6 text-center">
        <ZodiacWheel className="aspect-square w-40 sm:w-48" />

        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-bronze">
            É gratuito e leva menos de um minuto
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold text-offwhite sm:text-4xl">
            Seu mapa astral está esperando pelos astros certos.
          </h2>
        </div>

        <button
          type="button"
          onClick={openFlow}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-marte px-8 py-4 text-base font-semibold text-offwhite transition-all hover:bg-marte-dark hover:shadow-lg hover:shadow-marte/30 active:scale-[0.99]"
          style={{ animation: 'btn-pulse 2.2s ease-in-out infinite' }}
        >
          <Sparkles size={20} />
          Gere seu mapa astral gratuito
        </button>
      </div>
    </section>
  );
}
