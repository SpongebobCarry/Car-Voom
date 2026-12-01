
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { getTranslations } from "next-intl/server";

export default async function ContactPage() {
  const t = await getTranslations('ContactComponent');

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <ContactForm 
            contactTitle={t('title')}
            contactSubtitle={t('subtitle')}
            phoneTitle={t('phone')}
            emailTitle={t('email')}
            addressTitle={t('address')}
        />
      </main>
      <Footer />
    </div>
  );
}
