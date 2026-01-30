import { redirect } from 'next/navigation';

export default function ContactPage() {
  // Redirect to the default locale's contact page.
  redirect('/en/contact');
}
