
import { getTranslations } from "next-intl/server";
import { Card, CardTitle, CardContent } from "@/components/ui/card";
import Image from "next/image";

export async function Merchandise() {
  const t = await getTranslations('Merchandise');

  const merchandiseItems = [
    {
      image: "/Car images/Merchandise/T-shirt.webp",
      title: t('apparel.title'),
      description: t('apparel.description'),
      hint: "t-shirt apparel"
    },
    {
      image: "/Car images/Merchandise/Car Wrap.webp",
      title: t('wraps.title'),
      description: t('wraps.description'),
      hint: "car wrap"
    },
  ];

  return (
    <section id="merchandise" className="py-16 sm:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary">{t('title')}</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {merchandiseItems.map((item, index) => (
            <Card key={index} className="flex flex-col overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="relative h-56 w-full">
                    <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover"
                        data-ai-hint={item.hint}
                    />
                </div>
              <CardContent className="p-6 text-center flex-grow flex flex-col">
                <CardTitle className="font-headline text-xl mb-2">{item.title}</CardTitle>
                <p className="text-muted-foreground flex-grow">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
