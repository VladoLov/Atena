import { ChevronDown } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigations";

import FlipCard from "./FlipCard";
import { sensorIcons } from "../SensorIcons";

const servicePath = "/services/lifestyle-beauty-genetic-testing";

export default function LifestyleBeautySection() {
  const locale = useLocale();
  const t = useTranslations("LifestyleBeautyTesting");

  const cards = Object.entries(sensorIcons).map(([id, icon]) => ({
    id,
    icon,
    title: t(`sensors.${id}.title`),
    description: t(`home.sensors.${id}`),
    href: `/${locale}${servicePath}`,
    tone: "helix",
  }));

  return (
    <section
      aria-labelledby="lifestyle-beauty-home-heading"
      className="bg-gradient-to-b from-transparent via-helix-50/90 via-45% to-white py-12 text-helix-950 lg:py-16"
    >
      <div className="container mx-auto space-y-9 px-4 md:px-6">
        <header className="mx-auto max-w-2xl space-y-3 text-center">
          <p className="text-sm font-semibold tracking-wider text-helix-700">
            {t("home.eyebrow")}
          </p>
          <h2
            id="lifestyle-beauty-home-heading"
            className="text-4xl font-bold md:text-5xl"
          >
            {t("home.heading")}
          </h2>
          <p className="text-lg">{t("home.intro")}</p>
          <p className="text-lg">{t("home.invitation")}</p>
        </header>

        <div className="hidden gap-8 lg:grid lg:grid-cols-3 [@media(hover:none)]:!hidden">
          {cards.map(({ id, ...card }) => (
            <FlipCard key={id} {...card} />
          ))}
        </div>

        {/*    <div className="grid gap-4 sm:grid-cols-2 lg:hidden [@media(hover:none)]:lg:grid">
          {cards.map(({ id, ...card }) => (
            <PiereCard key={id} {...card} ctaText={t("home.learnMore")} />
          ))}
        </div> */}
        <div className="divide-y divide-helix-100 overflow-hidden rounded-xl border border-helix-100 bg-white lg:hidden [@media(hover:none)]:lg:block">
          {cards.map(({ id, icon: Icon, title, description }) => (
            <details
              key={id}
              name="lifestyle-beauty-sensors"
              className="group open:bg-helix-50"
            >
              <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 px-4 py-2 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-helix-700 [&::-webkit-details-marker]:hidden">
                <Icon
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-helix-700"
                />
                <span className="flex-1">{title}</span>
                <ChevronDown
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-helix-700 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                />
              </summary>

              <p className="pb-3 pl-12 pr-4 text-sm leading-relaxed">
                {description}
              </p>
            </details>
          ))}
        </div>

        <div className="space-y-3 border-t border-helix-100 pt-8 text-center">
          <h3 className="text-2xl font-bold md:text-3xl">
            {t("home.closing")}
          </h3>
          <p className="text-lg">{t("home.closingDescription")}</p>
          <Link
            href={servicePath}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-helix-700 px-5 py-3 text-center font-semibold text-white transition-colors hover:bg-helix-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-helix-700"
          >
            {t("home.cta")} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
