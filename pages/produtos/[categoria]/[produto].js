import React, { useState, useEffect, useMemo, useRef } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import ContactForm from "../../../components/contact/ContactForm";
import Navbar from "../../../components/navbar";
import Reveal from "../../../components/animations/Reveal";
import SmoothExpand from "../../../components/animations/SmoothExpand";
import ProductBadge from "../../../components/product-badge";
import ZoomLens from "../../../components/zoom-lens";
import { motionDuration, motionEase, motionOffset } from "../../../components/animations/motionTokens";
import { trackProductView, trackRequestQuoteClick, trackProductVariantSelect, trackScrollDepth, trackProductEngagement } from "../../../lib/analytics/events";
import { productPageTitle } from "../../../lib/seo/pageTitle";
import { productJsonLd, breadcrumbJsonLd } from "../../../lib/seo/buildJsonLd";
import { categories as allCategories, getAllProductPaths, getCategoryBySlug, getProductBySlugs } from "../../../lib/catalog";

const SITE_URL = "https://www.gglmoveis.com.br";

// O catálogo é estático (lib/catalog), então a página é gerada no build/ISR direto dele.
// Antes, o getServerSideProps fazia uma requisição HTTP para a própria API a cada acesso:
// qualquer falha/timeout nessa chamada virava 404 para o Googlebot.
export async function getStaticPaths() {
  return { paths: getAllProductPaths(), fallback: "blocking" };
}

export async function getStaticProps({ params }) {
  const categoria = String(params?.categoria || "");
  const produto = String(params?.produto || "");

  const product = getProductBySlugs(categoria, produto);
  const category = getCategoryBySlug(categoria);
  if (!product || !category) return { notFound: true };

  return {
    props: {
      product,
      categories: { categoryArray: allCategories },
      categoria,
      category
    },
    revalidate: 300
  };
}

export default function SingleProduct({ product, categories, categoria, category: categoryFromServer }) {
  const shouldReduceMotion = useReducedMotion();
  const cat = useMemo(() => {
    if (categoryFromServer) return categoryFromServer;
    const list = categories?.categoryArray || [];
    return list.find((c) => c?.slug === categoria) || list[0] || null;
  }, [categories, categoria, categoryFromServer]);

  const images = useMemo(
    () =>
      Array.isArray(product?.images) && product.images.length
        ? product.images
        : ["/assets/placeholder.png"],
    [product]
  );

  const models = useMemo(
    () =>
      Array.isArray(product?.models) && product.models.length
        ? product.models
        : [{ name: product?.name || "Modelo", scale: { height: "-", width: "-", depth: "-" } }],
    [product]
  );

  const [principalImage, setPrincipalImage] = useState(images[0]);
  const [titlePrincipal, setTitlePrincipal] = useState(models[0]?.name || product?.name || "");
  const [contactMessage, setContactMessage] = useState("");
  const [table, setTable] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [showAllModels, setShowAllModels] = useState(false);

  const activeVariantIndex = hoveredIndex ?? table;
  const activeVariantImage = images[activeVariantIndex] || principalImage;
  const activeVariantTitle = models[activeVariantIndex]?.name || titlePrincipal;

  const hasManyModels = models.length > 4;
  const mobileBaseEntries = useMemo(() => models.slice(0, 4).map((model, index) => ({ model, index })), [models]);
  const mobileExtraEntries = useMemo(
    () => models.slice(4).map((model, index) => ({ model, index: index + 4 })),
    [models]
  );
  const collapsedSelectedEntry = !showAllModels && table >= 4 && models[table]
    ? { model: models[table], index: table }
    : null;
  const variantSwapTransition = shouldReduceMotion
    ? { duration: 0.16 }
    : { duration: motionDuration.subtle, ease: motionEase.standard };
  const variantSwapOffset = shouldReduceMotion ? 0 : motionOffset.subtle;

  useEffect(() => {
    setPrincipalImage(images[0]);
    setTitlePrincipal(models[0]?.name || product?.name || "");
    setTable(0);
    setHoveredIndex(null);
    setShowAllModels(false);
  }, [images, models, product?.name]);

  // view_item: uma vez por produto aberto. Antes o efeito dependia do modelo selecionado
  // (titlePrincipal) e disparava de novo a cada troca de miniatura, inflando as visualizações.
  const viewedItemRef = useRef(null);
  useEffect(() => {
    if (!product?.slug || !cat || typeof window === "undefined") return;
    if (viewedItemRef.current === product.slug) return;
    viewedItemRef.current = product.slug;
    trackProductView({
      item_id: product.slug,
      item_name: `${cat.singleName || ""} ${product.name}`.trim(),
      item_category: cat.name,
      item_category2: cat.slug,
      item_variant: models[0]?.name || product?.name || "",
      location: "product_page"
    });
  }, [product?.slug, product?.name, cat, models]);

  useEffect(() => {
    if (!product?.slug || !cat || typeof window === "undefined") return;

    const itemId = product.slug;
    const itemName = `${cat.singleName || ""} ${product.name}`.trim();
    const itemCategory = cat.name;
    const firedDepths = new Set();

    const onScroll = () => {
      const scrolled = window.scrollY + window.innerHeight;
      const total = document.documentElement.scrollHeight;
      const pct = Math.round((scrolled / total) * 100);

      for (const depth of [25, 50, 75, 100]) {
        if (pct >= depth && !firedDepths.has(depth)) {
          firedDepths.add(depth);
          trackScrollDepth({ depth: `${depth}%`, location: "product_page", item_id: itemId });
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [product?.slug, product?.name, cat]);

  useEffect(() => {
    if (!product?.slug || !cat || typeof window === "undefined") return;

    const itemId = product.slug;
    const itemName = `${cat.singleName || ""} ${product.name}`.trim();
    const itemCategory = cat.name;

    const t30 = setTimeout(() => {
      trackProductEngagement({ seconds: 30, item_id: itemId, item_name: itemName, item_category: itemCategory });
    }, 30000);

    const t60 = setTimeout(() => {
      trackProductEngagement({ seconds: 60, item_id: itemId, item_name: itemName, item_category: itemCategory });
    }, 60000);

    return () => {
      clearTimeout(t30);
      clearTimeout(t60);
    };
  }, [product?.slug, product?.name, cat]);

  const createBudget = () => {
    setContactMessage(
      `Gostaria de ter mais informações sobre o produto ${cat?.singleName || ""} ${product.name}`.trim()
    );

    trackRequestQuoteClick({
      item_id: product.slug,
      item_name: `${cat?.singleName || ""} ${product.name}`.trim(),
      item_category: cat?.name,
      item_category2: cat?.slug,
      item_variant: titlePrincipal,
      location: "product_page"
    });

    if (typeof window !== "undefined") {
      const contactElement = document.getElementById("contato");
      if (contactElement) {
        contactElement.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", "#contato");
        return;
      }
      window.location.assign("#contato");
    }
  };

  const selectThumbnail = (index) => {
    const image = images[index];
    if (!image) return;

    setPrincipalImage(image);
    setTable(index);
    setHoveredIndex(null);
    if (models[index]) setTitlePrincipal(models[index].name);

    trackProductVariantSelect({
      item_id: product.slug,
      item_name: `${cat?.singleName || ""} ${product.name}`.trim(),
      item_category: cat?.name,
      item_category2: cat?.slug,
      item_variant: models[index]?.name || `variante_${index + 1}`,
      index: index + 1,
      item_list_name: "product_thumbnails",
      location: "product_page"
    });
  };

  const renderMobileModelCard = ({ model, index }, label = "") => {
    const isHighlighted = images.length === 1 || index === activeVariantIndex || product?.allBold;
    const hasLinkedImage = images.length > 1 && Boolean(images[index]);

    return (
      <article
        key={`${label || "model"}-${model.name}-${index}`}
        onClick={() => {
          if (hasLinkedImage) selectThumbnail(index);
        }}
        className={[
          "tw-rounded-[18px] tw-border tw-bg-white tw-p-[14px] tw-shadow-[0_12px_30px_-26px_rgba(15,23,42,0.45)]",
          isHighlighted ? "tw-border-blue tw-bg-blue/5" : "tw-border-slate-200/80",
          hasLinkedImage ? "tw-cursor-pointer hover:tw-bg-slate-50" : ""
        ].join(" ")}
      >
        {label ? <p className="tw-text-[12px] tw-font-semibold tw-text-blue tw-mb-[8px]">{label}</p> : null}

        <div className="tw-flex tw-items-center tw-justify-between tw-gap-[8px]">
          <h3 className="tw-text-[16px] tw-leading-[1.2] tw-text-darkBlue">{model.name}</h3>
          {isHighlighted ? <span className="tw-text-[12px] tw-font-semibold tw-text-blue">Selecionado</span> : null}
        </div>

        <dl className="tw-mt-[10px] tw-grid tw-grid-cols-1 tw-gap-[6px] tw-text-[14px]">
          <div className="tw-flex tw-items-center tw-justify-between tw-gap-[10px]">
            <dt className="tw-text-slate-500">Altura</dt>
            <dd className="tw-font-medium tw-text-darkBlue">{model.scale?.height ?? "-"}</dd>
          </div>
          <div className="tw-flex tw-items-center tw-justify-between tw-gap-[10px]">
            <dt className="tw-text-slate-500">Largura</dt>
            <dd className="tw-font-medium tw-text-darkBlue">{model.scale?.width ?? "-"}</dd>
          </div>
          <div className="tw-flex tw-items-center tw-justify-between tw-gap-[10px]">
            <dt className="tw-text-slate-500">Profundidade</dt>
            <dd className="tw-font-medium tw-text-darkBlue">{model.scale?.depth ?? "-"}</dd>
          </div>
        </dl>
      </article>
    );
  };

  const canonical = `${SITE_URL}/produtos/${categoria}/${product.slug}`;
  const badgeLabel = product?.badge || cat?.badge || "";
  const fullName = `${cat?.singleName || ""} ${product.name}`.trim();
  const absoluteImages = images.map((img) =>
    typeof img === "string" && img.startsWith("http") ? img : `${SITE_URL}${img}`
  );
  const ogImage = absoluteImages[0] || `${SITE_URL}/assets/placeholder.png`;
  const metaDescription =
    product.seoDescription ||
    product.description ||
    cat?.description ||
    "Conheça os móveis de aço da GGL: qualidade, durabilidade e acabamento superior.";
  const pageTitle = product.seoTitle || productPageTitle(cat?.singleName || cat?.name || categoria, product?.name);
  const breadcrumbJson = breadcrumbJsonLd({
    items: [
      { name: "Home", url: `${SITE_URL}/` },
      { name: "Produtos", url: `${SITE_URL}/produtos` },
      { name: cat?.name || categoria, url: `${SITE_URL}/produtos/${categoria}` },
      { name: fullName, url: canonical }
    ]
  });

  // Sem "offers": a venda é por orçamento e não há preço público.
  // O price "0.00" anterior era lido pelo Google como produto gratuito / preço inválido.
  const jsonLd = productJsonLd({
    name: fullName,
    description: metaDescription,
    images: absoluteImages,
    sku: product.slug,
    url: canonical,
    categoryName: cat?.name,
    models: models.map((model) => model.name)
  });

  return (
    <div>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={metaDescription} />
        <meta name="robots" content="index, follow" />
        <meta property="og:type" content="product" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={ogImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={ogImage} />
        <link rel="canonical" href={canonical} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJson) }} />
      </Head>

      <main className="tw-mt-[140px] tw-mb-[100px] tw-relative">
        <Navbar categories={categories?.categoryArray || []} />

        <section className="tw-flex tw-mb-[130px] tw-justify-between tw-flex-col xl:tw-flex-row tw-w-full md:tw-w-[85%] md:tw-ml-[15%] tw-px-[20px] tw-pt-[20px] md:tw-pt-0 tw-gap-[28px]">
          <Reveal
            variant="section"
            className="tw-flex tw-w-full tw-max-w-[620px] tw-flex-col tw-items-center tw-gap-[14px] [@media(min-width:1280px)_and_(max-height:820px)]:tw-flex-row [@media(min-width:1280px)_and_(max-height:820px)]:tw-items-start [@media(min-width:1280px)_and_(max-height:820px)]:tw-gap-[10px] [@media(min-width:1280px)_and_(max-height:820px)]:tw-max-w-[640px]"
          >
            <div className="tw-w-full tw-max-w-[520px] [@media(min-width:1280px)_and_(max-height:820px)]:tw-flex-1 [@media(min-width:1280px)_and_(max-height:820px)]:tw-min-w-0">
              <div className="md:tw-hidden tw-relative tw-w-full tw-aspect-[4/3] tw-overflow-hidden tw-rounded-[20px] tw-border tw-border-slate-200/80 tw-bg-white tw-shadow-[0_18px_35px_-28px_rgba(15,23,42,0.45)]">
                <AnimatePresence initial={false} mode="wait">
                  <m.div
                    key={`mobile-${activeVariantImage}`}
                    className="tw-relative tw-w-full tw-h-full"
                    initial={{ opacity: 0, y: variantSwapOffset }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -variantSwapOffset }}
                    transition={variantSwapTransition}
                  >
                    <Image
                      src={activeVariantImage}
                      alt={`${fullName} - modelo ${activeVariantTitle}`}
                      fill
                      sizes="100vw"
                      className="tw-object-contain tw-object-center tw-p-[10px]"
                      priority={activeVariantImage === images[0]}
                    />
                  </m.div>
                </AnimatePresence>
              </div>

              <AnimatePresence initial={false} mode="wait">
                <m.div
                  key={`desktop-${activeVariantImage}`}
                  className="tw-hidden md:tw-block tw-rounded-[20px] tw-border tw-border-slate-200/80 tw-bg-white tw-p-[10px] tw-shadow-[0_20px_38px_-30px_rgba(15,23,42,0.42)]"
                  initial={{ opacity: 0, y: variantSwapOffset }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -variantSwapOffset }}
                  transition={variantSwapTransition}
                >
                  <ZoomLens
                    key={activeVariantImage}
                    src={activeVariantImage}
                    width={520}
                    height={450}
                    zoom={2}
                    priority={activeVariantImage === images[0]}
                    item_id={product.slug}
                    item_name={`${cat?.singleName || ""} ${product.name}`.trim()}
                    item_category={cat?.name}
                    item_category2={cat?.slug}
                  />
                </m.div>
              </AnimatePresence>
            </div>

            {images.length > 1 ? (
              <div className="tw-w-full tw-max-w-[520px] tw-rounded-[20px] tw-border tw-border-slate-200/80 tw-bg-white tw-p-[12px] tw-shadow-[0_20px_38px_-30px_rgba(15,23,42,0.4)] [@media(min-width:1280px)_and_(max-height:820px)]:-tw-order-1 [@media(min-width:1280px)_and_(max-height:820px)]:tw-w-[100px] [@media(min-width:1280px)_and_(max-height:820px)]:tw-min-w-[100px] [@media(min-width:1280px)_and_(max-height:820px)]:tw-max-w-[100px]">
                <div className="tw-mb-[10px] tw-flex tw-items-center tw-justify-between tw-gap-[8px] [@media(min-width:1280px)_and_(max-height:820px)]:tw-flex-col [@media(min-width:1280px)_and_(max-height:820px)]:tw-items-start [@media(min-width:1280px)_and_(max-height:820px)]:tw-gap-[4px]">
                  <p className="tw-text-[13px] tw-font-semibold tw-text-slate-700 [@media(min-width:1280px)_and_(max-height:820px)]:tw-text-[11px] [@media(min-width:1280px)_and_(max-height:820px)]:tw-leading-[1.1] [@media(min-width:1280px)_and_(max-height:820px)]:tw-whitespace-normal">
                    Fotos e variantes
                  </p>
                  <span className="tw-text-[12px] tw-text-slate-500">{images.length} opções</span>
                </div>

                <div
                  className="tw-flex tw-w-full tw-flex-wrap tw-gap-[10px] tw-pb-[2px] [@media(min-width:1280px)_and_(max-height:820px)]:tw-flex-nowrap [@media(min-width:1280px)_and_(max-height:820px)]:tw-flex-col [@media(min-width:1280px)_and_(max-height:820px)]:tw-gap-[14px]"
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {images.map((image, i) => {
                    const isActiveThumb = activeVariantIndex === i;
                    return (
                      <button
                        type="button"
                        key={`${image}-${i}`}
                        onClick={() => selectThumbnail(i)}
                        onMouseEnter={() => setHoveredIndex(i)}
                        onFocus={() => setHoveredIndex(i)}
                        aria-label={`Ver imagem ${i + 1} de ${images.length}`}
                        aria-pressed={isActiveThumb}
                        className={[
                          "tw-relative tw-flex tw-h-[102px] tw-w-[90px] tw-shrink-0 tw-items-center tw-justify-center tw-rounded-[16px] tw-border tw-bg-white tw-transition",
                          "[@media(min-width:1280px)_and_(max-height:820px)]:tw-h-[88px] [@media(min-width:1280px)_and_(max-height:820px)]:tw-w-[88px]",
                          "focus-visible:tw-outline-none focus-visible:tw-ring-2 focus-visible:tw-ring-blue focus-visible:tw-ring-offset-2",
                          isActiveThumb
                            ? "tw-overflow-visible tw-z-[5] tw-border-blue tw-shadow-[0_0_0_1px_rgba(0,88,194,0.25)]"
                            : "tw-overflow-hidden tw-border-slate-200/80 hover:tw-border-blue/60"
                        ].join(" ")}
                      >
                        <Image
                          src={image}
                          alt={`${fullName} - ${models[i]?.name ? `modelo ${models[i].name}` : `foto ${i + 1}`}`}
                          width={92}
                          height={92}
                          sizes="(min-width: 1280px) and (max-height: 820px) 84px, 92px"
                          className={[
                            "tw-object-contain tw-pointer-events-none tw-transition-transform tw-w-[92px] tw-h-[92px]",
                            "[@media(min-width:1280px)_and_(max-height:820px)]:tw-w-[84px] [@media(min-width:1280px)_and_(max-height:820px)]:tw-h-[84px]",
                            isActiveThumb
                              ? "tw-scale-[1.18] [@media(min-width:1280px)_and_(max-height:820px)]:tw-scale-[1.12]"
                              : "tw-scale-[1.12] [@media(min-width:1280px)_and_(max-height:820px)]:tw-scale-[1.08]"
                          ].join(" ")}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </Reveal>

          <Reveal variant="section" direction="right" delay={90} className="tw-w-full xl:tw-flex-1 xl:tw-max-w-[560px] tw-mt-[14px] xl:tw-mt-0">
            <nav aria-label="Breadcrumb" className="tw-flex tw-items-center tw-gap-[7px] tw-text-[13px] tw-text-slate-500 tw-mb-[10px]">
              <Link href="/produtos" className="hover:tw-text-blue hover:tw-underline">
                Produtos
              </Link>
              <span aria-hidden="true">/</span>
              <Link href={`/produtos/${categoria}`} className="hover:tw-text-blue hover:tw-underline">
                {cat?.name || categoria}
              </Link>
            </nav>
            {badgeLabel ? <ProductBadge label={badgeLabel} className="tw-mb-[12px]" /> : null}
            {/* H1 fixo com o nome completo (ex.: "Armário Vestiário GRI"); o modelo selecionado anima logo abaixo. */}
            <h1 className="tw-text-[38px] tw-leading-[1.05] tw-text-darkBlue">{fullName}</h1>
            <div className="tw-min-h-[34px] tw-mt-[8px]">
              <AnimatePresence initial={false} mode="wait">
                <m.p
                  key={activeVariantTitle}
                  className="tw-text-[20px] tw-leading-[1.2] tw-font-semibold tw-text-blue"
                  initial={{ opacity: 0, y: variantSwapOffset }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -variantSwapOffset }}
                  transition={variantSwapTransition}
                  aria-live="polite"
                >
                  Modelo {activeVariantTitle}
                </m.p>
              </AnimatePresence>
            </div>
            <p className="tw-mt-[10px]">{product.longDescription || product.description}</p>

            {product.specs?.length ? (
              <>
                <h2 className="tw-text-[24px] tw-mt-[32px]">Características</h2>
                <dl className="tw-mt-[12px] tw-grid tw-grid-cols-1 tw-gap-[8px] tw-text-[15px]">
                  {product.specs.map((spec) => (
                    <div key={spec.label} className="tw-flex tw-flex-col sm:tw-flex-row sm:tw-gap-[10px] tw-border-b tw-border-slate-200/80 tw-pb-[8px]">
                      <dt className="tw-font-semibold tw-text-darkBlue sm:tw-w-[130px] sm:tw-shrink-0">{spec.label}</dt>
                      <dd className="tw-text-slate-600">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </>
            ) : null}

            {product.related?.length ? (
              <p className="tw-mt-[16px] tw-text-[15px] tw-text-slate-600">
                Veja também:{" "}
                {product.related.map((link, idx) => (
                  <span key={link.href}>
                    {idx > 0 ? ", " : null}
                    <Link href={link.href} className="tw-text-blue tw-font-medium hover:tw-underline">
                      {link.label}
                    </Link>
                  </span>
                ))}
              </p>
            ) : null}

            <h2 className="tw-text-[32px] tw-mt-[44px]">Medidas</h2>

            <div className="md:tw-hidden tw-mt-[14px] tw-flex tw-flex-col tw-gap-[10px]">
              {mobileBaseEntries.map((entry) => renderMobileModelCard(entry))}

              {mobileExtraEntries.length ? (
                <SmoothExpand open={showAllModels} contentClassName="tw-flex tw-flex-col tw-gap-[10px]" expandedMarginTop={10}>
                  {mobileExtraEntries.map((entry) => renderMobileModelCard(entry))}
                </SmoothExpand>
              ) : null}

              {collapsedSelectedEntry ? renderMobileModelCard(collapsedSelectedEntry, "Modelo selecionado") : null}

              {hasManyModels ? (
                <button
                  type="button"
                  onClick={() => setShowAllModels((prev) => !prev)}
                  className="tw-self-start tw-text-blue tw-font-medium hover:tw-underline"
                >
                  {showAllModels ? "Mostrar menos modelos" : "Mostrar mais modelos"}
                </button>
              ) : null}
            </div>

            <div className="tw-hidden md:tw-block tw-mt-[14px] tw-w-full tw-rounded-[18px] tw-border tw-border-slate-200 tw-overflow-hidden tw-shadow-[0_20px_36px_-30px_rgba(15,23,42,0.45)]">
              <div className="tw-w-full tw-overflow-x-auto">
                <table className="tw-w-full tw-table-fixed tw-border-collapse tw-text-[14px] lg:tw-text-[15px]">
                  <colgroup>
                    <col className="tw-w-[34%]" />
                    <col className="tw-w-[22%]" />
                    <col className="tw-w-[22%]" />
                    <col className="tw-w-[22%]" />
                  </colgroup>
                  <thead className="tw-bg-slate-100/90">
                    <tr>
                      <th className="tw-text-left tw-border tw-border-slate-200 tw-py-[8px] tw-px-[10px] tw-font-semibold tw-whitespace-normal tw-break-words">Modelo</th>
                      <th className="tw-text-left tw-border tw-border-slate-200 tw-py-[8px] tw-px-[10px] tw-font-semibold tw-whitespace-normal tw-break-words">Altura</th>
                      <th className="tw-text-left tw-border tw-border-slate-200 tw-py-[8px] tw-px-[10px] tw-font-semibold tw-whitespace-normal tw-break-words">Largura</th>
                      <th className="tw-text-left tw-border tw-border-slate-200 tw-py-[8px] tw-px-[10px] tw-font-semibold tw-whitespace-normal tw-break-words">Profundidade</th>
                    </tr>
                  </thead>
                  <tbody onMouseLeave={() => setHoveredIndex(null)}>
                  {models.map((model, i) => {
                    const isHighlighted = images.length === 1 || i === activeVariantIndex || product?.allBold;
                    const hasLinkedImage = images.length > 1 && Boolean(images[i]);
                    return (
                      <tr
                        key={`${model.name}-${i}`}
                        onMouseEnter={() => {
                          if (hasLinkedImage) setHoveredIndex(i);
                        }}
                        onClick={() => {
                          if (hasLinkedImage) selectThumbnail(i);
                        }}
                        className={[
                          isHighlighted ? "tw-bg-blue/5 tw-font-semibold" : "tw-font-light",
                          hasLinkedImage ? "tw-cursor-pointer hover:tw-bg-slate-50" : ""
                        ].join(" ")}
                      >
                          <td className="tw-border tw-border-slate-200 tw-py-[8px] tw-px-[10px] tw-whitespace-normal tw-break-words tw-leading-[1.25]">{model.name}</td>
                          <td className="tw-border tw-border-slate-200 tw-py-[8px] tw-px-[10px] tw-whitespace-normal tw-break-words tw-leading-[1.25]">{model.scale?.height ?? "-"}</td>
                          <td className="tw-border tw-border-slate-200 tw-py-[8px] tw-px-[10px] tw-whitespace-normal tw-break-words tw-leading-[1.25]">{model.scale?.width ?? "-"}</td>
                          <td className="tw-border tw-border-slate-200 tw-py-[8px] tw-px-[10px] tw-whitespace-normal tw-break-words tw-leading-[1.25]">{model.scale?.depth ?? "-"}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <button
              type="button"
              className={[
                "tw-group tw-inline-flex tw-items-center tw-justify-center tw-gap-[10px] tw-relative tw-overflow-hidden",
                "tw-mt-[32px] tw-w-full sm:tw-w-[260px] tw-h-[54px]",
                "tw-rounded-full tw-bg-gradient-to-r tw-from-blue tw-to-[#1f6ed0] tw-text-white tw-font-semibold tw-tracking-[0.01em]",
                "tw-shadow-[0_18px_28px_-16px_rgba(0,88,194,0.95)] tw-transition tw-duration-300",
                "hover:tw-from-darkBlue hover:tw-to-blue hover:tw-shadow-[0_22px_34px_-18px_rgba(15,23,42,0.65)]",
                "focus-visible:tw-outline-none focus-visible:tw-ring-2 focus-visible:tw-ring-blue focus-visible:tw-ring-offset-2"
              ].join(" ")}
              onClick={createBudget}
            >
              <span>Fazer orçamento</span>
              <span
                aria-hidden="true"
                className="tw-inline-flex tw-items-center tw-justify-center tw-w-[26px] tw-h-[26px] tw-rounded-full tw-bg-white/20 tw-transition-transform tw-duration-300 group-hover:tw-translate-x-[2px]"
              >
                →
              </span>
            </button>
          </Reveal>
        </section>

        <Reveal variant="subtle">
          <ContactForm
            budgetMessage={contactMessage}
            itemName={`${cat?.singleName || ""} ${product.name}`.trim()}
          />
        </Reveal>
      </main>
    </div>
  );
}
