
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Inventory } from "@/components/Inventory";
import { Button } from "@/components/ui/button";
import { Link } from "@/navigation";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { Merchandise } from "@/components/Merchandise";

export default async function Home({params: {locale}}: {params: {locale: string}}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations('HomePage');

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section id="home" className="py-20 sm:py-32 text-center bg-card">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-headline font-bold text-primary mb-4 animate-fade-in-down">
              {t('title')}
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-8 animate-fade-in-up">
              {t('subtitle')}
            </p>
            <div className="animate-fade-in-up animation-delay-300">
              <Button asChild size="lg">
                <a href="#inventory">{t('viewCars')}</a>
              </Button>
            </div>
          </div>
        </section>

        <Inventory />
        <Merchandise />
      </main>
      <Footer />
    </div>
  );
}
