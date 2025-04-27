import { title } from "@/components/primitives";
import { FlipWords } from "@/components/ui/flipWord";
export default function Home() {
  const word = ["Happy", "Healthy", "Fit", "Long"];
  return (
    <div>

    <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10 border-2 border-black bg-[url(/bg.jpg)] bg-cover bg-center  ">
      <div className="inline-block max-w-xl text-left justify-center bg-gradient-to-t from-red-900 to-green-300 bg-clip-text  ">
        <span className={title()}>Make Your life More &nbsp;</span>
        <FlipWords words={word} className="text: violet" />
        <br />
        <br />
        At Citizen Jaivik, we bring you healthy and chemical-free vegetables
        straight from the farm. We believe that good food starts with good
        farming.That&apos;s why all our vegetables are 100% organic - grown
        without harmful pesticides or chemicals.
      </div>
    </section>
    
    </div>
  );
}
