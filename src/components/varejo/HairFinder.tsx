"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/Icons";
import { PLACEHOLDER_SETTINGS } from "@/data/placeholders";
import { FINDER_QUESTIONS, buildFinderMessage, suggestProductLines, type FinderAnswers } from "@/lib/hairFinder";
import { generateGeneralWhatsAppLink } from "@/lib/whatsapp";
import { trackConversionEvent } from "@/lib/analytics";

/**
 * Guia "Qual cabelo é pra mim?": uma pergunta por vez, toques grandes no
 * celular e, no fim, as linhas sugeridas com a mensagem pronta no WhatsApp.
 * Nada é salvo no site.
 */
export default function HairFinder({ festive = false }: { festive?: boolean }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<FinderAnswers>({});
  const cardRef = useRef<HTMLDivElement>(null);
  const hasInteracted = useRef(false);

  // No celular, mantém o topo do guia visível a cada troca de pergunta
  useEffect(() => {
    if (!hasInteracted.current) return;
    const card = cardRef.current;
    if (card && card.getBoundingClientRect().top < 96) {
      card.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [step]);

  const goTo = (next: number) => {
    hasInteracted.current = true;
    setStep(next);
  };

  const total = FINDER_QUESTIONS.length;
  const finished = step >= total;
  const question = FINDER_QUESTIONS[Math.min(step, total - 1)];

  const choose = (optionId: string) => {
    setAnswers((current) => ({ ...current, [question.id]: optionId }));
    goTo(step + 1);
  };

  const restart = () => {
    setAnswers({});
    goTo(0);
  };

  const sendToWhatsApp = () => {
    const url = generateGeneralWhatsAppLink(
      PLACEHOLDER_SETTINGS.whatsappNumber,
      buildFinderMessage(answers, festive)
    );
    trackConversionEvent("Lead", { location: "Hair_Finder" });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div ref={cardRef} className="card scroll-mt-28 p-6 sm:p-10">
      {!finished ? (
        <>
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-medium text-hair-600" aria-live="polite">
              Pergunta {step + 1} de {total}
            </p>
            {step > 0 && (
              <button
                type="button"
                onClick={() => goTo(step - 1)}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-hair-800 hover:text-hair-900"
              >
                <ArrowLeft className="h-4 w-4" /> Voltar
              </button>
            )}
          </div>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-hair-900/10" aria-hidden="true">
            <div
              className="h-full rounded-full bg-gold transition-all duration-300"
              style={{ width: `${((step + 1) / total) * 100}%` }}
            />
          </div>

          <fieldset className="mt-8">
            <legend className="display-md text-hair-900">{question.title}</legend>
            <p className="mt-2 text-[15px] text-hair-600">{question.hint}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {question.options.map((option) => {
                const selected = answers[question.id] === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => choose(option.id)}
                    aria-pressed={selected}
                    className={`flex min-h-[56px] items-center justify-between gap-3 rounded-2xl border px-5 text-left text-[15px] font-medium transition-colors ${
                      selected
                        ? "border-hair-900 bg-hair-900 text-white"
                        : "border-hair-900/15 bg-white text-hair-900 hover:border-hair-900"
                    }`}
                  >
                    {option.label}
                    <ArrowRight className="h-4 w-4 shrink-0 opacity-50" />
                  </button>
                );
              })}
            </div>
          </fieldset>
        </>
      ) : (
        <FinderResult answers={answers} festive={festive} onSend={sendToWhatsApp} onRestart={restart} />
      )}
    </div>
  );
}

function FinderResult({
  answers,
  festive,
  onSend,
  onRestart,
}: {
  answers: FinderAnswers;
  festive: boolean;
  onSend: () => void;
  onRestart: () => void;
}) {
  const lines = suggestProductLines(answers);

  return (
    <div aria-live="polite">
      <p className="eyebrow">Sua sugestão</p>
      <h3 className="display-md mt-2 text-hair-900">
        {lines.length > 1 ? "Estas linhas combinam com você" : "Esta linha combina com você"}
      </h3>
      <p className="mt-2 text-[15px] text-hair-600">
        É um ponto de partida. A Val confirma cor, comprimento e quantidade com você no WhatsApp.
      </p>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {lines.map((line) => (
          <li key={line.slug}>
            <Link
              href={`/catalogo?categoria=${line.slug}`}
              className="group flex items-center gap-4 rounded-2xl border border-hair-900/10 bg-white p-3 transition-colors hover:border-hair-900"
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-surface-secondary">
                <Image src={line.image} alt="" fill sizes="64px" className="object-cover" />
              </div>
              <div className="min-w-0">
                <p className="font-medium text-hair-900">{line.name}</p>
                <p className="mt-0.5 inline-flex items-center gap-1 text-sm text-hair-600 group-hover:text-hair-900">
                  Ver no catálogo <ArrowRight className="h-3.5 w-3.5" />
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={onSend} className="btn-whatsapp sm:flex-1">
          <WhatsAppIcon className="h-5 w-5" />
          {festive ? "Enviar e pedir meu orçamento" : "Enviar respostas no WhatsApp"}
        </button>
        <button type="button" onClick={onRestart} className="btn-outline">
          <RotateCcw className="h-4 w-4" /> Refazer
        </button>
      </div>
    </div>
  );
}
