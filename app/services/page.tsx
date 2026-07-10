import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import BookingButton from "@/components/BookingButton";
import {
  TextReveal,
  FadeUp,
  StaggerChildren,
  CardTiltLayer,
} from "@/components/motion";

export default function Services() {
  return (
    <main className="min-h-screen bg-bg pt-32 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Hero */}
        <div className="mb-16 max-w-3xl">
          <FadeUp>
            <div className="font-mono text-[11px] tracking-[0.3em] text-primary uppercase mb-4">
              Our Treatments
            </div>
          </FadeUp>
          <TextReveal
            as="h1"
            className="font-display text-5xl md:text-7xl text-white font-light leading-[1.0] mb-6"
          >
            {siteConfig.servicesHeading ?? "Services"}
          </TextReveal>
          <FadeUp delay={0.3}>
            <p className="text-lg text-white/70 leading-relaxed">
              {siteConfig.company.description}
            </p>
          </FadeUp>
        </div>

        {/* Services grid */}
        <StaggerChildren
          staggerDelay={0.08}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {siteConfig.services.map((svc) => (
            <CardTiltLayer
              key={svc.slug}
              intensity={0.25}
              lift={12}
              className="h-full"
            >
              <Link
                href={`/services/${svc.slug}`}
                className="group block p-6 md:p-8 h-full rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-primary/40 transition-all"
                data-cursor-label="View service"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
                <h2 className="font-display text-2xl text-white mb-3">{svc.name}</h2>
                <p className="text-white/65 text-sm leading-relaxed mb-4">
                  {svc.description}
                </p>
                {svc.highlights && (
                  <ul className="space-y-1.5 mb-4">
                    {svc.highlights.slice(0, 3).map((h, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs text-white/60"
                      >
                        <div className="w-1 h-1 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="font-mono text-xs text-primary/80 group-hover:text-primary transition-colors">
                  Learn more →
                </div>
              </Link>
            </CardTiltLayer>
          ))}
        </StaggerChildren>

        {/* CTA */}
        <FadeUp>
          <div className="mt-24 text-center">
            <BookingButton className="min-h-[48px] px-8 py-4 rounded-full bg-primary text-bg font-display font-medium hover:brightness-110">
              {siteConfig.cta.primary}
            </BookingButton>
          </div>
        </FadeUp>
      </div>
    </main>
  );
}
