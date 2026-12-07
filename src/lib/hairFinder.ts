import { PRODUCT_LINES } from "../data/audiences";

/**
 * Guia "Qual cabelo é pra mim?" do varejo.
 *
 * Quatro perguntas simples levam a uma ou duas linhas do catálogo e a uma
 * mensagem pronta para o WhatsApp. A sugestão é só um ponto de partida: a
 * escolha final é confirmada com a Val no atendimento.
 */
export interface FinderOption {
  id: string;
  label: string;
}

export interface FinderQuestion {
  id: "cor" | "comprimento" | "textura" | "metodo";
  title: string;
  hint: string;
  options: FinderOption[];
}

export const FINDER_QUESTIONS: FinderQuestion[] = [
  {
    id: "cor",
    title: "Qual é a cor do seu cabelo hoje?",
    hint: "Ajuda a escolher um tom que se misture ao seu.",
    options: [
      { id: "castanho-escuro", label: "Castanho escuro ou preto" },
      { id: "castanho-claro", label: "Castanho médio ou claro" },
      { id: "loiro", label: "Loiro ou com luzes" },
      { id: "nao-sei", label: "Não sei dizer" },
    ],
  },
  {
    id: "comprimento",
    title: "Qual comprimento você quer?",
    hint: "Medido da raiz até as pontas.",
    options: [
      { id: "ate-50", label: "Até 50 cm" },
      { id: "50-60", label: "De 50 a 60 cm" },
      { id: "60-70", label: "De 60 a 70 cm" },
      { id: "nao-sei", label: "Ainda não sei" },
    ],
  },
  {
    id: "textura",
    title: "Como é a textura do seu cabelo natural?",
    hint: "O cabelo novo deve acompanhar o seu.",
    options: [
      { id: "liso", label: "Liso" },
      { id: "ondulado", label: "Ondulado" },
      { id: "cacheado", label: "Cacheado" },
    ],
  },
  {
    id: "metodo",
    title: "Qual método de aplicação você prefere?",
    hint: "Se não souber, sua cabeleireira pode indicar.",
    options: [
      { id: "fita", label: "Fita adesiva" },
      { id: "queratina", label: "Queratina" },
      { id: "outro", label: "Outro método" },
      { id: "nao-sei", label: "Minha cabeleireira decide" },
    ],
  },
];

export type FinderAnswers = Partial<Record<FinderQuestion["id"], string>>;

type ProductLine = (typeof PRODUCT_LINES)[number];

function lineBySlug(slug: string): ProductLine {
  const line = PRODUCT_LINES.find((item) => item.slug === slug);
  if (!line) throw new Error(`Linha não encontrada: ${slug}`);
  return line;
}

/** Sugere até duas linhas do catálogo a partir das respostas. */
export function suggestProductLines(answers: FinderAnswers): ProductLine[] {
  const suggestions: ProductLine[] = [];
  const add = (slug: string) => {
    const line = lineBySlug(slug);
    if (!suggestions.includes(line)) suggestions.push(line);
  };

  // O método de aplicação define o preparo do cabelo
  if (answers.metodo === "fita") add("fita-adesiva-cabelo-do-sul");
  if (answers.metodo === "queratina") add("nanocapsulas-queratina-cabelo-do-sul");

  // A textura vem antes da cor: cabelo ondulado ou cacheado pede fios iguais
  if (answers.textura === "ondulado" || answers.textura === "cacheado") {
    add("ondulados-cacheados-do-sul");
  }

  // A cor define a linha base
  if (answers.cor === "loiro") add("loiros-do-sul");
  else add("cabelos-do-sul-naturais");

  return suggestions.slice(0, 2);
}

function labelFor(questionId: FinderQuestion["id"], optionId: string | undefined): string {
  const question = FINDER_QUESTIONS.find((q) => q.id === questionId);
  return question?.options.find((o) => o.id === optionId)?.label ?? "—";
}

/** Mensagem do WhatsApp com as respostas e as linhas sugeridas. */
export function buildFinderMessage(answers: FinderAnswers, festive = false): string {
  const lines = suggestProductLines(answers).map((line) => line.name);
  const intro = festive
    ? "Olá! Quero ficar linda para as festas de fim de ano e fiz o guia no site da VLR Cabelos."
    : "Olá! Fiz o guia no site da VLR Cabelos.";

  return [
    intro,
    "",
    `*Cor do meu cabelo:* ${labelFor("cor", answers.cor)}`,
    `*Comprimento desejado:* ${labelFor("comprimento", answers.comprimento)}`,
    `*Textura:* ${labelFor("textura", answers.textura)}`,
    `*Método:* ${labelFor("metodo", answers.metodo)}`,
    `*Linhas sugeridas:* ${lines.join(", ")}`,
    "",
    "Pode me ajudar a escolher e me passar o orçamento?",
  ].join("\n");
}
