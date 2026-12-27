import Image from "next/image";
import Link from "next/link";
import { routes, servicePages, type Service } from "@/lib/content";
import { Breadcrumbs, PAGE_TOP } from "./ui";
import Reveal from "./Reveal";
import ChatButton from "./Chat";

/**
 * Dark opening section of a service detail page: breadcrumbs, the service name, a big statement
 * about why it matters (servicePages in content.ts), a short paragraph and a call to action.
 */
export default function ServiceHero({ service }: { service: Service }) {
  const page = servicePages[service.slug];
  return (
    <section
      className={`relative overflow-hidden bg-deep px-5 pb-16 md:pb-20 text-white md:px-10 lg:px-16 lg:pb-28 ${PAGE_TOP}`}
    >
      <Image
        src="/assets/nashwave-ocean.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(3,17,27,.96)_8%,rgba(5,42,52,.72)_56%,rgba(32,0,42,.6))]" />
      <div className="digital-grid absolute inset-0 opacity-20" />
      <div className="relative mx-auto max-w-[1400px]">
        <Breadcrumbs current={service.title} />
        {/* The h1 is the service + city (what people search for); the big statement sits under it. */}
        <h1 className="mt-14 text-[13px] font-bold uppercase tracking-[.2em] text-coral-soft">
          <Reveal as="span">
            {service.number} · {page?.heading ?? service.title}
          </Reveal>
        </h1>
        <p className="service-statement mt-6 max-w-5xl">
          <Reveal as="span" variant="line" delay={80}>
            {page?.statement ?? service.title}
          </Reveal>
        </p>
        <Reveal
          as="p"
          delay={220}
          className="mt-8 max-w-2xl text-lg leading-8 text-white/75"
        >
          {page?.body ?? service.copy}
        </Reveal>
        {page && (
          <Reveal delay={320} className="mt-10 flex flex-wrap gap-3">
            <Link href={routes.contactFor(service.slug)} className="btn-accent">
              {page.cta}
            </Link>
            <ChatButton topic={page.chatTopic} />
          </Reveal>
        )}
      </div>
    </section>
  );
}
