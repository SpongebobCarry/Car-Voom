
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { useTranslations } from 'next-intl';
import { useTransition } from 'react';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { submitContactForm } from '@/actions/contact';
import { Loader2, Mail, MapPin, Phone } from 'lucide-react';

interface ContactFormProps {
    contactTitle: string;
    contactSubtitle: string;
    phoneTitle: string;
    emailTitle: string;
    addressTitle: string;
}

export function ContactForm({ 
    contactTitle, 
    contactSubtitle,
    phoneTitle,
    emailTitle,
    addressTitle,
}: ContactFormProps) {
  const t = useTranslations('ContactForm');
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const contactDetails = [
    {
      icon: <Phone className="h-8 w-8 text-primary" />,
      title: phoneTitle,
      value: "+1 (514) 820-6787",
    },
    {
      icon: <Mail className="h-8 w-8 text-primary" />,
      title: emailTitle,
      value: "",
    },
    {
      icon: <MapPin className="h-8 w-8 text-primary" />,
      title: addressTitle,
      value: "7146 Chem. de la Côte-des-Neiges, Montréal, QC H3R 2L9",
    },
  ];

  const formSchema = z.object({
    fullName: z.string().min(2, {
      message: t('validation.fullNameTooShort'),
    }),
    email: z.string().email({
      message: t('validation.invalidEmail'),
    }),
    inquiry: z.string().min(10, {
      message: t('validation.inquiryTooShort'),
    }).max(500, {
      message: t('validation.inquiryTooLong'),
    }),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      email: '',
      inquiry: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    startTransition(async () => {
      const result = await submitContactForm(values);

      if (result.success) {
        toast({
          title: t('successTitle'),
          description: t('successDescription'),
        });
        form.reset();
      } else {
        toast({
          variant: 'destructive',
          title: t('errorTitle'),
          description: result.message,
        });
      }
    });
  }

  return (
    <section id="contact" className="py-16 sm:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-headline font-bold text-primary">{contactTitle}</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            {contactSubtitle}
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          <div className="space-y-8 lg:pt-12">
            {contactDetails.map((detail) => (
              <div key={detail.title} className="flex items-start gap-6">
                <div className="bg-accent/30 rounded-full p-4">
                  {detail.icon}
                </div>
                <div>
                  <h3 className="font-headline text-xl font-semibold">{detail.title}</h3>
                  <p className="text-muted-foreground">{detail.value}</p>
                </div>
              </div>
            ))}
          </div>
          <div>
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">{t('title')}</CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('fullName')}</FormLabel>
                          <FormControl>
                            <Input placeholder={t('placeholders.fullName')} {...field} disabled={isPending} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('email')}</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder={t('placeholders.email')} {...field} disabled={isPending} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="inquiry"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('inquiry')}</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder={t('placeholders.inquiry')}
                              className="resize-none h-32"
                              {...field}
                              disabled={isPending}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full" size="lg" disabled={isPending}>
                      {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      {t('submit')}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
