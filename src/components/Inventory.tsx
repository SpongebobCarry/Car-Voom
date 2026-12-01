import Image from "next/image";
import {Link} from "@/navigation";
import { cars } from "@/lib/data";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Gauge, CalendarDays, CheckCircle, XCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/utils";
import { Separator } from "./ui/separator";

export async function Inventory() {
  const t = await getTranslations('Inventory');
  
  const availableCars = cars.filter(car => car.status === 'available');
  const soldCars = cars.filter(car => car.status === 'sold');

  return (
    <section id="inventory" className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary">{t('title')}</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {availableCars.map((car) => (
            <Card key={car.id} className="flex flex-col overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <CardHeader className="p-0">
                <div className="relative h-56 w-full">
                  <Image
                    src={car.images[0]}
                    alt={car.name}
                    fill
                    className="object-cover"
                    data-ai-hint={`${car.name.split(' ')[1]} car`}
                  />
                  <Badge
                    className={cn(
                      "absolute top-4 right-4 text-white",
                      car.status === "available" && "bg-green-600 hover:bg-green-700",
                    )}
                  >
                    <CheckCircle className="mr-2 h-4 w-4" />
                    {t(`status.${car.status}`)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="flex-grow p-6">
                <CardTitle className="font-headline text-2xl mb-2">{car.name}</CardTitle>
                <p className="text-2xl font-bold text-primary mb-4">
                  ${car.price.toLocaleString()}
                </p>
                <div className="space-y-3 text-muted-foreground">
                   <div className="flex items-center gap-3">
                    <Gauge className="h-5 w-5 text-accent-foreground" />
                    <span>{t('miles', {count: car.mileage.toLocaleString()})}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CalendarDays className="h-5 w-5 text-accent-foreground" />
                    <span>{t('year', {year: car.year})}</span>
                  </div>
                 </div>
              </CardContent>
              <CardFooter className="p-6 bg-secondary/30">
                <Button asChild className="w-full">
                  <Link href={`/inventory/${car.id}`}>{t('viewDetails')}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {soldCars.length > 0 && (
          <>
            <div className="my-16">
                <div className="relative">
                    <Separator />
                    <h3 className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-background px-4 text-lg font-medium text-muted-foreground">
                        {t('soldCarsTitle')}
                    </h3>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {soldCars.map((car) => (
                <Card key={car.id} className="flex flex-col overflow-hidden bg-secondary/30 opacity-70">
                  <CardHeader className="p-0">
                    <div className="relative h-56 w-full">
                      <Image
                        src={car.images[0]}
                        alt={car.name}
                        fill
                        className="object-cover"
                        data-ai-hint={`${car.name.split(' ')[1]} car`}
                      />
                       <Badge
                        className={cn(
                          "absolute top-4 right-4 text-white",

                          car.status === "sold" && "bg-red-600 hover:bg-red-700",
                        )}
                      >
                         <XCircle className="mr-2 h-4 w-4" />
                        {t(`status.${car.status}`)}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow p-6">
                    <CardTitle className="font-headline text-2xl mb-2">{car.name}</CardTitle>
                    <p className="text-2xl font-bold text-primary mb-4">
                      ${car.price.toLocaleString()}
                    </p>
                    <div className="space-y-3 text-muted-foreground">
                      <div className="flex items-center gap-3">
                        <Gauge className="h-5 w-5 text-accent-foreground" />
                        <span>{t('miles', {count: car.mileage.toLocaleString()})}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CalendarDays className="h-5 w-5 text-accent-foreground" />
                        <span>{t('year', {year: car.year})}</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="p-6 bg-secondary/80">
                    <Button asChild className="w-full" disabled>
                      <Link href={`/inventory/${car.id}`}>{t('viewDetails')}</Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
