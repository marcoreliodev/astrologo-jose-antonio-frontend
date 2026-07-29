import { EXTERNAL_LINKS } from "./external-links";

export interface FaqItem {
  question: string;
  answer: string;
  cta?: {
    label: string;
    href: string;
  };
}

export const MAPA_FAQ_ITEMS: FaqItem[] = [
  {
    question: "O que é o mapa astral?",
    answer:
      "É o retrato do céu no exato momento em que você nasceu. A partir da sua data, horário e cidade de nascimento, calculamos a posição dos planetas, as casas e os aspectos entre eles — e traduzimos tudo isso em uma leitura sobre suas tendências, talentos e desafios.",
  },
  {
    question: "Do que eu preciso para gerar o meu mapa?",
    answer:
      "Só três informações: data de nascimento, horário exato e a cidade onde você nasceu. Com isso o sistema já calcula seu mapa completo em segundos.",
  },
  {
    question: "Não sei o horário exato do meu nascimento. Ainda dá para gerar o mapa?",
    answer:
      "Sem o horário exato não é possível calcular com precisão o ascendente e as casas astrológicas. Recomendamos consultar a certidão de nascimento ou o hospital onde você nasceu antes de gerar o mapa.",
  },
  {
    question: "O mapa astral gratuito é completo?",
    answer:
      "Sim — o mapa gratuito traz todos os planetas, casas e aspectos calculados com precisão astronômica. Para uma leitura aprofundada e personalizada, você pode marcar uma consulta com José Antonio.",
    cta: {
      label: "Marcar consulta no WhatsApp",
      href: EXTERNAL_LINKS.whatsapp,
    },
  },
  {
    question: "Posso gerar o mapa de outras pessoas, como filhos ou familiares?",
    answer:
      "Pode sim. Sua conta permite salvar quantos mapas você quiser — o seu, de familiares ou amigos — e consultá-los sempre que precisar.",
  },
];

export const CONSULTA_FAQ_ITEMS: FaqItem[] = [
  {
    question: "Como faço para marcar minha consulta?",
    answer:
      "Todos os agendamentos são feitos de forma rápida e direta pelo meu WhatsApp profissional. Basta clicar no botão do WhatsApp disponível aqui no site para verificarmos a disponibilidade de agenda para atendimentos online ou presenciais em Brasília - DF.",
    cta: {
      label: "Marcar consulta no WhatsApp",
      href: EXTERNAL_LINKS.whatsapp,
    },
  },
  {
    question: "Como funcionam os pagamentos?",
    answer:
      "Os valores são informados no momento do agendamento via WhatsApp. O pagamento deve ser feito de forma prévia (via PIX) para garantir a reserva do seu horário, pois a consulta exige que eu faça o estudo minucioso e a preparação antecipada do seu Mapa Astral antes do nosso encontro.",
  },
  {
    question: "O atendimento é confidencial?",
    answer:
      "Sim, 100% confidencial. O sigilo sobre as informações abordadas durante a leitura do seu mapa é absoluto. Além disso, as consultas não podem ser gravadas sem a autorização prévia de ambas as partes.",
  },
  {
    question: "A astrologia traz respostas definitivas para o meu futuro?",
    answer:
      "Não. A Astrologia é uma ferramenta poderosa de aconselhamento e autoconhecimento, que aponta tendências e os melhores caminhos. No entanto, as previsões não são inflexíveis, pois o seu livre-arbítrio e as suas escolhas pessoais são sempre soberanos.",
  },
  {
    question: "Como devo me preparar para a consulta?",
    answer:
      "Escolha um local tranquilo, com boa conexão de internet para as consultas online, em que você se sinta seguro e não seja interrompido durante o atendimento. Além disso, reserve entre 1h e 1h30min (dependendo da leitura escolhida) para mergulharmos no seu mapa.",
  },
];
