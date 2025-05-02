'use client';
import { title } from "@/components/primitives";
import { FlipWords } from "@/components/ui/flipWord";
import { InfiniteMovingCards } from "@/components/ui/scroll";
import { InfiniteMovingHome } from "@/components/ui/ScrollTwo";

export default function Home() {
  const word = ["Happy", "Healthy", "Fitter", "Long"];
  const homeblog = [
    {
      id: 1,
      Main: "Freshly Delivered",
      Sub: "Freshly picked organic vegetables delivered to your doorstep. Experience the taste of nature!",
      image: "/carrot.avif",
    },
    {
      id: 2,
      Main: "Fresh Farm Produce",
      Sub: "Easily browse and purchase your favorite vegetables from the comfort of your home with our user-friendly website.!",
      image: "/letus.jpg",
    },
    {
      id: 3,
      Main: "Convenient Online Ordering",
      Sub: "Easily browse and purchase your favorite vegetables from the comfort of your home with our user-friendly website.",
      image: "/gobhi.jpg",
    },
    {
      id: 4,
      Main: "Eco-Friendly Packaging",
      Sub: "Receive your orders in sustainable, eco-friendly packaging that keeps your produce fresh and reduces environmental impact.!",
      image: "/brocli.jpg",
    },
  ];
  const testimonials = [
    {
      quote:
        "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity, it was the season of Light, it was the season of Darkness, it was the spring of hope, it was the winter of despair.",
      name: "Charles Dickens",
      title: "A Tale of Two Cities",
    },
    {
      quote:
        "To be, or not to be, that is the question: Whether 'tis nobler in the mind to suffer The slings and arrows of outrageous fortune, Or to take Arms against a Sea of troubles, And by opposing end them: to die, to sleep.",
      name: "William Shakespeare",
      title: "Hamlet",
    },
    {
      quote: "All that we see or seem is but a dream within a dream.",
      name: "Edgar Allan Poe",
      title: "A Dream Within a Dream",
    },
    {
      quote:
        "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
      name: "Jane Austen",
      title: "Pride and Prejudice",
    },
    {
      quote:
        "Call me Ishmael. Some years ago—never mind how long precisely—having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world.",
      name: "Herman Melville",
      title: "Moby-Dick",
    },
  ];
  return (
    <div className="">
      {/* 1st Section */}
      <section className="flex flex-col px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20 mx-auto items-center justify-center gap-4 py-8 md:py-16 dark:text-black bg-[url(/bg.jpg)] bg-cover bg-center">
        <div className="inline-block max-w-xl text-left backdrop-blur-md bg-white/40 p-4 rounded-xl">
          <span className={title()}>Make Your life More &nbsp;</span>
          <FlipWords words={word} className="text-violet" />
          <br />
          <br />
          At Citizen Jaivik, we bring you healthy and chemical-free vegetables straight from the farm. We believe that good food starts with good farming. That&apos;s why all our vegetables are 100% organic - grown without harmful pesticides or chemicals.
        </div>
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
        className="my-4"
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
        className="my-4"
      />
    </div>
  ) : (
    <p className="text-center text-white mt-6">Loading...</p>
  )}
</div>
    </div>
  );
}
