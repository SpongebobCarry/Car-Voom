import { notFound } from 'next/navigation';
import Image from 'next/image';
import {Link} from '@/navigation';
import { cars } from '@/lib/data';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { ArrowLeft, Gauge, CalendarDays } from 'lucide-react';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { cn } from '@/lib/utils';

export default async function CarDetailPage({ params }: { params: { id: string, locale: string } }) {
  unstable_setRequestLocale(params.locale);
  const t = await getTranslations('CarDetailsPage');
  const tInventory = await getTranslations('Inventory');
  const tDesc = await getTranslations('CarDescriptions');
  
  const car = cars.find((c) => c.id === parseInt(params.id, 10));

  if (!car) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <Button asChild variant="ghost" className="mb-8">
            <Link href="/#inventory">
              <ArrowLeft className="rtl:rotate-180 rtl:ml-2 ltr:mr-2 h-4 w-4" />
              {t('back')}
            </Link>
          </Button>
          <Card className="overflow-hidden shadow-lg">
            <div className="grid md:grid-cols-2 gap-0 md:gap-8">
              <div className="relative h-80 md:h-auto w-full p-0">
                <Carousel className="w-full h-full">
                  <CarouselContent>
                    {car.images.map((image, index) => (
                      <CarouselItem key={index}>
                        <div className="relative h-80 md:h-[500px] w-full">
                          <Image
                            src={image}
                            alt={`${car.name} image ${index + 1}`}
                            fill
                            className="object-cover"
                            data-ai-hint={`${car.name.split(' ')[1]} car`}
                          />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="absolute left-4" />
                  <CarouselNext className="absolute right-4" />
                </Carousel>
              </div>
              <div className="flex flex-col">
                <CardHeader className="p-6">
                  <div className="flex justify-between items-start gap-4">
                    <CardTitle className="font-headline text-3xl md:text-4xl">{car.name}</CardTitle>
                    <Badge
                      className={cn(
                        "text-base whitespace-nowrap",
                        car.status === "available" && "bg-green-600 text-white hover:bg-green-700",
                        car.status === "sold" && "bg-red-600 text-white hover:bg-red-700"
                      )}
                    >
                      {tInventory(`status.${car.status}`)}
                    </Badge>
                  </div>
                  <p className="text-3xl font-bold text-primary pt-2">
                    ${car.price.toLocaleString()}
                  </p>
                </CardHeader>
                <CardContent className="flex-grow p-6 space-y-6 text-base">
                  <div className="grid grid-cols-2 gap-4 text-muted-foreground">
                    <div className="flex items-center gap-3">
                      <Gauge className="h-6 w-6 text-accent-foreground" />
                      <div>
                        <p className="font-semibold text-foreground">{t('mileage')}</p>
                        <span>{car.mileage.toLocaleString()} {t('miles')}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <CalendarDays className="h-6 w-6 text-accent-foreground" />
                      <div>
                        <p className="font-semibold text-foreground">{t('year')}</p>
                        <span>{car.year}</span>
                      </div>
                    </div>
                  </div>
                  <div className="prose prose-sm sm:prose-base max-w-none text-foreground pt-4">
                    <p>
                      {tDesc(car.description)}
                    </p>
                  </div>
                </CardContent>
                <div className="p-6 bg-secondary/30 mt-auto">
                  <Button size="lg" className="w-full" disabled={car.status === 'sold'}>
                    {t('contact')}
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
