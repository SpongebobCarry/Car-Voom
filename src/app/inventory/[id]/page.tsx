import { redirect } from 'next/navigation';

// This page now redirects to the localized version.
export default function CarDetailPage({ params }: { params: { id: string } }) {
  redirect(`/en/inventory/${params.id}`);
}
