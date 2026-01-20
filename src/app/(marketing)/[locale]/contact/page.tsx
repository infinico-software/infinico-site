"use client";

import { useState } from "react";
import { Locale, COMPANY } from "@/config/runtime";
import { getTranslations } from "@/lib/i18n";
import { useParams } from "next/navigation";

export default function ContactPage() {
  const params = useParams();
  const locale = params.locale as Locale;
  const t = getTranslations(locale);

  const [formState, setFormState] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("sending");

    // For now, we'll use mailto as fallback
    // In production, you'd send to an API endpoint
    try {
      const mailtoLink = `mailto:${COMPANY.email}?subject=Contact from ${formData.name}&body=${encodeURIComponent(formData.message)}%0A%0AFrom: ${formData.name}%0AEmail: ${formData.email}`;
      window.location.href = mailtoLink;
      setFormState("success");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      setFormState("error");
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6">
            {t.contact.title}
          </h1>
          <p className="text-xl text-white/60 max-w-2xl leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>
      </section>

      {/* Contact Form & Direct Links */}
      <section className="py-16 lg:py-24 bg-black">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-white/70 mb-2"
                  >
                    {t.contact.form.name}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="
                      w-full px-4 py-3 rounded-xl
                      bg-white/5 border border-white/10
                      text-white placeholder:text-white/30
                      focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50
                      transition-colors duration-200
                    "
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-white/70 mb-2"
                  >
                    {t.contact.form.email}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="
                      w-full px-4 py-3 rounded-xl
                      bg-white/5 border border-white/10
                      text-white placeholder:text-white/30
                      focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50
                      transition-colors duration-200
                    "
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-white/70 mb-2"
                  >
                    {t.contact.form.message}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="
                      w-full px-4 py-3 rounded-xl
                      bg-white/5 border border-white/10
                      text-white placeholder:text-white/30
                      focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50
                      transition-colors duration-200 resize-none
                    "
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={formState === "sending"}
                  className="
                    w-full px-6 py-4 rounded-xl
                    bg-white text-black font-medium
                    hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-400/20
                    focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:ring-offset-2 focus:ring-offset-black
                    disabled:opacity-50 disabled:cursor-not-allowed
                    transition-all duration-300
                  "
                >
                  {formState === "sending"
                    ? t.contact.form.sending
                    : t.contact.form.send}
                </button>

                {formState === "success" && (
                  <p className="text-sm text-green-400">
                    {t.contact.form.success}
                  </p>
                )}
                {formState === "error" && (
                  <p className="text-sm text-red-400">{t.contact.form.error}</p>
                )}
              </form>
            </div>

            {/* Direct contact */}
            <div>
              <h3 className="text-lg font-medium text-white/70 mb-6">
                {t.contact.or}
              </h3>

              <div className="space-y-4">
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="
                    flex items-center gap-4 p-6 rounded-xl
                    border border-white/10 bg-white/5
                    hover:border-cyan-500/30 hover:bg-white/10
                    transition-all duration-300 group
                  "
                >
                  <div className="shrink-0 h-12 w-12 rounded-xl bg-gradient-to-br from-cyan-500/10 to-violet-500/10 flex items-center justify-center text-cyan-400">
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-white/50 mb-1">
                      {t.contact.email}
                    </p>
                    <p className="text-white font-medium group-hover:text-cyan-400 transition-colors">
                      {COMPANY.email}
                    </p>
                  </div>
                </a>

                {/* Social Links */}
                <div className="flex gap-4 pt-4">
                  {COMPANY.socials.linkedin && (
                    <a
                      href={COMPANY.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-12 w-12 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-all duration-300"
                      aria-label="LinkedIn"
                    >
                      <svg
                        className="h-5 w-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </a>
                  )}
                  {COMPANY.socials.github && (
                    <a
                      href={COMPANY.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-12 w-12 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-all duration-300"
                      aria-label="GitHub"
                    >
                      <svg
                        className="h-5 w-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        />
                      </svg>
                    </a>
                  )}
                  {COMPANY.socials.twitter && (
                    <a
                      href={COMPANY.socials.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-12 w-12 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-all duration-300"
                      aria-label="Twitter"
                    >
                      <svg
                        className="h-5 w-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
