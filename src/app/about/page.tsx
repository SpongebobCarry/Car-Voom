import { redirect } from 'next/navigation';

export default function AboutPage() {
  // Redirect to the default locale's about page.
  redirect('/en/about');
}
