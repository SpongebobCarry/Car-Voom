import { redirect } from 'next/navigation';

export default function RootPage() {
  // Redirect to the default locale's homepage.
  redirect('/en');
}
