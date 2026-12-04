import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { useSEO } from "@/hooks/useSEO";
import { BookingButton } from "@/components/BookingButton";
import { ContactForm } from "@/components/ContactForm";
import { PricingSection } from "@/components/PricingSection";
import { SERVICE_DECISION_PATHS } from "@/lib/serviceDecisionPaths";
import { COLLABORATION_GUIDANCE } from "@/lib/collaborationGuidance";
import { getDeepPortfolioPath } from "@/lib/portfolioDeepCatalog";
import {
  Language,
  getLanguageFromPath,
  getDictionary,
  getHreflangAlternates,
  getLocalizedPath,
} from "@/lib/i18n";
import {
  Mail,
  Globe,
  PenTool,
  Search,
  Cpu,
  Layout as LayoutIcon,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  Calendar,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const SERVICE_ID_TO_INDEX: Record<string, number> = {
  "virtual-assistance": 0,
  "translation-localization": 1,
  "content-writing": 2,
  "online-research": 3,
  "digital-support": 4,
  "web-landing": 5,
};

export default function ServicesPage() {
  const location = useLocation();
  const lang = getLanguageFromPath(location.pathname);
  const dict = getDictionary(lang);
  const s = dict.servicesSection;
  const p = dict.productized;
  const canonicalUrl = `https://www.noemitomassetti.it${getLocalizedPath("services", lang)}`;

  useSEO({
    title: dict.meta.servicesTitle,
    description: dict.meta.servicesDesc,
    canonical: canonicalUrl,
    alternates: getHreflangAlternates("services"),
    ogType: "website",
  });

  const getServiceIcon = (id: string) => {
    switch (id) {
      case "virtual-assistance":
        return Mail;
      case "translation-localization":
        return Globe;
      case "content-writing":
        return PenTool;
      case "online-research":
        return Search;
      case "digital-support":
        return Cpu;
      case "web-landing":
        return LayoutIcon;
      default:
        return CheckCircle2;
    }
  };

  const [selectedService, setSelectedService] = useState<string>("");
  const locationState = location.state as { quoteDraft?: string; serviceId?: string } | null;

  const handleRequestService = (catId: string) => {
    const idx = SERVICE_ID_TO_INDEX[catId];
    const serviceName =
      typeof idx === "number" && dict.contactSection.form.serviceOptions[idx]
        ? dict.contactSection.form.serviceOptions[idx]
        : "";

    setSelectedService(serviceName);

    // Smooth scroll to the written contact/quote form
    const contactSection = document.getElementById("contact-section");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    // Gentle focus on message field to allow seamless quote details entry
    setTimeout(() => {
      const messageField = document.getElementById("form-message");
      if (messageField) {
        messageField.focus();
      }
    }, 450);
  };

  // Sync selectedService from URL parameter (e.g. ?service=translation-localization)
  // and handle smooth scrolling on both desktop and mobile
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const serviceParam = searchParams.get("service");

    if (serviceParam && serviceParam in SERVICE_ID_TO_INDEX) {
      const idx = SERVICE_ID_TO_INDEX[serviceParam];
      const serviceName =
        typeof idx === "number" && dict.contactSection.form.serviceOptions[idx]
          ? dict.contactSection.form.serviceOptions[idx]
          : "";

      if (serviceName) {
        setSelectedService(serviceName);
      }
    }

    if (location.hash === "#contact-section" || serviceParam) {
      const timer = setTimeout(() => {
        const contactSection = document.getElementById("contact-section");
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 150);

      return () => clearTimeout(timer);
    }
  }, [location.search, location.hash, lang, dict]);

  return (
    <Layout lang={lang}>
      {/* ── HERO ── */}
      <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24 border-b border-border/40">
        <div className="container max-w-5xl px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{s.tag}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground mb-4">
            {s.title}
          </h1>

          <p className="text-base sm:text-xl text-foreground/80 leading-relaxed max-w-3xl mx-auto mb-8">
            {s.subtitle}
          </p>

          <a href="#service-list" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90">
            {lang === "it" ? "Esplora i servizi" : lang === "fr" ? "Découvrir les services" : lang === "es" ? "Ver los servicios" : "Explore services"}
            <ArrowRight className="w-4 h-4" aria-hidden="true"/>
          </a>
        </div>
      </section>

      {/* ── DETAILED SERVICES BREAKDOWN ── */}
      <section id="service-list" className="py-12 md:py-16 border-b border-border/40 scroll-mt-24">
        <div className="container max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {s.categories.map((cat) => {
              const IconComponent = getServiceIcon(cat.id);
              const decision = SERVICE_DECISION_PATHS[cat.id];
              return (
                <div
                  key={cat.id}
                  id={cat.id}
                  className="bg-card border border-border/60 rounded-2xl p-7 flex flex-col justify-between hover:border-primary/50 transition-all shadow-sm hover:shadow-md group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <IconComponent className="w-6 h-6" />
                      </div>
                    </div>

                    <div>
                      <h2 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {cat.title}
                      </h2>
                      <p className="text-xs font-semibold text-primary/85 mt-1">
                        {cat.subtitle}
                      </p>
                    </div>

                    <p className="text-sm text-foreground/80 leading-relaxed">
                      {cat.description}
                    </p>

                    <div className="pt-2 border-t border-border/40">
                      <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
                        {lang === "it"
                          ? "Attività che posso svolgere:"
                          : lang === "fr"
                          ? "Exemples de prestations possibles :"
                          : lang === "es"
                          ? "Ejemplos de tareas que puedo realizar:"
                          : "Examples of available services:"}
                      </p>
                      <ul className="space-y-2">
                        {cat.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-foreground/85">
                            <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-6 mt-4 border-t border-border/30 space-y-3">
                    {decision && (
                      <Link className="inline-flex items-center gap-1.5 text-sm text-primary font-medium hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" to={getDeepPortfolioPath(decision.dossierId, lang)}>
                        {lang === "it" ? "Esamina un dossier dimostrativo" : lang === "fr" ? "Consulter un dossier de démonstration" : lang === "es" ? "Consultar un dossier demostrativo" : "Explore an original work sample"}
                        <ArrowRight aria-hidden="true" className="w-3.5 h-3.5" />
                      </Link>
                    )}
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRequestService(cat.id)}
                      className="w-full text-xs font-semibold text-primary hover:bg-primary/10 justify-between px-2 transition-colors cursor-pointer"
                    >
                      <span>
                        {lang === "it"
                          ? "Chiedi un preventivo per quest'area"
                          : lang === "fr"
                          ? "Demander un devis pour cette prestation"
                          : lang === "es"
                          ? "Solicitar un presupuesto para este servicio"
                          : "Request a quote for this service"}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── TRANSPARENT REFERENCE PRICING ── */}
      <PricingSection lang={lang} />

      {/* ── CONTACT & BOOKING SECTION ── */}
      <section id="contact-section" className="py-16 md:py-24 scroll-mt-12">
        <div className="container max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <ContactForm lang={lang} selectedService={selectedService} initialMessage={locationState?.quoteDraft} />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-secondary/20 border border-border/40 rounded-2xl p-6 text-xs text-muted-foreground space-y-2">
                <p className="font-semibold text-foreground">
                  {lang === "it" ? "Informativa sull'ambito delle prestazioni:" : lang === "fr" ? "Précisions sur le périmètre des prestations :" : lang === "es" ? "Información sobre el alcance de los servicios:" : "Scope and compliance disclosure:"}
                </p>
                <p className="leading-relaxed">
                  {dict.footer.disclaimer}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
