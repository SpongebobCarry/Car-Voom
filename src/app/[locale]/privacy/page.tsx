
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getTranslations } from "next-intl/server";

export default async function PrivacyPolicyPage({params: {locale}}: {params: {locale: string}}) {
  const t = await getTranslations({locale, namespace: 'PrivacyPage'});
  const lastUpdatedDate = new Date().toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const infoPoints = t.raw('infoPoints') as string[];
  const purposePoints = t.raw('purposePoints') as string[];
  const sharingPoints = t.raw('sharingPoints') as string[];
  const rightsPoints = t.raw('rightsPoints') as string[];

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

            <h2 className="text-2xl font-headline font-bold text-primary mt-8 mb-4">{t('infoTitle')}</h2>
            <p className="mb-4">
              {t('infoBody')}
            </p>
            <ul className="list-disc list-inside mb-4 space-y-2 pl-4">
              {infoPoints.map((point, index) => <li key={index}>{point}</li>)}
            </ul>

            <h2 className="text-2xl font-headline font-bold text-primary mt-8 mb-4">{t('purposeTitle')}</h2>
            <p className="mb-4">
              {t('purposeBody')}
            </p>
            <ul className="list-disc list-inside mb-4 space-y-2 pl-4">
              {purposePoints.map((point, index) => <li key={index}>{point}</li>)}
            </ul>

            <h2 className="text-2xl font-headline font-bold text-primary mt-8 mb-4">{t('consentTitle')}</h2>
            <p className="mb-4">
              {t('consentBody')}
            </p>

            <h2 className="text-2xl font-headline font-bold text-primary mt-8 mb-4">{t('storageTitle')}</h2>
            <p className="mb-4">
              {t('storageBody')}
            </p>

            <h2 className="text-2xl font-headline font-bold text-primary mt-8 mb-4">{t('sharingTitle')}</h2>
            <p className="mb-4">
              {t('sharingBody')}
            </p>
            <ul className="list-disc list-inside mb-4 space-y-2 pl-4">
              {sharingPoints.map((point, index) => <li key={index}>{point}</li>)}
            </ul>

            <h2 className="text-2xl font-headline font-bold text-primary mt-8 mb-4">{t('rightsTitle')}</h2>
            <p className="mb-4">
              {t('rightsBody')}
            </p>
            <ul className="list-disc list-inside mb-4 space-y-2 pl-4">
              {rightsPoints.map((point, index) => <li key={index}>{point}</li>)}
            </ul>
            <p className="my-4">{t('rightsContact')}</p>
            <p className="mb-4" dangerouslySetInnerHTML={{ __html: t.raw('contactInfo') }} />

            <h2 className="text-2xl font-headline font-bold text-primary mt-8 mb-4">{t('cookiesTitle')}</h2>
            <p className="mb-4">
              {t('cookiesBody')}
            </p>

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
