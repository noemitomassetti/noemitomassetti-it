import { SERVICE_AREA_DETAILS } from "@/lib/serviceAreaDetails";
import { PUBLIC_SERVICE_COPY } from "@/lib/publicServiceCopy";
import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { useSEO } from "@/hooks/useSEO";
import { BookingButton } from "@/components/BookingButton";
import { ContactForm } from "@/components/ContactForm";
import {
  getLanguageFromPath,
  getDictionary,
  getHreflangAlternates,
  getLocalizedPath,
} from "@/lib/i18n";
import {
  Mail,
  Globe,
  CheckCircle2,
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
  "customer-care": 7,
};

export default function ServicesPage() {
  const location = useLocation();
  const lang = getLanguageFromPath(location.pathname);
  const dict = getDictionary(lang);
  const s = dict.servicesSection;
  const canonicalUrl = `https://www.noemitomassetti.it${getLocalizedPath("services", lang)}`;

  useSEO({
    title: dict.meta.servicesTitle,
    description: dict.meta.servicesDesc,
    canonical: canonicalUrl,
    alternates: getHreflangAlternates("services"),
    ogType: "website",
  });


  const [selectedService, setSelectedService] = useState<string>("");
  const locationState = location.state as { quoteDraft?: string; serviceId?: string } | null;

  const handleRequestService = (catId: string) => {
    const idx = SERVICE_ID_TO_INDEX[catId];
    const serviceName = PUBLIC_SERVICE_COPY[lang].items[idx===1||idx===2?0:idx===7?2:1]?.[0] ?? "";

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
      const serviceName = PUBLIC_SERVICE_COPY[lang].items[idx===1||idx===2?0:idx===7?2:1]?.[0] ?? "";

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
            {({it:"Traduzione e localizzazione, segreteria da remoto, back office operativo e assistenza clienti scritta. Puoi affidarmi una singola attività o concordare una collaborazione continuativa.",en:"Translation and localisation, remote secretarial support, operational back office and written customer care. You can commission a specific task or arrange ongoing support.",fr:"Traduction et localisation, secrétariat à distance, back-office opérationnel et assistance client écrite. Vous pouvez me confier une mission ponctuelle ou convenir d’une collaboration régulière.",es:"Traducción y localización, secretaría a distancia, back office operativo y atención escrita al cliente. Puedes encargarme una tarea puntual o acordar una colaboración continuada."})[lang]}
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground max-w-3xl mx-auto mb-6">{PUBLIC_SERVICE_COPY[lang].scope}</p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild className="w-full sm:w-auto"><a href="#contact-section">{({it:"Richiedi un preventivo",en:"Request a quote",fr:"Demander un devis",es:"Solicitar presupuesto"})[lang]}</a></Button>
            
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

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {PUBLIC_SERVICE_COPY[lang].items.map(([title, description], i) => {
              const id = ["translation-localization","virtual-assistance","customer-care"][i];
              const Icon = [Globe,Mail,ShieldCheck][i];
              return <article key={id} id={id} className="scroll-mt-24 bg-card border border-border rounded-2xl p-6 space-y-5">
                {i===1 && <span id="online-research" className="scroll-mt-24"/>}
                {i===1 && <span id="digital-support" className="scroll-mt-24"/>}
                {i===1 && <span id="web-landing" className="scroll-mt-24"/>}
                {i===0 && <span id="content-writing" className="scroll-mt-24"/>}
                <Icon className="w-7 h-7 text-primary" aria-hidden="true"/>
                <h2 className="text-xl font-bold">{title}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
                <p className="text-xs text-muted-foreground">{({it:"Attività che posso svolgere: il perimetro si concorda per iscritto.",en:"Examples of possible deliverables: the scope is agreed in writing.",fr:"Exemples de prestations possibles : le périmètre est convenu par écrit.",es:"Ejemplos de actividades posibles: el alcance se acuerda por escrito."})[lang]}</p>
                {SERVICE_AREA_DETAILS[lang][i].map(group=><details key={group.title} className="border-t border-border pt-3">
                  <summary className="cursor-pointer font-semibold leading-snug">{group.title}</summary>
                  <ul className="mt-3 space-y-3 text-sm leading-relaxed">{group.items.map(item=><li key={item} className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-1 shrink-0 text-primary" aria-hidden="true"/><span>{item}</span></li>)}</ul>
                </details>)}
                <Button className="w-full" onClick={()=>handleRequestService(id)}>{({it:"Richiedi un preventivo",en:"Request a quote",fr:"Demander un devis",es:"Solicitar presupuesto"})[lang]}<ArrowRight className="ml-2 w-4 h-4"/></Button>
              </article>;
            })}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">{PUBLIC_SERVICE_COPY[lang].short}</p>
        </div>
      </section>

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

