"use client";

import Link from "next/link";
import { useParams, redirect } from "next/navigation";
import { siteConfig } from "@/content/site-config";
import { useBookingTrigger } from "@/components/booking/BookingFlow";
import {
  TextReveal,
  FadeUp,
  StaggerChildren,
  StickyScrollSection,
  MagneticButton,
} from "@/components/motion";

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { open } = useBookingTrigger();
  const service = siteConfig.services.find((s) => s.slug === slug);

  if (!service) redirect("/services");

  const idx = siteConfig.services.findIndex((s) => s.slug === slug);
  const nextService =
    siteConfig.services[(idx + 1) % siteConfig.services.length];

  return (
    <main className="min-h-screen bg-bg pt-32 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        <FadeUp>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white/60 hover:text-white mb-8"
          >
            ← All Services
          </Link>
        </FadeUp>

        {/* Hero */}
        <FadeUp>
          <div className="font-mono text-[11px] tracking-[0.3em] text-primary uppercase mb-4">
            Service
          </div>
        </FadeUp>
        <TextReveal
          as="h1"
          className="font-display text-5xl md:text-7xl text-white font-light leading-[1.0] mb-6"
        >
          {service.name}
        </TextReveal>
        <FadeUp delay={0.3}>
          <p className="text-xl text-white/75 leading-relaxed mb-16 max-w-3xl">
            {service.description}
          </p>
        </FadeUp>

        {/* What's included */}
        {service.highlights && (
          <section className="mb-16">
            <FadeUp>
              <h2 className="font-display text-2xl md:text-3xl text-white mb-8">
                What's included
              </h2>
            </FadeUp>
            <StaggerChildren staggerDelay={0.06} className="space-y-3">
              {service.highlights.map((h, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-xl border border-white/10 bg-white/[0.02] hover:border-primary/30 transition-colors"
                >
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span className="text-white/85">{h}</span>
                </div>
              ))}
            </StaggerChildren>
          </section>
        )}

        {/* How it works — sticky scroll */}
        <section className="mb-20">
          <StickyScrollSection
            sticky={
              <div>
                <FadeUp>
                  <div className="font-mono text-[11px] tracking-[0.3em] text-primary uppercase mb-3">
                    Our approach
                  </div>
                </FadeUp>
                <FadeUp delay={0.1}>
                  <h2 className="font-display text-4xl md:text-5xl text-white font-light leading-[1.05] mb-4">
                    How it works
                  </h2>
                </FadeUp>
                <FadeUp delay={0.2}>
                  <p className="text-white/65 leading-relaxed">
                    A clear, repeatable process so you always know what's next.
                  </p>
                </FadeUp>
              </div>
            }
            scrolling={siteConfig.process.map((step, i) => (
              <FadeUp key={step.step} delay={i * 0.05}>
                <div className="p-6 md:p-7 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-primary/30 transition-colors">
                  <div className="font-mono text-primary text-sm mb-3">
                    0{step.step}
                  </div>
                  <h3 className="font-display text-xl text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-white/65 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </FadeUp>
            ))}
          />
        </section>

        {/* Bottom nav + CTA */}
        <FadeUp>
          <div className="flex flex-col sm:flex-row gap-3 mb-12">
            <MagneticButton
              as="button"
              onClick={() => open(service.slug)}
              className="min-h-[48px] px-8 py-4 rounded-full bg-primary text-bg font-display font-medium text-center hover:brightness-110"
            >
              Book this treatment →
            </MagneticButton>
            <Link
              href={`/services/${nextService.slug}`}
              className="min-h-[48px] px-8 py-4 rounded-full border border-white/20 text-white font-display font-medium text-center hover:bg-white/5 inline-flex items-center justify-center"
              data-cursor-label="Next service"
            >
              Next: {nextService.name} →
            </Link>
          </div>
        </FadeUp>
      </div>
    </main>
  );
}
