"use client";

import React, { useEffect, useState } from "react";
import Script from "next/script";
import { ShieldCheck } from "lucide-react";
import { META_PIXEL_ID, GOOGLE_TAG_ID } from "@/lib/analytics";

const CONSENT_STORAGE_KEY = "vlr_tracking_consent_v1";
type TrackingConsent = "granted" | "denied" | null;

export default function TrackingPixels() {
  const [consent, setConsent] = useState<TrackingConsent>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_STORAGE_KEY);
      if (saved === "granted" || saved === "denied") setConsent(saved);
    } catch {
      setConsent("denied");
    }
  }, []);

  const saveConsent = (value: Exclude<TrackingConsent, null>) => {
    setConsent(value);
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, value);
    } catch {
      // A escolha continua válida durante a sessão mesmo sem persistência local.
    }
  };

  useEffect(() => {
    if (consent === "granted" && typeof window !== "undefined") {
      window.dataLayer = window.dataLayer || [];
      if (!window.gtag) {
        window.gtag = function () {
          window.dataLayer?.push(arguments);
        };
      }
      if (!window.fbq) {
        const n: any = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        n.queue = [];
        n.loaded = true;
        n.version = "2.0";
        window.fbq = n;
      }
    }
  }, [consent]);

  return (
    <>
      {consent === null && (META_PIXEL_ID || GOOGLE_TAG_ID) ? (
        <aside
          className="fixed inset-x-4 bottom-4 z-[90] mx-auto max-w-3xl rounded-lg border border-border-strong bg-surface-card p-4 shadow-2xl sm:p-5"
          aria-label="Preferências de privacidade"
          aria-live="polite"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-1 items-start gap-3">
              <span className="mt-0.5 rounded-full bg-champagne-100 p-2 text-gold">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-serif text-lg font-semibold text-hair-900">Sua privacidade importa</h2>
                <p className="mt-1 text-xs leading-relaxed text-hair-600">
                  Com sua permissão, usamos ferramentas de medição para entender visitas e melhorar o atendimento. O catálogo funciona normalmente sem rastreamento.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:flex">
              <button
                type="button"
                onClick={() => saveConsent("denied")}
                className="touch-target rounded-sm border border-border-strong px-4 py-2 text-xs font-semibold text-hair-800 hover:bg-surface-secondary"
              >
                Recusar
              </button>
              <button
                type="button"
                onClick={() => saveConsent("granted")}
                className="touch-target rounded-sm bg-hair-900 px-4 py-2 text-xs font-semibold text-white hover:bg-gold"
              >
                Permitir medição
              </button>
            </div>
          </div>
        </aside>
      ) : null}

      {/* =====================================================================
          META PIXEL (FACEBOOK / INSTAGRAM ADS)
          ===================================================================== */}
      {consent === "granted" && META_PIXEL_ID ? (
        <>
          <Script id="meta-pixel" strategy="afterInteractive">
            {`
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${META_PIXEL_ID}');
              fbq('track', 'PageView');
            `}
          </Script>
          <noscript>
            <img
              height="1"
              width="1"
              style={{ display: "none" }}
              src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
              alt=""
            />
          </noscript>
        </>
      ) : null}

      {/* =====================================================================
          GOOGLE TAG & GOOGLE ADS CONVERSIONS
          ===================================================================== */}
      {consent === "granted" && GOOGLE_TAG_ID ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-tag-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GOOGLE_TAG_ID}', {
                page_path: window.location.pathname,
              });
            `}
          </Script>
        </>
      ) : null}
    </>
  );
}
