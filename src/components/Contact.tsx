import { getTranslations } from "next-intl/server";
import { ContactForm } from "./ContactForm";

export async function Contact() {
  const t = await getTranslations('ContactComponent');

  return (
      <ContactForm 
          contactTitle={t('title')}
          contactSubtitle={t('subtitle')}
          phoneTitle={t('phone')}
          emailTitle={t('email')}
          addressTitle={t('address')}
      />
  );
}
