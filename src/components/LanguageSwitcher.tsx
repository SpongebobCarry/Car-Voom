'use client';

import {Globe} from 'lucide-react';
import {useLocale, useTranslations} from 'next-intl';
import {locales, usePathname, useRouter} from '@/navigation';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Define a type for our locales for type safety
type Locale = (typeof locales)[number];

export default function LanguageSwitcher() {
  const t = useTranslations('Header.languages');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const onSelectChange = (nextLocale: string) => {
    // Cast the string to our specific Locale type to satisfy TypeScript
    router.replace(pathname, {locale: nextLocale as Locale});
  };

  const languages = [
    {code: 'en', name: t('en')},
    {code: 'fr', name: t('fr')},
    {code: 'es', name: t('es')},
  ];

  return (
    <Select onValueChange={onSelectChange} defaultValue={locale}>
      <SelectTrigger className="w-auto gap-2 border-none bg-transparent text-foreground shadow-none focus:ring-0">
        <Globe className="h-5 w-5" />
        <div className="hidden sm:block">
          <SelectValue placeholder={t('select')} />
        </div>
      </SelectTrigger>
      <SelectContent>
        {languages.map((lang) => (
          <SelectItem key={lang.code} value={lang.code}>
            {lang.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
