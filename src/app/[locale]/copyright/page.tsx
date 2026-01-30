
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getTranslations } from "next-intl/server";

export default async function CopyrightPolicyPage({params: {locale}}: {params: {locale: string}}) {
  const t = await getTranslations({locale, namespace: 'CopyrightPage'});
  const lastUpdatedDate = new Date().toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const introPoints = t.raw('introPoints') as string[];
  const permittedUseYouMayPoints = t.raw('permittedUseYouMayPoints') as string[];
  const permittedUseYouMayNotPoints = t.raw('permittedUseYouMayNotPoints') as string[];
  const reportingPoints = t.raw('reportingPoints') as string[];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-foreground">
            <h1 className="text-3xl sm:text-4xl font-headline font-bold text-primary mb-6">{t('title')}</h1>
            <p className="mb-4">
              <strong>{t('lastUpdated')}</strong> {lastUpdatedDate}
            </p>
            <p className="mb-4">
              {t('intro')}
            </p>
            <ul className="list-disc list-inside mb-4 space-y-2 pl-4">
              {introPoints.map((point, index) => <li key={index}>{point}</li>)}
            </ul>

            <h2 className="text-2xl font-headline font-bold text-primary mt-8 mb-4">{t('ownershipTitle')}</h2>
            <p className="mb-4">
              {t('ownershipBody')}
            </p>

            <h2 className="text-2xl font-headline font-bold text-primary mt-8 mb-4">{t('permittedUseTitle')}</h2>
            <p className="mb-2">{t('permittedUseYouMay')}</p>
            <ul className="list-disc list-inside mb-4 space-y-2 pl-4">
              {permittedUseYouMayPoints.map((point, index) => <li key={index}>{point}</li>)}
            </ul>
            <p className="mb-2">{t('permittedUseYouMayNot')}</p>
            <ul className="list-disc list-inside mb-4 space-y-2 pl-4">
                {permittedUseYouMayNotPoints.map((point, index) => <li key={index}>{point}</li>)}
            </ul>

            <h2 className="text-2xl font-headline font-bold text-primary mt-8 mb-4">{t('thirdPartyTitle')}</h2>
            <p className="mb-4">
                {t('thirdPartyBody')}
            </p>

            <h2 className="text-2xl font-headline font-bold text-primary mt-8 mb-4">{t('reportingTitle')}</h2>
            <p className="mb-4">
              {t('reportingBody')}
            </p>
             <ul className="list-disc list-inside mb-4 space-y-2 pl-4">
              {reportingPoints.map((point, index) => <li key={index}>{point}</li>)}
            </ul>
            <p className="mb-4" dangerouslySetInnerHTML={{ __html: t.raw('contactInfo') }} />

            <h2 className="text-2xl font-headline font-bold text-primary mt-8 mb-4">{t('updatesTitle')}</h2>
            <p className="mb-4">
              {t('updatesBody')}
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
