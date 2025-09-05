"use client";
import { title } from "@/components/primitives";
import { Timeline } from "@/components/ux/timeline";
import Image from "next/image";
import { useEffect } from "react";
import { motion } from "framer-motion"; // Import Framer Motion
import { Divider } from "@heroui/divider";
export default function AboutPage() {
  const data = [
    {
      title: "Early 2025",
      content: (
        <div>
          <p className="mb-8 text-xs font-normal text-neutral-800 md:text-sm dark:text-neutral-200">
            <i>
              Citizen jaivik began with a simple yet powerful belief - healthy
              food should be a right, not a luxury.
              <br />
            </i>
            Born out of a passion for purity and a concern for the growing use
            of harmful chemicals in farming, we set out on a mission to
            reconnect people with real, honest food - the kind our grandparents
            used to grow and eat.
            <br />
            What started as a small initiative with a few local farmers soon
            turned into a movement. We partnered with trusted cultivators who
            share our values of natural farming, sustainability, and ethical
            practices. With every seed sown, we committed ourselves to the
            well-being of both the consumer and the planet.
            <br />
            Today, Citizen jaivik proudly serves households across Patna and
            beyond — delivering farm-fresh, chemical-free vegetables that are
            not just food, but a promise of better health.
            <br />
            We&apos;re not just growing vegetables. We&apos;re growing trust.
            We&apos;re growing. We&apos;re growing a better future.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <Image width={500} height={500}
              src="/Assets/fresh.jpg"
              alt="App launch"
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
            />
            <Image width={500} height={500}
              src="/Assets/species.jpg"
              alt="Farmer training"
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
            />
            <Image width={500} height={500}
              src="/Assets/paper.jpg"
              alt="App delivery van"
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
            />
            <Image width={500} height={500}
              src="/Assets/ripe.jpg"
              alt="App user feedback"
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
            />
          </div>
        </div>
      ),
    },
    {
      title: "Late 2024",
      content: (
        <div>
          <p className="mb-8 text-xs font-normal text-neutral-800 md:text-sm dark:text-neutral-200">
            With over 200 farmers in our network, We began creating awareness
            beyond farms — hosting events in schools, RWAs, and eco-communities.
            Our outreach campaigns educated families on the benefits of eating
            clean, seasonal, and local produce while encouraging composting and
            zero-waste habits.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <Image width={500} height={500}
              src="/Assets/organicveg.jpg"
              alt="Community event"
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
            />
            <Image width={500} height={500}
              src="/Assets/original.jpg"
              alt="200 farmers"
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
            />
            <Image width={500} height={500}
              src="/Assets/leafly.jpg"
              alt="Education programs"
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
            />
            <Image width={500} height={500}
              src="/Assets/indian.jpg"
              alt="Promotional stall"
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
            />
          </div>
        </div>
      ),
    },
    {
      title: "Mid 2024",
      content: (
        <div>
          <p className="mb-8 text-xs font-normal text-neutral-800 md:text-sm dark:text-neutral-200">
            We scaled up our operations — launching a solar-powered processing
            center and expanding delivery to three new cities. Our fleet of
            temperature-controlled vans ensured produce stayed fresh from farm
            to doorstep. It marked a huge leap in our logistics and
            sustainability efforts.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <Image width={500} height={500}
              src="/Assets/green.jpg"
              alt="Solar unit"
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
            />
            <Image width={500} height={500}
              src="/Assets/fresh.jpg"
              alt="City delivery"
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
            />
            <Image width={500} height={500}
              src="/Assets/indian.jpg"
              alt="Delivery fleet"
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
            />
            <Image width={500} height={500}
              src="/Assets/leafly.jpg"
              alt="Cold storage"
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
            />
          </div>
        </div>
      ),
    },
    {
      title: "Early 2024",
      content: (
        <div>
          <p className="mb-8 text-xs font-normal text-neutral-800 md:text-sm dark:text-neutral-200">
            Our online platform went live, allowing customers to browse,
            subscribe, and receive curated boxes of organic produce. With 100+
            farmers onboarded, we also introduced traceability — letting
            consumers learn about the farmer behind their food. This phase laid
            the foundation of trust.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <Image width={500} height={500}
              src="/Assets/paper.jpg"
              alt="Subscription box"
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
            />
            <Image width={500} height={500}
              src="/Assets/ripe.jpg"
              alt="Website launch"
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
            />
            <Image width={500} height={500}
              src="/Assets/species.jpg"
              alt="Farmer partners"
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
            />
            <Image width={500} height={500}
              src="/Assets/tasty.jpg"
              alt="Packaging design"
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
            />
          </div>
        </div>
      ),
    },
    {
      title: "Late 2023",
      content: (
        <div>
          <p className="mb-8 text-xs font-normal text-neutral-800 md:text-sm dark:text-neutral-200">
            It all started here — CitizenJaivik was born from a belief that
            ethical farming deserves a fair market. We held our first farmer
            gatherings, tested organic produce at local fairs, and dreamt of
            building a transparent food ecosystem. Small steps that sparked a
            movement.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <Image width={500} height={500}
              src="/Assets/green.jpg"
              alt="Launch"
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
            />
            <Image width={500} height={500}
              src="/Assets/spices.jpg"
              alt="Farmer meetup"
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
            />
            <Image width={500} height={500}
              src="/Assets/fresh.jpg"
              alt="Market debut"
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
            />
            <Image width={500} height={500}
              src="/Assets/tasty.jpg"
              alt="Team"
              className="h-20 w-full rounded-lg object-cover shadow-md md:h-44 lg:h-60"
            />
          </div>
        </div>
      ),
    },
  ];
  useEffect(() => {
    const images = document.querySelectorAll(".scroll-animate");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(
              "rotate-[360deg]",
              "transition-transform",
              "duration-[2000ms]",
            );
          } else {
            entry.target.classList.remove("rotate-[360deg]");
          }
        });
      },
      {
        threshold: 0.5,
      },
    );

    images.forEach((img) => observer.observe(img));

    return () => images.forEach((img) => observer.unobserve(img));
  }, []);

  return (
    <div className="relative">
      <h1
        className={`${title()} text-left bg-gradient-to-bl from-orange-600 to-orange-300 bg-clip-text text-transparent`}
      >
        Citizen Jaivik
      </h1>

      {/* Veggie Images with Framer Motion */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-8 my-12">
        {/* Using motion.div for animated effects */}
        {/* Repeating Animated Veggies */}
        <div className="relative z-10 flex flex-wrap items-center justify-center h-fit gap-8 my-12">
          <motion.div
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src="/broccoli.jpg"
              alt="Broccoli"
              width={100}
              height={100}
              className="bg-inherit rounded-xl"
            />
          </motion.div>

          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src="/carrot.avif"
              alt="Carrot"
              width={100}
              height={100}
              className="bg-inherit rounded-xl"
            />
          </motion.div>

          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src="/tomato.jpg"
              alt="Tomato"
              width={100}
              height={100}
              className="bg-inherit rounded-xl"
            />
          </motion.div>

          <motion.div
            animate={{ x: [0, 10, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src="/leafy.jpg"
              alt="Leafy Green"
              width={100}
              height={100}
              className="bg-inherit rounded-xl"
            />
          </motion.div>
        </div>
        {/* More veggies if desired */}
      </div>
      {/* Timeline Component */}
      <Divider className="my-2" />
      <Timeline data={data} />
    </div>
  );
}
