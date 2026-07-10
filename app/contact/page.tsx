"use client";

import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import {
  TextReveal,
  FadeUp,
  StaggerChildren,
  MagneticButton,
} from "@/components/motion";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `New enquiry from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.company}\n\n${formData.message}`
    );
    window.location.href = `mailto:${siteConfig.company.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-bg pt-32 pb-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Hero */}
        <div className="mb-12">
          <FadeUp>
            <div className="font-mono text-[11px] tracking-[0.3em] text-primary uppercase mb-4">
              Contact Us
            </div>
          </FadeUp>
          <TextReveal
            as="h1"
            className="font-display text-5xl md:text-7xl text-white font-light leading-[1.0] mb-4"
          >
            Say hello.
          </TextReveal>
          <FadeUp delay={0.3}>
            <p className="text-lg text-white/70 max-w-2xl">
              Have a question about a treatment or your visit? Send us a note —
              we typically reply within one business day. To reserve a session,
              use the booking button anytime.
            </p>
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <FadeUp className="lg:col-span-2">
            <form
              onSubmit={handleSubmit}
              className="space-y-5 p-8 rounded-2xl border border-white/10 bg-white/[0.02]"
            >
              <StaggerChildren staggerDelay={0.05} className="space-y-5">
                <div>
                  <label className="block font-mono text-xs uppercase tracking-[0.2em] text-white/60 mb-2">
                    Name
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-bg border border-white/15 text-white placeholder-white/30 focus:outline-none focus:border-primary"
                    placeholder="Your name"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-[0.2em] text-white/60 mb-2">
                      Email
                    </label>
                    <input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-bg border border-white/15 text-white placeholder-white/30 focus:outline-none focus:border-primary"
                      placeholder="you@company.com"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-[0.2em] text-white/60 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-bg border border-white/15 text-white placeholder-white/30 focus:outline-none focus:border-primary"
                      placeholder="+234 800 000 0000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-[0.2em] text-white/60 mb-2">
                    Your message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-bg border border-white/15 text-white placeholder-white/30 focus:outline-none focus:border-primary resize-y"
                    placeholder="How can we help you feel your best?"
                  />
                </div>

                <MagneticButton
                  as="button"
                  className="w-full min-h-[48px] px-8 py-4 rounded-full bg-primary text-bg font-display font-medium hover:brightness-110 transition-all"
                  onClick={() => {
                    const form = document.querySelector("form") as HTMLFormElement;
                    form?.requestSubmit();
                  }}
                >
                  {submitted
                    ? "Email opened — send when ready"
                    : "Send Message →"}
                </MagneticButton>

                <p className="font-mono text-[10px] text-white/40 text-center">
                  This form opens your email client. To use a real form
                  backend, swap to Formspree / Resend / your API.
                </p>
              </StaggerChildren>
            </form>
          </FadeUp>

          {/* Contact details */}
          <div className="space-y-4">
            <FadeUp delay={0.1}>
              <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-white/60 mb-4">
                  Direct
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <Mail size={16} className="text-primary mt-1" />
                    <a
                      href={`mailto:${siteConfig.company.email}`}
                      className="text-white hover:text-primary text-sm"
                    >
                      {siteConfig.company.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone size={16} className="text-primary mt-1" />
                    <a
                      href={`tel:${siteConfig.company.phone}`}
                      className="text-white hover:text-primary text-sm"
                    >
                      {siteConfig.company.phone}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin size={16} className="text-primary mt-1" />
                    <span className="text-white text-sm">
                      {siteConfig.company.location}
                    </span>
                  </li>
                </ul>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-white/60 mb-4">
                  What to expect
                </div>
                <ul className="space-y-2 text-sm text-white/70">
                  <li>• Reply within 24 hours</li>
                  <li>• Friendly, no-pressure guidance</li>
                  <li>• Help choosing the right treatment</li>
                  <li>• Open 7 days a week</li>
                </ul>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </main>
  );
}
