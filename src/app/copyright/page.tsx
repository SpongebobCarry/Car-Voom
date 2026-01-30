import { redirect } from 'next/navigation';

export default function CopyrightPage() {
  // Redirect to the default locale's copyright page.
  redirect('/en/copyright');
}
