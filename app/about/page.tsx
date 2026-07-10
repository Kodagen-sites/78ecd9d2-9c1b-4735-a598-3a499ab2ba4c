import { siteConfig } from "@/content/site-config";
import { getImage } from "@/lib/assets";
import {
  TextReveal,
  FadeUp,
  StaggerChildren,
  CardTiltLayer,
  NumberCounter,
} from "@/components/motion";

const TEAM = [
  { name: "Amara Okafor", role: "Lead Massage Therapist", slot: "about-story" },
  { name: "Dr. Tunde Bello", role: "Physiotherapist", slot: "service-physiotherapy" },
  { name: "Ngozi Eze", role: "Wellness Practitioner", slot: "service-wellness-consultations" },
];

export default function About() {
  return (
    <main className="min-h-screen bg-bg pt-32 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Hero */}
        <div className="mb-20">
          <FadeUp>
            <div className="font-mono text-[11px] tracking-[0.3em] text-primary uppercase mb-4">
              About {siteConfig.company.name}
            </div>
          </FadeUp>
          <TextReveal
            as="h1"
            className="font-display text-5xl md:text-7xl text-white font-light leading-[1.0] mb-8"
          >
            {siteConfig.aboutHeading ?? "Built with intent."}
          </TextReveal>
          <FadeUp delay={0.2}>
            <div className="prose prose-invert max-w-3xl">
              <p className="text-xl text-white/80 leading-relaxed">
                {siteConfig.aboutStory ?? siteConfig.company.description}
              </p>
            </div>
          </FadeUp>
        </div>

        {/* Stats if present */}
        {siteConfig.stats && siteConfig.stats.length > 0 && (
          <FadeUp>
            <section className="mb-20 grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-y border-white/10">
              {siteConfig.stats.slice(0, 4).map((stat, i) => {
                const num = parseFloat(stat.value.replace(/[^0-9.]/g, ""));
                const suffix = stat.value.replace(/[0-9.]/g, "");
                return (
                  <div key={i} className="text-center">
                    <div className="font-display text-4xl md:text-5xl text-white font-light">
                      {isNaN(num) ? (
                        stat.value
                      ) : (
                        <NumberCounter
                          to={num}
                          suffix={suffix}
                          decimals={stat.value.includes(".") ? 1 : 0}
                        />
                      )}
                    </div>
                    <div className="font-mono text-[10px] tracking-[0.3em] text-white/60 uppercase mt-2">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </section>
          </FadeUp>
        )}

        {/* Values */}
        <section className="mb-20">
          <FadeUp>
            <h2 className="font-display text-3xl md:text-4xl text-white font-light mb-10">
              Our values
            </h2>
          </FadeUp>
          <StaggerChildren
            staggerDelay={0.08}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {(siteConfig.values ?? []).map((v, i) => (
              <CardTiltLayer
                key={i}
                intensity={0.2}
                lift={6}
                className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] hover:border-primary/30 transition-colors"
              >
                <div className="font-mono text-xs text-primary mb-2">0{i + 1}</div>
                <h3 className="font-display text-xl text-white mb-2">{v.title}</h3>
                <p className="text-white/65 text-sm leading-relaxed">
                  {v.description}
                </p>
              </CardTiltLayer>
            ))}
          </StaggerChildren>
        </section>

        {/* Team */}
        <section className="mb-20">
          <FadeUp>
            <h2 className="font-display text-3xl md:text-4xl text-white font-light mb-10">
              Meet your therapists
            </h2>
          </FadeUp>
          <StaggerChildren
            staggerDelay={0.1}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {TEAM.map((m) => {
              const img = getImage(m.slot);
              return (
                <CardTiltLayer
                  key={m.name}
                  className="relative aspect-square rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden flex items-end p-5 hover:border-primary/30 transition-colors"
                >
                  {img && (
                    <img
                      src={img}
                      alt={m.name}
                      className="absolute inset-0 w-full h-full object-cover opacity-60"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
                  <div className="relative">
                    <div className="font-display text-lg text-white">{m.name}</div>
                    <div className="font-mono text-[10px] text-primary mt-1 uppercase tracking-[0.2em]">
                      {m.role}
                    </div>
                  </div>
                </CardTiltLayer>
              );
            })}
          </StaggerChildren>
        </section>

        {/* Manifesto */}
        <FadeUp distance={60}>
          <section className="p-8 md:p-14 rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.03] to-white/[0.01]">
            <div className="font-mono text-[10px] text-primary uppercase tracking-[0.3em] mb-6">
              Our manifesto
            </div>
            <p className="font-display text-2xl md:text-4xl text-white/90 italic leading-[1.3]">
              "{siteConfig.manifesto ?? siteConfig.company.description}"
            </p>
            <div className="mt-8 font-mono text-xs text-white/50 uppercase tracking-[0.2em]">
              — {siteConfig.company.name}
            </div>
          </section>
        </FadeUp>
      </div>
    </main>
  );
}
