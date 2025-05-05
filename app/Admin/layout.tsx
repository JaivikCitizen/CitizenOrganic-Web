import { title } from "@/components/primitives";

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col items-center justify-center">
      <div className="mx-auto max-w-7xl text-center justify-center my-8">
        {children}
      </div>
    </section>
  );
}
