import Image from "next/image";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { sensorIcons } from "@/components/SensorIcons";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "@/i18n/navigations";

const lifestyleSensors = [
  { id: "weight", icon: sensorIcons.weight },
  { id: "nutrition", icon: sensorIcons.nutrition },
  { id: "performance", icon: sensorIcons.performance },
  { id: "burnout", icon: sensorIcons.burnout },
  { id: "biologicalAge", icon: sensorIcons.biologicalAge },
];

export async function generateMetadata({ params: { locale } }) {
  const t = await getTranslations({
    locale,
    namespace: "LifestyleBeautyTesting",
  });
  const path = "/services/lifestyle-beauty-genetic-testing";

  return {
    title: t("title"),
    description: t("lifestyle.description"),
    alternates: {
      canonical: `https://atenagenomics.com/${locale}${path}`,
      languages: {
        en: `https://atenagenomics.com/en${path}`,
        bs: `https://atenagenomics.com/bhs${path}`,
      },
    },
  };
}

function SensorCard({ icon: Icon, title, description }) {
  return (
    <Card className="border-lightBlue-100 bg-gradient-to-br from-lightBlue-50 to-white">
      <CardContent className="flex items-start gap-4 p-6">
        <div className="shrink-0 rounded-full bg-lightBlue-100 p-3">
          <Icon aria-hidden="true" className="h-6 w-6 text-lightBlue-600" />
        </div>
        <div>
          <h3 className="mb-2 text-xl font-semibold text-lightBlue-700">
            {title}
          </h3>
          <p className="leading-relaxed text-platinum-950">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function LifestyleBeautyGeneticTesting() {
  const t = useTranslations("LifestyleBeautyTesting");

  return (
    <main>
      <section className="relative flex h-[300px] items-center justify-center md:h-[400px] lg:h-[500px]">
        <Image
          src="/lifestyle-beauty-hero.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <h1 className="relative px-4 text-balance text-center text-4xl font-bold text-white md:text-5xl lg:text-6xl">
          {t("title")}
        </h1>
      </section>

      <div className="mx-auto max-w-4xl space-y-10 px-4 py-12 md:px-6">
        <section aria-labelledby="lifestyle-heading" className="space-y-4">
          <h2
            id="lifestyle-heading"
            className="text-3xl font-bold text-platinum-950 md:text-4xl"
          >
            {t("lifestyle.title")}
          </h2>
          <div className="flex items-center gap-2" aria-hidden="true">
            <div className="h-1 w-20 rounded-full bg-lightBlue-500" />
            <div className="h-1 w-10 rounded-full bg-lightBlue-300" />
            <div className="h-1 w-5 rounded-full bg-lightBlue-200" />
          </div>
          <p className="text-lg leading-relaxed text-platinum-950">
            {t("lifestyle.description")}
          </p>
          <Tabs defaultValue="weight" className="w-full">
            <TabsList
              aria-label={t("lifestyle.title")}
              className="grid h-auto w-full grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5"
            >
              {lifestyleSensors.map(({ id }) => (
                <TabsTrigger
                  key={id}
                  value={id}
                  className="h-full whitespace-normal text-center data-[state=active]:bg-lightBlue-100 data-[state=active]:text-lightBlue-800"
                >
                  {t(`sensors.${id}.title`)}
                </TabsTrigger>
              ))}
            </TabsList>
            {lifestyleSensors.map(({ id, icon }) => (
              <TabsContent key={id} value={id} className="mt-4">
                <SensorCard
                  icon={icon}
                  title={t(`sensors.${id}.title`)}
                  description={t(`sensors.${id}.description`)}
                />
              </TabsContent>
            ))}
          </Tabs>
        </section>

        <section aria-labelledby="beauty-heading" className="space-y-4">
          <h2
            id="beauty-heading"
            className="text-3xl font-bold text-platinum-950 md:text-4xl"
          >
            {t("beauty.title")}
          </h2>
          <p className="text-lg leading-relaxed text-platinum-950">
            {t("beauty.description")}
          </p>
          <SensorCard
            icon={sensorIcons.beauty}
            title={t("sensors.beauty.title")}
            description={t("sensors.beauty.description")}
          />
        </section>

        <div className="rounded-xl bg-gradient-to-r from-lightBlue-300 to-lightBlue-400 p-8 text-center">
          <Link
            href="/contact"
            className="inline-block rounded-lg bg-white px-6 py-3 font-medium text-rich-black transition-colors hover:bg-lightBlue-50"
          >
            {t("contact")}
          </Link>
        </div>
      </div>
    </main>
  );
}
