import {Link} from "@/navigation";
import {getTranslations} from 'next-intl/server';
import { Button } from "@/components/ui/button";

export async function Footer() {
  const t = await getTranslations('Footer');
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-6">
      <div className="container mx-auto px-4 flex flex-col items-center gap-4">
        <p>{t('copyright', {year})}</p>
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6">
          <Button asChild variant="link" className="text-primary-foreground">
            <Link href="/about">{t('about')}</Link>
          </Button>
          <Button asChild variant="link" className="text-primary-foreground">
            <Link href="/contact">{t('contact')}</Link>
          </Button>
          <Button asChild variant="link" className="text-primary-foreground">
            <Link href="/privacy">{t('privacy')}</Link>
          </Button>
          <Button asChild variant="link" className="text-primary-foreground">
            <Link href="/copyright">{t('copyrightPolicy')}</Link>
          </Button>
        </div>
      </div>
    </footer>
  );
}
