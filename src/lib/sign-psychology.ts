export interface SignPsychology {
  title: string;
  luz: string;
  sombra: string;
}

export const SIGN_PSYCHOLOGY: Record<string, SignPsychology> = {
  Aries: {
    title: 'O nascimento da individualidade',
    luz: 'Áries representa o primeiro impulso da vida, o instante em que a alma afirma sua existência. Mais do que coragem, este signo simboliza a iniciativa de abrir caminhos inéditos e agir sem depender de aprovação. Arianos irradiam uma autenticidade contagiante que gera movimento ao seu redor. Quando essa energia está consciente, inspira outras pessoas a vencerem a inércia e descobrirem a própria coragem.',
    sombra:
      'Por trás da aparente coragem, Áries carrega a sensação inconsciente de que precisa lutar para merecer seu espaço. Essa urgência o faz agir defensivamente e transformar diferenças em confrontos. Seu verdadeiro aprendizado não é vencer, mas descobrir que afirmar quem você é não exige destruir o outro. A coragem mais elevada nasce quando firmeza e respeito caminham juntos.',
  },
  Taurus: {
    title: 'O valor da permanência',
    luz: 'Touro representa tudo o que cria raízes, transformando ideias em matéria e esforço em estabilidade. Seu talento não está em conquistar, mas em preservar. Enquanto outros desistem, Touro permanece, construindo relações e projetos com paciência e constância. Sua presença transmite tanta segurança que faz o mundo ao redor sentir que finalmente encontrou um lugar para descansar.',
    sombra:
      'A mesma força que gera estabilidade pode criar prisões invisíveis: o maior medo de Touro é descobrir que consegue viver sem o que julgava indispensável. Por apego ao conhecido, o signo muitas vezes permanece em relações esgotadas ou trabalhos sem sentido. Sua verdadeira liberdade começa quando entende que segurança não nasce da posse, mas da confiança de que continuará inteiro mesmo após deixar ir o que não faz mais sentido.',
  },
  Gemini: {
    title: 'O diálogo da consciência',
    luz: 'Gêmeos representa o despertar da inteligência, transformando curiosidade em conhecimento e estabelecendo conexões invisíveis. Sua mente aprende rápido, comunica com facilidade e simplifica ideias complexas. O segredo desse arquétipo é que ele raramente pensa sozinho: dentro de si há um diálogo permanente onde uma parte observa e acredita, enquanto a outra questiona e levanta novas possibilidades. É dessa conversa interna que nasce sua extraordinária criatividade.',
    sombra:
      'Quando o diálogo interno se desequilibra, surge a dispersão: a mente gera tantas opções que decidir parece impossível. O que o mundo vê como indecisão é um excesso de caminhos competindo entre si. Pelo medo de fechar portas, Gêmeos corre o risco de nunca avançar. Sua evolução real começa quando compreende que escolher um rumo não anula as outras possibilidades, mas sim direciona sua energia para o que merece profundidade.',
  },
  Cancer: {
    title: 'A memória da alma',
    luz: 'Como guardião da vida emocional, Câncer enxerga além dos fatos: capta o clima, os silêncios e o que nunca foi dito. Sua sensibilidade funciona como um radar de acolhimento e proteção. Longe de ser frágil, sua verdadeira força está no poder de transformar o próprio afeto em um lugar seguro para o outro existir.',
    sombra:
      'Quem sente muito também guarda tudo: palavras, ausências e feridas. Preso ao passado, Câncer vive de lembranças, protegendo ausências e sustentando dores que já cumpriram sua função. Seu desafio não é deixar de sentir, mas aceitar que amadurecer exige permitir o fim de algumas histórias. A verdadeira segurança não está no que ficou para trás, mas na coragem de construir um novo lar dentro de si.',
  },
  Leo: {
    title: 'A coragem de brilhar',
    luz: 'Leão representa o despertar para o próprio brilho. Força criativa que nasce do coração, esse arquétipo não busca dominar, mas irradiar presença. Quando integrado, transmite entusiasmo e generosidade, pois seu lugar no mundo não exige diminuir ninguém: seu verdadeiro poder está em despertar o brilho daqueles ao seu redor.',
    sombra:
      'Por trás da luz de Leão existe uma dor silenciosa: o medo de deixar de ser importante. Quando o orgulho vira armadura contra a indiferença, o brilho deixa de ser natural e passa a ser um pedido de aprovação. Seu verdadeiro reinado começa quando ele entende que seu valor não depende de aplausos ou do silêncio. Quem encontra a própria luz não disputa o palco; o Sol brilha mesmo sem espectadores.',
  },
  Virgo: {
    title: 'A sabedoria do aperfeiçoamento',
    luz: 'Virgem representa a inteligência que organiza a vida e enxerga os mínimos detalhes. Movido pelo desejo genuíno de tornar tudo mais verdadeiro, eficiente e útil, sua vocação é servir: trazer ordem ao caos e transformar intenções em resultados concretos. Quando essa energia floresce, torna-se uma presença indispensável.',
    sombra:
      'Por trás da busca pela perfeição, Virgem esconde a crença de que seu valor depende de nunca errar. Essa cobrança gera uma ansiedade silenciosa, que o faz suportar fardos além do limite saudável até o esgotamento. Sua grande lição é descobrir que excelência não exige autocrueldade e que cuidar do outro não justifica o abandono de si. Ao aprender isso, Virgem troca a perfeição pela inteireza.',
  },
  Libra: {
    title: 'A arte do encontro',
    luz: 'Libra nasce do encontro. É o signo que compreende que ninguém cresce sozinho. Usa sua inteligência para ouvir, negociar e construir pontes. Para Libra, a verdadeira elegância não está na aparência, mas na justiça e na forma como tratamos uns aos outros. Em sua essência, torna-se o conciliador capaz de transformar conflitos em cooperação.',
    sombra:
      'O preço de colocar a paz acima da verdade é o desaparecimento de si. Pelo medo de arriscar os vínculos, Libra cede, agrada e silencia. Essa harmonia artificial acumula ressentimento e revela um equilíbrio feito de renúncias. Sua missão não é evitar conflitos, mas construir relações autênticas onde ninguém precise se anular para ser amado. Paz sem autenticidade é apenas silêncio.',
  },
  Scorpio: {
    title: 'O poder da transformação',
    luz: 'Escorpião representa a coragem de encarar crises, dores e perdas que a maioria evita. É o signo da profundidade e da regeneração, cuja verdade não aceita máscaras. Quando integrado, decodifica a natureza humana e renasce diante de mudanças radicais, pois compreende que algumas versões de nós precisam morrer para que outras possam nascer.',
    sombra:
      'Quem enxerga com profundidade também teme profundamente. O maior medo de Escorpião é perder o controle e se sentir vulnerável. Para evitar essa dor, ergue muralhas: desconfia, testa e esconde o que sente, transformando sua intensidade em autossabotagem. Sua verdadeira alquimia acontece quando entende que confiar não é anular o risco, mas ter a coragem de amar por inteiro.',
  },
  Sagittarius: {
    title: 'A busca da verdade',
    luz: 'Sagitário representa a busca humana por sentido. É o arquétipo que olha para o horizonte em busca de expansão, filosofia e verdade. Sagitário inspira porque enxerga possibilidades onde outros veem limitações, espalhando um entusiasmo que prova que a vida é maior que os nossos medos. Integrado, torna-se um guia natural, capaz de ampliar visões sem impor crenças.',
    sombra:
      'A busca por um grande propósito pode afastar Sagitário do presente, projetando a felicidade no amanhã e ignorando a simplicidade do cotidiano. Ao apaixonar-se pelas próprias convicções, o signo deixa de procurar a verdade para defender certezas. Sua evolução acontece quando entende que sabedoria não é ter respostas, mas continuar fazendo perguntas.',
  },
  Capricorn: {
    title: 'A força que aprende a descansar',
    luz: 'Capricórnio simboliza a construção daquilo que permanece. Ciente de que grandes resultados exigem disciplina, constância e responsabilidade, este arquétipo persiste onde outros desistem. Sua força é silenciosa: não faz barulho, mas sustenta. Por transmitir firmeza e compromisso, torna-se uma referência natural de estabilidade.',
    sombra:
      'Por trás da imagem de força, Capricórnio esconde a dificuldade de precisar de alguém. Por medo de demonstrar fragilidade, resolve tudo sozinho e confunde produtividade com proteção, acreditando que só merece amor se for indispensável. Sua libertação acontece quando descobre que a vulnerabilidade não destrói sua autoridade, mas transforma respeito em intimidade.',
  },
  Aquarius: {
    title: 'A liberdade que aproxima',
    luz: 'Aquário representa a mente que ousa imaginar um mundo diferente. É o signo da inovação e da liberdade de pensamento, cuja inteligência antecipa tendências e rejeita respostas prontas. Sua maior riqueza não está na originalidade isolada, mas na capacidade de colocar sua visão a serviço do coletivo. Integrado, compartilha conhecimento e inspira transformações que beneficiam o todo.',
    sombra:
      'O paradoxo de Aquário é defender a liberdade, mas temê-la na intimidade. Por medo de que a proximidade emocional limite sua autonomia, o signo afasta quem se torna importante, usando o intelecto como armadura: tudo compreende, pouco sente. Sua grande virada acontece ao descobrir que liberdade e vínculo não são opostos.',
  },
  Pisces: {
    title: 'A consciência da unidade',
    luz: 'Peixes encerra a jornada zodiacal com a consciência de que tudo está conectado. Movido por compaixão e sensibilidade, o signo enxerga significados e emoções onde outros veem apenas fatos e palavras. Sua intuição nasce dessa permeabilidade diante da vida. Quando essa energia floresce, Peixes acolhe, inspira e cura, lembrando ao mundo que a verdadeira força também reside na delicadeza.',
    sombra:
      'Sentir o mundo tem um preço: Peixes absorve dores alheias e confunde compaixão com sacrifício. Quando a realidade pesa, o signo recorre ao escapismo e à fantasia para aliviar o sofrimento. Seu maior aprendizado é descobrir que a espiritualidade acontece dentro da vida, não fora dela.',
  },
};
