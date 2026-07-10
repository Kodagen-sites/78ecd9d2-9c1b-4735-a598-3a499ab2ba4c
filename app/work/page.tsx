import { siteConfig } from "@/content/site-config";
import { getImage } from "@/lib/assets";
import {
  TextReveal,
  FadeUp,
  StaggerChildren,
  CardTiltLayer,
  ImageRevealMask,
} from "@/components/motion";

export default function Gallery() {
  const items = siteConfig.work;

  return (
    <main className="min-h-screen bg-bg pt-32 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Hero */}
        <div className="mb-16 max-w-3xl">
          <FadeUp>
            <div className="font-mono text-[11px] tracking-[0.3em] text-primary uppercase mb-4">
              Inside Serene
            </div>
          </FadeUp>
          <TextReveal
            as="h1"
            className="font-display text-5xl md:text-7xl text-white font-light leading-[1.0] mb-6"
          >
            A glimpse of the calm
          </TextReveal>
          <FadeUp delay={0.3}>
            <p className="text-lg text-white/70 leading-relaxed">
              Warm light, quiet rooms, and considered detail — a look at the
              sanctuary we've built for you in Ikoyi.
            </p>
          </FadeUp>
        </div>

        {/* Gallery */}
        <StaggerChildren
          staggerDelay={0.12}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {items.map((c, i) => (
            <CardTiltLayer key={i} intensity={0.15} lift={8} className="group">
              <article className="rounded-2xl border border-white/10 overflow-hidden bg-white/[0.02] hover:border-primary/40 transition-all">
                <ImageRevealMask
                  src={getImage(`gallery-${i + 1}`) ?? ""}
                  alt={c.title}
                  aspectClass="aspect-video"
                  className="bg-gradient-to-br from-primary/20 via-white/5 to-accent/20"
                  duration={1.2}
                  delay={i * 0.05}
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-mono text-[10px] text-primary uppercase tracking-[0.3em]">
                      {c.service}
                    </div>
                    <div className="font-mono text-[10px] text-white/40">
                      {c.result}
                    </div>
                  </div>
                  <h2 className="font-display text-2xl text-white group-hover:text-primary transition-colors">
                    {c.title}
                  </h2>
                </div>
              </article>
            </CardTiltLayer>
          ))}
        </StaggerChildren>
      </div>
    </main>
  );
}
