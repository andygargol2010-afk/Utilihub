"use client";

import { useEffect, useRef, useState } from "react";
import { CONSENT_EVENT, hasMarketingConsent } from "@/lib/cookie-consent";
import { useAdFormat } from "@/lib/ads-config";

/**
 * Adsterra banner (bauval.org invoke script, iframe format).
 * Only the two active zones exist: 728x90 (desktop) and 320x50 (mobile).
 * Script injection is gated by Edge Config kill switch (ads_enabled + formats.banner)
 * and marketing cookie consent. Fail closed when flags are off.
 *
 * Each banner runs inside its own srcdoc iframe: atOptions is a window global, so two
 * banners on one page would overwrite each other if they shared the parent window.
 * The iframe is created only when the slot is near the viewport.
 */
const DESKTOP = {
  key: "2cc31e1aeb22c19ee96fba8bf47f8fc0",
  width: 728,
  height: 90,
  src: "https://bauval.org/22/2cc31e1aeb22c19ee96fba8bf47f8fc0",
};

const MOBILE = {
  key: "d69308706000e4e2ad37dd09b4ef2be6",
  width: 320,
  height: 50,
  src: "https://bauval.org/22/d69308706000e4e2ad37dd09b4ef2be6",
};

type Zone = typeof DESKTOP;

/** Official Adsterra snippet, wrapped in a minimal document for the isolated iframe. */
function bannerDocument(zone: Zone): string {
  const options = JSON.stringify({
    key: zone.key,
    format: "iframe",
    height: zone.height,
    width: zone.width,
    params: {},
  });
  return (
    '<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;overflow:hidden;background:transparent}</style></head><body>' +
    `<script>atOptions = ${options};</script>` +
    `<script data-cfasync="false" src="${zone.src}"></script>` +
    "</body></html>"
  );
}

export function AdsterraBanner({ label = "Advertisement" }: { label?: string }) {
  const bannerOn = useAdFormat("banner");
  const slotRef = useRef<HTMLDivElement>(null);
  const [viewport, setViewport] = useState<"mobile" | "desktop" | null>(null);
  const [allowed, setAllowed] = useState(false);
  const [near, setNear] = useState(false);

  useEffect(() => {
    setAllowed(hasMarketingConsent());
    const onConsent = () => setAllowed(hasMarketingConsent());
    window.addEventListener(CONSENT_EVENT, onConsent);
    return () => window.removeEventListener(CONSENT_EVENT, onConsent);
  }, []);

  useEffect(() => {
    if (!bannerOn) return;
    const mq = window.matchMedia("(min-width: 768px)");
    const apply = () => setViewport(mq.matches ? "desktop" : "mobile");
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [bannerOn]);

  // Do not load anything until the slot is close to the viewport.
  useEffect(() => {
    if (!bannerOn || !allowed || near) return;
    const slot = slotRef.current;
    if (!slot) return;
    if (typeof IntersectionObserver !== "function") {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    observer.observe(slot);
    return () => observer.disconnect();
  }, [bannerOn, allowed, near]);

  // Collapse completely when kill switch is off — no reserved box, no layout weight.
  if (!bannerOn) return null;

  const zone = viewport === "mobile" ? MOBILE : DESKTOP;

  return (
    <aside
      className="ad-slot my-6 w-full max-w-full overflow-x-hidden rounded-xl border border-border/60 bg-surface/35"
      aria-label={label}
    >
      <div className="flex min-h-7 items-center justify-center px-2 pt-1 text-[10px] font-semibold uppercase tracking-[.14em] text-muted-foreground">
        {label}
      </div>
      {/* Height is reserved by CSS (50px mobile / 90px desktop) so the page never shifts. */}
      <div className="mx-auto flex h-[50px] w-full max-w-[728px] items-center justify-center overflow-hidden pb-2 md:h-[90px]">
        <div ref={slotRef} className="flex h-full w-full items-center justify-center">
          {allowed && near && viewport ? (
            <iframe
              key={zone.key}
              title={label}
              srcDoc={bannerDocument(zone)}
              width={zone.width}
              height={zone.height}
              scrolling="no"
              loading="lazy"
              sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
              referrerPolicy="no-referrer-when-downgrade"
              style={{ border: 0, width: zone.width, maxWidth: "100%", height: zone.height }}
              data-utilihub-ad={viewport}
            />
          ) : null}
        </div>
      </div>
    </aside>
  );
}
