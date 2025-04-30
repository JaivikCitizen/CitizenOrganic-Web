import { title } from "@/components/primitives";
export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
      <h1 className={`${title()} flex py-4 mx-auto bg-[url(/mainimg.jpg)] bg-cover w-screen items-center justify-center
            text-center h-60 dark:text-violet-700      `} >Contact Us</h1>
      <div className="text-center justify-center">{children}</div>
    </section>
  );
}
