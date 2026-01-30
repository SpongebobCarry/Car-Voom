import { redirect } from 'next/navigation';

export default function PrivacyPage() {
  // Redirect to the default locale's privacy page.
  redirect('/en/privacy');
}
