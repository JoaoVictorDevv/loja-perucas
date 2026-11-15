import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Campaign } from "@/types/campaign";
import { getSafeInternalHref } from "@/lib/security";

interface CampaignBannerProps {
  campaign: Campaign | null;
}

export default function CampaignBanner({ campaign }: CampaignBannerProps) {
  if (!campaign || !campaign.isActive) return null;

  return (
    <section className="relative my-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-lg bg-hair-900 text-surface-primary shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 items-center">
          {/* Conteúdo de Texto da Campanha */}
          <div className="p-8 sm:p-12 md:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-gold-light">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{campaign.subtitle || "Campanha Especial"}</span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium tracking-tight">
              {campaign.title}
            </h2>

            {campaign.text && (
              <p className="text-sm sm:text-base text-hair-200 font-light leading-relaxed max-w-xl">
                {campaign.text}
              </p>
            )}

            {campaign.buttonText && campaign.buttonLink && (
              <div className="pt-2">
                <Link
                  href={getSafeInternalHref(campaign.buttonLink)}
                  className="touch-target inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-wider text-hair-900 hover:bg-gold-light transition-colors shadow-sm"
                >
                  <span>{campaign.buttonText}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>

          {/* Imagem da Campanha */}
          <div className="relative h-64 md:h-full min-h-[300px] md:col-span-5 bg-hair-800">
            <Image
              src={campaign.desktopImage}
              alt={campaign.title}
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-hair-900 via-transparent to-transparent md:block hidden" />
          </div>
        </div>
      </div>
    </section>
  );
}
