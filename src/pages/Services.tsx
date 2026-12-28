import { PUBLIC_SERVICE_COPY } from "@/lib/publicServiceCopy";
import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { useSEO } from "@/hooks/useSEO";
import { BookingButton } from "@/components/BookingButton";
import { ContactForm } from "@/components/ContactForm";
import { PricingSection } from "@/components/PricingSection";
import { SERVICE_DECISION_PATHS } from "@/lib/serviceDecisionPaths";
import { COLLABORATION_GUIDANCE } from "@/lib/collaborationGuidance";
import { getPortfolioDocumentPath } from "@/lib/portfolioDocumentPaths";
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
      <section className="nt-hero relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24 border-b border-border/40">
        <div className="container max-w-5xl px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{s.tag}</span>
          </div>

          <h1 className="nt-editorial-heading text-4xl sm:text-5xl text-foreground mb-5">
            {s.title}
          </h1>

          <p className="text-base sm:text-xl text-foreground/80 leading-relaxed max-w-3xl mx-auto mb-8">
            {s.subtitle}
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground max-w-3xl mx-auto mb-6">{PUBLIC_SERVICE_COPY[lang].scope}</p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <BookingButton
              size="lg"
              className="w-full sm:w-auto px-8 py-6 rounded-full font-bold text-sm uppercase tracking-wider hover:scale-105 transition-all shadow-md"
            >
              <Calendar className="w-4 h-4 mr-2" />
              {dict.nav.bookCall}
            </BookingButton>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="w-full sm:w-auto px-8 py-6 rounded-full font-semibold text-sm"
            >
              <a href="#contact-section">
                {dict.nav.getInTouch}
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* ── DETAILED SERVICES BREAKDOWN ── */}
      <section className="py-16 md:py-24 border-b border-border/40">
        <div className="container max-w-6xl px-4 sm:px-6">
          {/* International Market Highlight Banner */}
          <div className="mb-12 p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/20 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary uppercase tracking-wider">
                <Globe className="w-3.5 h-3.5" />
                <span>
                  {lang === "it"
                    ? "Traduzioni IT ↔ EN/FR/ES e localizzazione"
                    : lang === "fr" ? "Traduction IT ↔ EN/FR/ES et localisation"
                    : lang === "es" ? "Traducción IT ↔ EN/FR/ES y localización"
                    : "IT ↔ EN/FR/ES translation and localisation"}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-foreground">
                {lang === "it"
                  ? "Hai contenuti professionali da tradurre o localizzare?"
                  : lang === "fr" ? "Vous souhaitez traduire ou adapter vos contenus ?"
                  : lang === "es" ? "¿Necesitas traducir o adaptar contenidos profesionales?"
                  : "Need translation between Italian and EN/FR/ES?"}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
                {lang === "it"
                  ? "Traduzione, revisione e localizzazione di contenuti web e comunicazioni professionali tra italiano e EN/FR/ES."
                  : lang === "fr" ? "Traduction IT ↔ EN/FR/ES, révision de contenus web et adaptation linguistique pour le marché italien."
                  : lang === "es" ? "Traducción, revisión y localización de contenidos web y comunicaciones profesionales entre el italiano y EN/FR/ES."
                  : "Translation, editing and localisation between Italian and EN/FR/ES for websites, landing pages and professional communications."}
              </p>
            </div>
            <Button asChild className="rounded-full shrink-0 font-semibold text-xs uppercase tracking-wider">
              <Link to={getLocalizedPath("italianLocalisation", lang)}>
                <span>{lang === "it" ? "Scopri la localizzazione in italiano" : lang === "fr" ? "Découvrir la localisation en italien" : lang === "es" ? "Descubrir la localización al italiano" : "Explore Italian localisation"}</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {s.categories.map((cat) => {
              const IconComponent = getServiceIcon(cat.id);
              const decision = SERVICE_DECISION_PATHS[cat.id];
              const macroTags: Record<string, Record<Language, string>> = {
                "virtual-assistance": { it: "Back office operativo", en: "Virtual assistance & back office", fr: "Secrétariat et back-office", es: "Secretaría y back office" },
                "digital-support": { it: "Organizzazione digitale", en: "Digital organisation", fr: "Organisation numérique", es: "Organización digital" },
                "translation-localization": { it: "Traduzioni IT ↔ EN/FR/ES", en: "IT ↔ EN/FR/ES Translation", fr: "Traduction IT ↔ EN/FR/ES", es: "Traducción IT ↔ EN/FR/ES" },
                "content-writing": { it: "Scrittura e revisione testi", en: "Content writing & editing", fr: "Rédaction et révision", es: "Redacción y revisión" },
                "online-research": { it: "Ricerche informative", en: "Informational research", fr: "Recherche documentaire", es: "Investigación informativa" },
                "web-landing": { it: "Contenuti per il web", en: "Website content", fr: "Contenus pour sites web", es: "Contenidos web" },
              };
              const macroTag = macroTags[cat.id]?.[lang] ?? cat.title;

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
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border/40">
                        {macroTag}
                      </span>
                    </div>

                    <div>
                      <h2 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {cat.title}
                      </h2>
                      <p className="text-xs font-semibold text-primary/85 mt-1">
                        {cat.subtitle}
                      </p>
                    </div>

                    {decision && (
                      <p className="text-sm font-semibold text-foreground/90 bg-secondary/25 rounded-lg p-3">
                        {decision.need[lang]}
                      </p>
                    )}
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
                    {decision && (
                      <p className="text-xs sm:text-sm text-muted-foreground border-l-2 border-primary/40 pl-3">
                        {decision.possibleOutcome[lang]}
                      </p>
                    )}
                  </div>

                  <div className="pt-6 mt-4 border-t border-border/30 space-y-3">
                    {decision && (
                      <Link className="inline-flex items-center gap-1.5 text-sm text-primary font-medium hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" to={(({"inbox-calendar-triage":"12","en-it-digital-onboarding":"04","customer-care-escalations":"11","research-existing-italian-customers":"07","catalogue-price-list-proofreading":"19","website-help-page-microcopy":"06"} as Record<string,string>)[decision.dossierId] ? getPortfolioDocumentPath(({"inbox-calendar-triage":"12","en-it-digital-onboarding":"04","customer-care-escalations":"11","research-existing-italian-customers":"07","catalogue-price-list-proofreading":"19","website-help-page-microcopy":"06"} as Record<string,string>)[decision.dossierId],lang) : getLocalizedPath("portfolio",lang))}>
                        {lang === "it" ? "Consulta un lavoro completo" : lang === "fr" ? "Consulter un travail complet" : lang === "es" ? "Consultar un trabajo completo" : "Read a complete work"}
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

      {/* ── PRODUCTIZED PACKAGES ── */}
      <section className="py-16 md:py-24 bg-secondary/15 border-b border-border/40">
        <div className="container max-w-6xl px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-wider mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>{p.tag}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3">
              {p.title}
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              {p.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {p.packages.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-card border border-border/60 rounded-2xl p-7 sm:p-8 flex flex-col justify-between shadow-sm hover:border-primary/40 transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                      {pkg.badge}
                    </span>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
                      <Clock className="w-3.5 h-3.5 text-primary" />
                      <span>{pkg.turnaround}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-foreground">{pkg.title}</h3>
                  <div className="rounded-lg bg-secondary/25 px-3 py-2">
                    <p className="text-xs font-bold uppercase tracking-wide text-primary mb-1">
                      {lang === "it" ? "A chi può essere utile" : lang === "fr" ? "Pour qui ?" : lang === "es" ? "¿A quién puede ayudar?" : "Who it may help"}
                    </p>
                    <p className="text-sm text-foreground/85">{COLLABORATION_GUIDANCE[pkg.id]?.[lang]}</p>
                  </div>
                  <p className="text-sm text-foreground/80 leading-relaxed">{pkg.description}</p>

                  <div className="pt-3 border-t border-border/40">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2.5">
                      {lang === "it"
                        ? "Esempi di risultati possibili:"
                        : lang === "fr"
                        ? "Exemples de livrables possibles :"
                        : lang === "es"
                        ? "Ejemplos de entregables posibles:"
                        : "Examples of possible deliverables:"}
                    </p>
                    <ul className="space-y-2">
                      {pkg.deliverables.map((d, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-foreground/85">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-border/40">
                  <BookingButton
                    className="w-full py-5 rounded-xl font-bold text-xs uppercase tracking-wider"
                  >
                    {dict.nav.bookCall}
                  </BookingButton>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto">
            {p.customScopeNote}
          </p>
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
              <div className="bg-card border border-border/60 rounded-2xl p-6 sm:p-8 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-4">
                  <Calendar className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {dict.contactSection.directBooking.title}
                </h3>
                <p className="text-sm text-foreground/80 leading-relaxed mb-6">
                  {dict.contactSection.directBooking.desc}
                </p>

                <ul className="space-y-2 mb-6">
                  {dict.contactSection.directBooking.specs.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-foreground/85">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <BookingButton
                  className="w-full py-6 rounded-xl font-bold text-xs uppercase tracking-wider"
                >
                  {dict.contactSection.directBooking.btnLabel}
                </BookingButton>
              </div>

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

