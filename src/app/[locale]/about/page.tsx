import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CheckCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";

export default async function AboutPage() {
  const t = await getTranslations('AboutPage');
  const whyPoints = t.raw('whyPoints') as string[];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-foreground">
            <h1 className="text-3xl sm:text-4xl font-headline font-bold text-primary mb-6">{t('title')}</h1>
            <p className="text-lg text-muted-foreground mb-8">
              {t('intro')}
            </p>

            <div className="space-y-12">
              <div>
                <h2 className="text-2xl font-headline font-bold text-primary mb-4">{t('whoTitle')}</h2>
                <p className="mb-4">
                  {t('whoBody')}
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-headline font-bold text-primary mb-4">{t('offerTitle')}</h2>
                <h3 className="text-xl font-bold mb-2">{t('offerSubTitle')}</h3>
                <p className="mb-4">
                  {t('offerBody')}
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-headline font-bold text-primary mb-4">{t('whyTitle')}</h2>
                <ul className="list-inside space-y-3">
                  {whyPoints.map((point, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-primary rtl:ml-3 ltr:mr-3 mt-1 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-headline font-bold text-primary mb-4">{t('missionTitle')}</h2>
                <p className="mb-4 text-lg italic text-muted-foreground rtl:border-r-4 ltr:border-l-4 border-primary rtl:pr-4 ltr:pl-4 py-2">
                  {t('missionBody')}
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-headline font-bold text-primary mb-4">{t('contactTitle')}</h2>
                <p className="mb-4">
                  {t('contactBody')}
                </p>
                <div className="space-y-2">
                    <p>📞 {t('phone')} +1 (514) 820-6787</p>
                    <p>📧 {t('email')} </p>
                    <p>📍 {t('location')} 7146 Chem. de la Côte-des-Neiges, Montréal, QC H3R 2L9</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
