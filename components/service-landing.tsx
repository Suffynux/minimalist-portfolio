import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import { EditorialShell } from "@/components/editorial-shell";
import { ScrollReveal } from "@/components/editorial-motion";
import { WhatsAppIcon } from "@/components/icons";
import { process, projectDetails, site } from "@/lib/data";
import { projectSlug } from "@/lib/portfolio-content";
import { servicePages, type ServicePage } from "@/lib/services";

export function ServiceLanding({ service }: { service: ServicePage }) {
  const whatsapp = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi Sufiyan, I’d like a quote for ${service.name.toLowerCase()}.`)}`;
  const email = `mailto:${site.email}?subject=${encodeURIComponent(`Quote: ${service.name}`)}`;
  const projects = service.projects
    .map(name => projectDetails.find(project => project.name === name))
    .filter(project => project !== undefined);
  const others = servicePages.filter(other => other.slug !== service.slug);

  return (
    <EditorialShell className="editorial-service">
      <header className="svc-hero">
        <p className="editorial-eyebrow">{service.no} / {service.label} · SERVICE</p>
        <div className="svc-hero-grid">
          <div>
            <h1><span>{service.heading[0]}</span><span>{service.heading[1]}</span></h1>
            <p className="svc-lede">{service.lede}</p>
            <div className="svc-actions">
              <a className="svc-primary" href={whatsapp} target="_blank" rel="noreferrer"><WhatsAppIcon className="size-5" /> MESSAGE ON WHATSAPP</a>
              <a className="svc-secondary" href={email}><Mail size={16} /> EMAIL FOR A QUOTE</a>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element -- line-art SVG, no optimisation needed */}
          <img className="svc-art" src={`/services/${service.slug}.svg`} alt="" width={760} height={380} />
        </div>
      </header>

      <section className="svc-section" aria-labelledby="svc-included">
        <ScrollReveal>
          <p className="editorial-eyebrow">01 / WHAT’S INCLUDED</p>
          <h2 id="svc-included">{service.name}.</h2>
        </ScrollReveal>
        <ol className="svc-included">
          {service.included.map((item, i) => (
            <li key={item}><span>{String(i + 1).padStart(2, "0")}</span>{item}</li>
          ))}
        </ol>
      </section>

      <section className="svc-section" aria-labelledby="svc-work">
        <ScrollReveal>
          <p className="editorial-eyebrow">02 / RECENT WORK</p>
          <h2 id="svc-work">{service.recentWork}.</h2>
        </ScrollReveal>
        {projects.length > 0 && (
          <div className="svc-work-grid">
            {projects.map(project => (
              <Link key={project.name} href={`/projects/${projectSlug(project.name)}`} className="svc-work-card">
                <div className="svc-work-image">
                  {project.img && <Image src={project.img} alt={`${project.name} project screenshot`} width={1440} height={1000} sizes="(max-width:700px) 90vw, 30vw" />}
                </div>
                <p className="editorial-eyebrow">{project.kind}</p>
                <h3>{project.name} <ArrowUpRight size={18} /></h3>
                <p>{project.meta}</p>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="svc-section" aria-labelledby="svc-process">
        <ScrollReveal>
          <p className="editorial-eyebrow">03 / HOW IT WORKS</p>
          <h2 id="svc-process">Clear steps.<br />No black box.</h2>
        </ScrollReveal>
        <div className="svc-process">
          {process.map(step => (
            <article key={step.no}><span>{step.no}</span><h3>{step.title}</h3><p>{step.desc}</p></article>
          ))}
        </div>
      </section>

      <section className="svc-quote" aria-labelledby="svc-quote">
        <p className="editorial-eyebrow">04 / PRICING</p>
        <h2 id="svc-quote">Price depends on your needs.<br /><span>Message for a quote.</span></h2>
        <div className="svc-actions">
          <a className="svc-primary" href={whatsapp} target="_blank" rel="noreferrer"><WhatsAppIcon className="size-5" /> MESSAGE ON WHATSAPP</a>
          <a className="svc-secondary" href={email}><Mail size={16} /> {site.email.toUpperCase()}</a>
        </div>
        <p className="svc-hours">MON TO SAT · 9 AM TO 6 PM PAKISTAN TIME · CLIENTS IN PAKISTAN AND WORLDWIDE</p>
      </section>

      <nav className="svc-others" aria-label="Other services">
        <p className="editorial-eyebrow">OTHER SERVICES</p>
        {others.map(other => (
          <Link key={other.slug} href={`/${other.slug}`}><span>{other.no}</span>{other.name}<ArrowUpRight /></Link>
        ))}
        <Link href="/projects"><span>↗</span>All projects<ArrowUpRight /></Link>
      </nav>
    </EditorialShell>
  );
}
