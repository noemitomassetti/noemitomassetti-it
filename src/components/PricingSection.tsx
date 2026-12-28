import { Language } from "@/lib/i18n";
import { BookingButton } from "@/components/BookingButton";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { PRICING_DATA } from "@/lib/pricingData";

interface PricingSectionProps {
  lang: Language;
}

export function PricingSection({ lang }: PricingSectionProps) {
  const title = PRICING_DATA.title[lang] || PRICING_DATA.title.en;
  const subtitle = PRICING_DATA.subtitle[lang] || PRICING_DATA.subtitle.en;
  const disclaimer = PRICING_DATA.disclaimer[lang] || PRICING_DATA.disclaimer.en;
  const bookCall = PRICING_DATA.bookCall[lang] || PRICING_DATA.bookCall.en;

  const disclaimerPrefix =
    lang === "it"
      ? "Nota di trasparenza: "
      : lang === "fr"
      ? "Note de transparence : "
      : lang === "es"
      ? "Nota de transparencia: "
      : "Transparency notice: ";

  return (
    <section id="pricing" className="nt-section nt-section-accent">
      <div className="nt-section-inner">
        <div className="max-w-3xl mb-8">
          <h2 className="nt-section-title mb-4">
            {title}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
          {PRICING_DATA.categories.map((srv) => {
            const catTitle = srv.title[lang] || srv.title.en;
            const catRate = srv.rate[lang] || srv.rate.en;
            const catRateDetail = srv.rateDetail[lang] || srv.rateDetail.en;
            const catItems = srv.items[lang] || srv.items.en;

            return (
              <div
                key={srv.id}
                className="nt-service-card flex flex-col"
              >
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {catTitle}
                    </h3>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="nt-editorial-heading text-3xl sm:text-4xl text-primary">
                        {catRate}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {catRateDetail}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border/40">
                    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                      {catItems.map((it, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm text-foreground/90 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-border/40">
                  <BookingButton
                    lang={lang}
                    variant="outline"
                    className="nt-outline-cta w-full sm:w-auto px-6 py-3 h-auto rounded-lg text-sm font-semibold"
                  >
                    <span>{bookCall}</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-2" />
                  </BookingButton>
                </div>
              </div>
            );
          })}
        </div>

        {/* Disclaimer box */}
        <div className="mt-7 border-t border-border pt-5 max-w-5xl text-sm text-muted-foreground leading-relaxed">
          <p>
            <strong className="text-foreground">{disclaimerPrefix}</strong>
            {disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}

