import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FinalCta from "@/components/FinalCta";
import ServiceHero from "@/components/ServiceHero";
import ServiceIncludes from "@/components/ServiceIncludes";
import ServiceShowcase from "@/components/ServiceShowcase";
import StarterPlans from "@/components/StarterPlans";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import WorkCarousel from "@/components/WorkCarousel";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import {
  getService,
  routes,
  servicePages,
  starterPlans,
  serviceDetail,
  services,
  site,
  ui,
  workFor,
  workSection,
} from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

// Only the 4 services in content.ts exist; any other slug renders the 404 page.
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  const page = servicePages[service.slug];
  return pageMetadata({
    title: service.title,
    seoTitle: page?.seoTitle,
    description: page?.seoDescription ?? service.copy,
    path: routes.service(service.slug),
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const work = workFor(slug);
  const page = servicePages[slug];
  const plan = starterPlans.plans.find((p) => p.slug === slug);

  // The service for Google: what it is, who provides it, where, and its starting price.
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page?.heading ?? service.title,
    serviceType: service.title,
    description: page?.seoDescription ?? service.copy,
    url: `${site.url}${routes.service(slug)}`,
    provider: { "@id": `${site.url}/#business` },
    areaServed: [
      { "@type": "City", name: site.city },
      { "@type": "Country", name: site.country },
    ],
    ...(plan && {
      offers: {
        "@type": "Offer",
        url: `${site.url}${routes.service(slug)}`,
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: Number(plan.price.replace(/\D/g, "")),
          priceCurrency: "INR",
        },
      },
    }),
  };
  const others = services.filter((s) => s.slug !== slug);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: ui.breadcrumbHome,
        item: site.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: ui.breadcrumbServices,
        item: `${site.url}${routes.services}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: `${site.url}${routes.service(slug)}`,
      },
    ],
  };

  return (
    <main className="overflow-x-clip bg-sand text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Statement + CTA, the end-to-end picture, what's included, then our projects for this service. */}
      <JsonLd data={serviceJsonLd} />
      <ServiceHero service={service} />
      <ServiceShowcase slug={slug} />
      <ServiceIncludes items={service.includes} />
      <StarterPlans
        slug={slug}
        ctaHref={routes.contactFor(slug)}
        className="border-t border-plum/15 bg-sand"
      />
      {work.length > 0 && (
        <WorkCarousel
          items={work}
          title={workSection.serviceTitle}
          intro={workSection.serviceIntro}
          className="border-t border-plum/15 bg-sand-deep"
        />
      )}
      {page && (
        <Faq items={page.faqs} className="border-t border-plum/15 bg-sand" />
      )}
      <WhyUs count={3} showExtension={false} />
      <Services
        id="other-services"
        items={others}
        label={serviceDetail.otherLabel}
        title={serviceDetail.otherTitle}
        intro={null}
        className="border-t border-plum/15"
      />
      <FinalCta
        ctaHref={routes.contactFor(slug)}
        ctaText={serviceDetail.ctaLabel}
      />
    </main>
  );
}
