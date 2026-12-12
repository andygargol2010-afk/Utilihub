import { Suspense, useEffect, useMemo, useState } from "react";
import { DeferredAdsterraBanner } from "@/components/DeferredAdsterraBanner";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { DeferredBreadcrumbs } from "@/components/DeferredBreadcrumbs";
import { CategoryGuide } from "@/components/CategoryGuide";
import { spanishCategoryName } from "@/lib/i18n/es";
import { englishCategoryPath } from "@/lib/route-slugs";
import { absoluteUrl, breadcrumbSchema, cleanDescription, hreflangLinks, ogImage } from "@/lib/seo";
import type { CatalogTool } from "@/lib/all-tools";
import { ToolListBrowser } from "./-es.categoria.$slug.part1";
import { type CategoryPayload, type Neighbor, ToolCard } from "./-es.categoria.$slug.part2";

export const Route = createFileRoute("/es/categoria/$slug")({
  loader: async ({ params }) => {
    const { ALL_CATEGORIES, allCategoryBySlug, allToolsByCategory } = await import("@/lib/all-tools");
    const category = allCategoryBySlug(params.slug);
    if (!category) throw notFound();
    const neighboring = ALL_CATEGORIES.filter((item) => item.slug !== category.slug)
      .slice(0, 4)
      .map((item) => ({ slug: item.slug }));
    return { category, tools: allToolsByCategory(category.slug), neighboring };
  },
  pendingComponent: SpanishCategoryRoutePending,
  pendingMs: 100,
  pendingMinMs: 0,
  head: ({ loaderData }) => {
    if (!loaderData)
      return { meta: [{ title: "Categoría no encontrada | UtiliHub" }, { name: "robots", content: "noindex" }] };
    const { category, tools } = loaderData;
    const name = spanishCategoryName(category.slug);
    const description = cleanDescription(
      `Herramientas gratuitas de ${name.toLowerCase()} para usar en el navegador. ${tools.length} utilidades sin registro.`,
    );
    const esPath = `/es/categoria/${category.slug}`;
    const enPath =
      category.slug === "finanzas" ? "/finance" : englishCategoryPath(category.slug);
    const url = absoluteUrl(esPath);
    return {
      meta: [
        { title: `${name} | UtiliHub` },
        { name: "description", content: description },
        { name: "robots", content: "index, follow, max-image-preview:large" },
        { property: "og:title", content: name },
        { property: "og:description", content: description },
        { property: "og:locale", content: "es_ES" },
        { property: "og:url", content: url },
        { property: "og:image", content: ogImage() },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }, ...hreflangLinks(enPath, esPath)],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              { "@type": "CollectionPage", name, description, url },
              breadcrumbSchema([
                { name: "Inicio", path: "/es" },
                { name: "Herramientas", path: "/es/herramientas" },
                { name },
              ]),
            ],
          }),
        },
      ],
    };
  },
  component: SpanishCategoryPage,
});

function SpanishCategoryRoutePending() {
  return (
    <div className="container-page py-6 sm:py-8" aria-busy="true">
      <div className="h-5 w-40 max-w-full animate-pulse rounded bg-muted" />
      <div className="mt-4 h-8 w-56 max-w-full animate-pulse rounded bg-muted" />
      <p className="mt-2 h-5 w-72 max-w-full animate-pulse rounded bg-muted" />
      <div className="mt-5 min-h-72 rounded-xl border border-border/70 bg-card" />
    </div>
  );
}

function SpanishCategoryListingSlot() {
  return (
    <div className="space-y-3" aria-busy="true">
      <div className="h-12 rounded-xl border border-border/70 bg-card" />
      <div className="divide-y divide-border/70 rounded-xl border border-border/70 bg-card px-3">
        {Array.from({ length: 20 }, (_, i) => (
          <div key={i} className="flex min-h-14 items-center gap-3 px-1 py-2 sm:min-h-16" aria-hidden>
            <div className="size-9 shrink-0 rounded-lg bg-accent" />
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="h-4 w-2/5 max-w-xs rounded bg-muted" />
              <div className="h-3 w-3/5 max-w-md rounded bg-muted/70" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SpanishCategoryPage() {
  const { category, tools, neighboring } = Route.useLoaderData() as {
    category: CategoryPayload;
    tools: CatalogTool[];
    neighboring: Neighbor[];
  };
  const name = spanishCategoryName(category.slug);
  // Defer mounting the heavy list (sort + filter + cards) until after idle so the
  // category shell hydrates with less main-thread work (INP).
  const [listReady, setListReady] = useState(false);
  useEffect(() => {
    const idle = window.requestIdleCallback;
    if (typeof idle === "function") {
      const id = idle(() => setListReady(true), { timeout: 800 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(() => setListReady(true), 150);
    return () => window.clearTimeout(id);
  }, []);

  // Only build searchText once the list is about to mount. Categories with dozens
  // of tools otherwise spend main-thread time on the map during the first hydration
  // while the shell is still showing the skeleton.
  const browseItems = useMemo(
    () =>
      listReady
        ? tools.map((t) => ({
            ...t,
            id: t.slug,
            searchText: `${t.summary} ${t.description ?? ""} ${(t.keywords ?? []).join(" ")}`,
          }))
        : [],
    [listReady, tools],
  );

  return (
    <div className="container-page py-6 sm:py-8">
      <style>{
        /* Critical CSS so category LCP (h1) paints before the full styles.css */
        `.container-page{width:100%;margin-inline:auto;max-width:84rem;padding-inline:clamp(1rem,3vw,2rem)}` +
        `h1{font-family:"Plus Jakarta Sans","Plus Jakarta Fallback",ui-sans-serif,system-ui,sans-serif;font-weight:800;letter-spacing:-0.04em;line-height:1.03}`
      }</style>
      <DeferredBreadcrumbs
        locale="es"
        items={[
          { label: "Inicio", to: "/es" },
          { label: "Herramientas", to: "/es/herramientas" },
          { label: name },
        ]}
      />
      <div className="mt-4 flex items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">{name}</h1>
          <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
            Herramientas de {name.toLowerCase()} para usar directamente en el navegador.
          </p>
        </div>
        <span className="shrink-0 text-xs font-semibold text-muted-foreground">
          {tools.length} herramientas
        </span>
      </div>

      <div className="mt-5">
        {listReady ? (
          <Suspense fallback={<SpanishCategoryListingSlot />}>
            <ToolListBrowser
              tools={browseItems}
              locale="es"
              categorySlug={category.slug}
              searchPlaceholder={`Buscar en ${name}…`}
              renderItem={(tool) => <ToolCard tool={tool} locale="es" />}
            />
          </Suspense>
        ) : (
          <SpanishCategoryListingSlot />
        )}
      </div>

      <CategoryGuide categorySlug={category.slug} categoryName={name} tools={tools} locale="es" />

      <DeferredAdsterraBanner />

      <section className="mt-8 border-t border-border/70 pt-6" aria-labelledby="other-categories">
        <h2 id="other-categories" className="text-base font-bold">
          También podés explorar
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {neighboring.map((item) => (
            <Link
              key={item.slug}
              to={item.slug === "finanzas" ? "/es/finanzas" : "/es/categoria/$slug"}
              params={item.slug === "finanzas" ? undefined : { slug: item.slug }}
              className="rounded-full border border-border bg-card px-3 py-2 text-xs font-semibold hover:border-primary/40 hover:bg-accent"
            >
              {spanishCategoryName(item.slug)}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
