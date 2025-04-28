"use client";
import { BlogModal } from "@/components/ux/blogs";
import { title } from "@/components/primitives";
export default function BlogPage() {
  const blogs = [
    {
      id: 1,
      title: "How We Built CitizenJaivik",
      thumbnail: "/brocli.jpg",
      content: () => (
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque
          pretium...
        </p>
      ),
    },
    {
      id: 2,
      title: "Why Buying Local & Organic Supports Indian Farmers",
      thumbnail: "/letus.jpg",
      content: () => (
        <div>
          <p>
            When you choose to buy local and organic produce, you&apos;re not just
            making a healthy choice for yourself — you&apos;re becoming a silent
            partner in the success story of India&apos;s farmers.
          </p>
          <br />
          <p>
            Across the country, thousands of small-scale farmers are choosing to
            go back to their roots — literally — by embracing organic farming
            methods. No chemicals. No shortcuts. Just pure, honest farming, the
            way our grandparents did. But her&apos;s the truth: growing organic is
            hard work, and without the right market or support, these farmers
            struggle to stay afloat. That&apos;s where your choice matters.
            <br />
          </p>
          <p>
            <br />
            When you buy from a brand like Citizen Jaivik, you are directly
            supporting these farmers who put care into every seed they sow.
            You&apos;re helping them get fair prices without the pressure of
            middlemen. You&apos;re giving their children a better future. You&apos;re
            helping preserve our soil, water, and environment. Unlike large
            commercial farms, local organic farmers use sustainable practices
            that respect the Earth — crop rotation, composting, and natural pest
            control. These aren&apos;t just farming techniques — they&apos;re acts of love
            and responsibility. And with every purchase, you&apos;re helping them
            continue that legacy.
            <br />
          </p>
          <p>
            Beyond economics, there&apos;s a human connection in buying local.
            These are the same people who live in nearby villages, grow food
            with their own hands, and often know you by name.
            <b> It&apos;s food with a face, a story, and a soul.</b> <br />
            So next time you choose organic spinach or tomatoes from{" "}
            <b>Citizen Jaivik</b>, know this — you&apos;re not just eating healthier.
            <br />
            <b>
              You&apos;re part of a change. A movement. A community that believes in
              better food and better futures.
            </b>
            <br />
            Let&apos;s grow together — for our farmers, for our families, and
            for our land.
          </p>
        </div>
      ),
    },
    {
      id: 3,
      title: "Regenerative Agriculture at Scale",
      thumbnail: "/carrot.avif",
      content: () => (
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque
          pretium...
        </p>
      ),
    },
  ];
  
  return (
    <div>
      <h1 className={title()}>Blog</h1>
      <div className="p-6">
        <BlogModal blogs={blogs} />;
      </div>
    </div>
  );
}
