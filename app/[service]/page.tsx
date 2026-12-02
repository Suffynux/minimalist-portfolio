import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getServicePage, servicePages } from "@/lib/services";
import { ServiceLanding } from "@/components/service-landing";

type Params = { service: string };

/** Only the five service slugs exist at the top level; anything else 404s. */
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return servicePages.map(service => ({ service: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { service: slug } = await params;
  const service = getServicePage(slug);
  if (!service) notFound();
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/${service.slug}`,
    image: { url: `/og/${service.slug}-og.png`, alt: `${service.name} by Suffynux. Custom quote.` },
  });
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { service: slug } = await params;
  const service = getServicePage(slug);
  if (!service) notFound();
  return <ServiceLanding service={service} />;
}
