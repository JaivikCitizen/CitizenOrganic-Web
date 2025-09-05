// /app/Auth/verify/page.tsx

import VerifyContent from './VerifyContent';

export default function VerifyPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | undefined };
}) {
  const mobile = searchParams.mobile || '';
  const email = searchParams.email || '';
  const type = searchParams.type || 'signup';
  const callbackUrl = searchParams.callbackUrl || '/dashboard';

  // Optionally redirect if mobile is missing:
  // import { redirect } from 'next/navigation';
  // if (!mobile) redirect('/Auth');

  return (
    <VerifyContent
      mobile={mobile}
      email={email}
      type={type}
      callbackUrl={callbackUrl}
    />
  );
}
