'use client';
import { title } from "@/components/primitives";
import { FlipWords } from "@/components/ui/flipWord";
import { InfiniteMovingCards } from "@/components/ui/scroll";
import { InfiniteMovingHome } from "@/components/ui/ScrollTwo";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import Inpartner from "@/components/ui/Inpartner";
export default function Home() {
  const word = ["Happy", "Healthy", "Fitter", "Long"];
  const homeblog = [
    {
      id: 1,
      Main: "Farm to Fork Freshness",
      Sub: "Every vegetable you receive is hand-picked directly from our organic farms in Bihar and delivered within hours to ensure maximum freshness and nutrients.",
      image: "/bg.jpg", // Suggested image: a delivery basket with fresh vegetables and green fields in the background
    },
    {
      id: 2,
      Main: "Certified Organic Produce",
      Sub: "Our vegetables are 100% chemical-free, grown with natural fertilizers, and follow strict organic practices to keep your family safe and healthy.",
      image: "/basket3.jpg", // Suggested image: farmer holding certificate or organic farm close-up
    },
    {
      id: 3,
      Main: "Quick & Easy Online Ordering",
      Sub: "No more crowded markets! Order fresh vegetables anytime from our mobile-friendly website, with doorstep delivery across Patna.",
      image: "/basket.jpg", // Suggested image: someone using a phone or laptop to order vegetables
    },
    {
      id: 4,
      Main: "Eco-Conscious Packaging",
      Sub: "We pack your vegetables in biodegradable, eco-friendly material—good for the planet, and even better for keeping produce fresh.",
      image: "/Assets/basket.jpg", // Suggested image: brown paper packaging or jute bag with vegetables
    },
  ];
  
  const testimonials = [
    {
      quote:
        "Pehle sabzi khaane mein mazaa nahi aata tha, lekin Citizen Jaivik ke organic vegetables ka swaad hi kuch aur hai. Bilkul taaza, bilkul desi - jaise gaon ki kheti se seedha aaya ho.",
      name: "Ramesh Prasad",
      title: "Kankarbagh, Patna",
    },
    {
      quote:
        "Mere bachpan ka swaad wapas aa gaya! Jaivik sabziyon ne sirf taste hi nahi, meri health bhi sudhaari. Ab acidity aur pet ki dikkat kam ho gayi hai.",
      name: "Sunita Devi",
      title: "Rajendra Nagar, Patna",
    },
    {
      quote:
        "Citizen Jaivik ki packaging se lekar delivery tak sab kuch shandar hai. Broccoli aur lauki dono itne fresh mile jaise abhi kheti se tode ho!",
      name: "Anand Kumar",
      title: "Boring Road, Patna",
    },
    {
      quote:
        "Hamare ghar mein ab sirf organic sabziyaan banti hain. Mummy ke haath ka taste aur bhi behtar lagta hai jab sabzi ho Citizen Jaivik ki!",
      name: "Priya Singh",
      title: "Gandhi Maidan, Patna",
    },
    {
      quote:
        "Main ek diabetes patient hoon, aur jab se Citizen Jaivik se vegetables lena shuru kiya hai, sugar control mein hai. Natural hai, chemical-free hai - bas wahi chahiye tha.",
      name: "Dr. Sanjeev Thakur",
      title: "Patliputra Colony, Patna",
    },
    {
      quote:
        "Earlier I didn't believe in 'organic', but after trying Citizen Jaivik's vegetables, I can feel the difference. They're fresher, tastier, and feel much lighter on the stomach.",
      name: "Amit Raj",
      title: "Exhibition Road, Patna",
    },
    {
      quote:
        "As someone who works long hours, I rely on healthy food to keep me going. Thanks to Citizen Jaivik, I get organic veggies delivered without hassle, and my energy levels have gone up!",
      name: "Neha Kumari",
      title: "Bailey Road, Patna",
    },
    {
      quote:
        "Great service and even better taste! My kids used to avoid vegetables, but now they ask for bhindi and gobhi. That says a lot!",
      name: "Saurav Jha",
      title: "Fraser Road, Patna",
    },
  ];
  
  return (
    <div className="">
      {/* 1st Section */}
      <section className="flex flex-col px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 mx-auto items-center justify-center gap-4 py-8 md:py-16 dark:text-black bg-[url(/bg.jpg)] bg-cover bg-center">
        <div className="inline-block max-w-xl text-left backdrop-blur-sm bg-white/5 p-4 rounded-xl">
          <span className={title()}>Make Your life More &nbsp;</span>
          <FlipWords words={word} className="text-violet" />
          <br />
          <br />
          At Citizen Jaivik, we bring you healthy and chemical-free vegetables straight from the farm. We believe that good food starts with good farming. That&apos;s why all our vegetables are 100% organic - grown without harmful pesticides or chemicals.
        </div>
        <Link href="/Products">
          <button className=" bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl shadow-lg transition-transform transform hover:scale-105 mt-6 flex items-center gap-2 bottom-35 right-10 translate-y-4 sm:my-2">
            <ShoppingCart className="w-5 h-5" />
            Buy Now
          </button>
        </Link>
      </section>

      {/* 2nd Section */}
      <div className="flex flex-col items-start justify-left gap-4 px-4 sm:px-6 md:px-8 xl:px-20 mx-auto my-10">
        <span className="text-md text-green-600 font-bold">Pure Freshness</span>
        <h2 className="text-2xl sm:text-3xl font-bold text-left text-neutral-900 dark:text-neutral-100">
          Experience Pure Organic Freshness Today
        </h2>
        <p className="text-sm sm:text-base">
          Discover the essence of nature with our 100% organic vegetables, delivering pure freshness directly from farm to your table.
        </p>
      </div>
      <InfiniteMovingCards
        items={testimonials}
        direction="left"
        speed="normal"
        className="my-4 w-full"
      />

      {/* 3rd Section: Homeblog Section */}
      <div className="bg-[url(/mainimg.jpg)] bg-cover px-4 sm:px-6 py-10">
  <div className="text-3xl sm:text-4xl font-extrabold py-4 bg-gradient-to-t from-green-700 to-green-300 bg-clip-text text-transparent text-center">
    Freshly Delivered
  </div>

  {Array.isArray(homeblog) && homeblog.length > 0 ? (
    <div className="flex overflow-x-auto space-x-6 mt-6 scrollbar-hide">
      <InfiniteMovingHome
        items={homeblog}
        direction="right"
        speed="normal"
        className="my-4 dark:text-neutral-300"
      />
    </div>
  ) : (
    <p className="text-center text-white mt-6">Loading...</p>
  )}
</div>
    <Inpartner/>

    </div>
  );
}
