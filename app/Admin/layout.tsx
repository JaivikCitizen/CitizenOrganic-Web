export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col items-center justify-center">
      <div className="mx-auto text-center justify-center my-8">
        {children}
      </div>
    </section>
  );
}
