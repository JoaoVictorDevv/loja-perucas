"use client";

import React, { useEffect, useState } from "react";
import { getNextSeasonalEvent } from "@/data/seasonalCampaign";

/**
 * Contagem de dias até a próxima data festiva (Natal, depois Réveillon).
 * Calculada no navegador para usar a data real de quem está vendo a página.
 */
export default function FestiveCountdown() {
  const [next, setNext] = useState<{ name: string; daysLeft: number } | null>(null);

  useEffect(() => {
    setNext(getNextSeasonalEvent());
  }, []);

  if (!next) return null;

  const text =
    next.daysLeft === 0
      ? `Hoje é ${next.name}!`
      : next.daysLeft === 1
        ? `Falta 1 dia para o ${next.name}`
        : `Faltam ${next.daysLeft} dias para o ${next.name}`;

  return (
    <p className="inline-flex items-center gap-3 rounded-full border border-gold-light/30 bg-white/5 py-2 pl-2 pr-4 text-[14px] text-champagne-100 backdrop-blur-sm" aria-live="polite">
      <span className="flex h-8 min-w-8 items-center justify-center rounded-full bg-gold-light px-2 font-serif text-lg leading-none text-hair-900">
        {next.daysLeft}
      </span>
      {text}
    </p>
  );
}
