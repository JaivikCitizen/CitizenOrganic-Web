import { title } from "@/components/primitives";

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col items-center justify-center">
      {/* Background section with image */}
      <div className="w-screen h-60 bg-[url(/Assets/paper.jpg)] bg-cover bg-center flex items-center justify-center">
        {/* Glass effect only behind the text */}
        <div className="bg-white/40 backdrop-blur-md px-16 py-3 rounded-xl">
          <h1 className={`${title()} text-center dark:text-white-700`}>
            Contact Us
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl text-center justify-center my-8">
        {children}
      </div>
    </section>
  );
}
