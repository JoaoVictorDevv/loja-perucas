"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/Icons";
import { PLACEHOLDER_SETTINGS } from "@/data/placeholders";
import { PRODUCT_LINES } from "@/data/audiences";
import { WHOLESALE_PROFILES, buildWholesaleMessage } from "@/lib/wholesale";
import { generateGeneralWhatsAppLink } from "@/lib/whatsapp";
import { trackConversionEvent } from "@/lib/analytics";

/**
 * Formulário de pedido de tabela de atacado.
 * Não envia nada a servidor: monta a mensagem e abre o WhatsApp da VLR.
 */
export default function WholesaleForm() {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [city, setCity] = useState("");
  const [profile, setProfile] = useState<string>(WHOLESALE_PROFILES[0]);
  const [interests, setInterests] = useState<string[]>([]);
  const [notes, setNotes] = useState("");

  const toggleInterest = (line: string) =>
    setInterests((current) =>
      current.includes(line) ? current.filter((item) => item !== line) : [...current, line]
    );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = buildWholesaleMessage({ name, business, city, profile, interests, notes });
    const url = generateGeneralWhatsAppLink(PLACEHOLDER_SETTINGS.whatsappNumber, message);
    trackConversionEvent("Lead", { location: "Wholesale_Form", profile });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} className="card p-6 sm:p-8" aria-labelledby="tabela-titulo">
      <h3 id="tabela-titulo" className="display-md text-hair-900">
        Peça a tabela de atacado
      </h3>
      <p className="mt-2 text-[15px] text-hair-600">
        Preencha e envie: a mensagem abre pronta no WhatsApp da Val. Nada fica salvo no site.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-hair-800">Seu nome</span>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            maxLength={80}
            className="field mt-1.5"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-hair-800">
            Salão ou empresa <span className="font-normal text-hair-500">(opcional)</span>
          </span>
          <input
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            autoComplete="organization"
            maxLength={80}
            className="field mt-1.5"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-hair-800">Cidade e estado</span>
          <input
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            autoComplete="address-level2"
            placeholder="Ex.: Petrópolis/RJ"
            maxLength={80}
            className="field mt-1.5"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-hair-800">Você é</span>
          <select value={profile} onChange={(e) => setProfile(e.target.value)} className="field mt-1.5">
            {WHOLESALE_PROFILES.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm font-medium text-hair-800">Linhas de interesse</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {PRODUCT_LINES.map((line) => {
            const selected = interests.includes(line.name);
            return (
              <button
                key={line.slug}
                type="button"
                onClick={() => toggleInterest(line.name)}
                aria-pressed={selected}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 text-sm transition-colors ${
                  selected
                    ? "border-hair-900 bg-hair-900 text-white"
                    : "border-border-strong/70 bg-white text-hair-800 hover:border-hair-900"
                }`}
              >
                {selected && <Check className="h-4 w-4" />}
                {line.name}
              </button>
            );
          })}
        </div>
      </fieldset>

      <label className="mt-6 block">
        <span className="text-sm font-medium text-hair-800">
          Observações <span className="font-normal text-hair-500">(opcional)</span>
        </span>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          maxLength={300}
          placeholder="Ex.: cores que mais saem no salão, comprimentos, quantidade aproximada"
          className="field mt-1.5 resize-none"
        />
      </label>

      <button type="submit" className="btn-whatsapp mt-6 w-full">
        <WhatsAppIcon className="h-5 w-5" />
        Enviar pedido de tabela no WhatsApp
      </button>
    </form>
  );
}
