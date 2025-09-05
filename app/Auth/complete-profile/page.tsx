// ✅ This is your server component (no 'use client')
import { redirect } from 'next/navigation';
import CompleteProfileContent from './CompleteProfileContent';

export default function CompleteProfilePage({
  searchParams,
}: {
  searchParams: { [key: string]: string | undefined };
}) {
  const email = searchParams.email;
  const name = searchParams.name;
  const incomplete = searchParams.incomplete;

  if (!email) {
    redirect('/Auth');
  }

  return (
    <CompleteProfileContent
      email={email}
      name={name}
      incomplete={incomplete}
    />
  );
}
