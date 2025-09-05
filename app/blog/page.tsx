"use client";
import { BlogModal } from "@/components/ux/blogs";
export default function BlogPage() {
  const blogs = [
    {
      id: 1,
      title: "How We Built CitizenJaivik",
      thumbnail: "/Assets/indian.jpg",
      content: () => (
        <p>
          Building CitizenJaivik wasn&apos;t just a business idea — it was a response to a very real problem we saw around us. People in Patna and nearby towns were struggling to find truly organic, chemical-free vegetables they could trust. Our farmers were growing amazing produce using natural methods, but they didn&apos;t have access to a modern platform to showcase their hard work. So, we decided to bridge that gap. We started by connecting with small farmers in Bihar who believed in organic farming. These farmers were already cultivating with love, using cow dung compost, neem-based pest control, and traditional seed varieties. We then created a simple, user-friendly website where customers could browse and order vegetables directly from their farms.
  
          We also built a logistics system that made same-day delivery possible within city limits while maintaining freshness. From choosing eco-friendly packaging to ensuring fair pay for farmers, every decision was rooted in our core belief: clean food, clean conscience. And today, CitizenJaivik isn&apos;t just a website. It&apos;s a movement — one that connects conscious consumers with responsible growers. We&apos;re still learning, growing, and improving, but every order placed, every tomato delivered, and every testimonial we receive reminds us: we&apos;re on the right path. The future is organic, and it starts here.
        </p>
      ),
    },
    {
      id: 2,
      title: "Why Buying Local & Organic Supports Indian Farmers",
      thumbnail: "/Assets/leafly.jpg",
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
      thumbnail: "/Assets/tasty.jpg",
      content: () => (
        <p>
          Regenerative agriculture is more than a buzzword — it&apos;s a powerful response to soil degradation, climate change, and food insecurity. At CitizenJaivik, we&apos;ve started adopting regenerative practices not just at the farm level but across our supply chain. This means focusing on practices like crop rotation, natural composting, minimal tillage, and biodiversity. Instead of extracting from the soil, our farmers feed it — with compost made from kitchen waste and cow dung, with cover crops that add nutrients, and with love that only a passionate farmer can provide.<br/>
  
          Our journey to scale these practices hasn&apos;t been easy. Convincing farmers to shift from synthetic to sustainable methods takes time, trust, and proof. But once they see healthier yields, better moisture retention, and more earthworms in the soil — the results speak for themselves. Our goal is to make regenerative farming mainstream, not just for sustainability, but for profitability too. When soil is alive, plants are healthier. When plants are healthier, people are healthier. And that&apos;s what CitizenJaivik stands for — a system where every actor wins: the farmer, the earth, and you, the consumer. Through tech, training, and community, we&apos;re scaling what was once a niche practice into a hopeful new standard for Bihar and beyond.
        </p>
      ),
    },
    {
      id: 4,
      title: "The Hidden Power of Organic Leafy Greens",
      thumbnail: "/Assets/green.jpg",
      content: () => (
        <p>
          Leafy greens are often hailed as superfoods, and rightly so. At Citizen Jaivik, we source our leafy greens—like spinach, mustard greens, and fenugreek—directly from our farms around Patna where no synthetic chemicals touch the soil. These greens are cultivated using ancient Indian composting methods and rotated seasonally to protect the integrity of the land. The real difference you&apos;ll notice is in the taste: fresh, bold, and earthy, as if nature herself seasoned it.
          Beyond taste, the health benefits are enormous. Rich in iron, calcium, fiber, and essential vitamins like A and K, our greens help strengthen immunity, improve digestion, and reduce inflammation. Because they are grown organically, there&apos;s no pesticide residue to compromise their nutritional value. 
          Moreover, they&apos;re harvested just hours before delivery, preserving freshness and nutritional density. Many of our customers report improved digestion, better skin, and more energy within just a few weeks of switching to our greens. The slightly higher price reflects the intense manual care and small-batch harvesting involved, but the result is clean, nutrient-rich food that supports both your health and our hardworking local farmers. It&apos;s not just a product—it&apos;s a movement for mindful eating.
        </p>
      ),
    },
    {
      id: 5,
      title: "Why Our Organic sweetCarrots Taste Swer",
      thumbnail: "/Assets/organicveg.jpg",
      content: () => (
        <p>
          One of the most common things customers tell us is how surprisingly sweet our carrots are. This isn&apos;t magic—it&apos;s mindful cultivation. Our organic carrots are grown in the mineral-rich soils of Bihar&apos;s outskirts where composted cow dung and neem-based organic fertilizers feed the roots slowly and naturally. Unlike mass-market varieties that are forced to grow quickly, our carrots are allowed to mature at their own pace, accumulating natural sugars and beta-carotene.
          They&apos;re hand-weeded, watered using drip irrigation, and harvested when their color deepens and scent is earthy—an indication of peak nutrition. Because no synthetic pesticides are used, they retain all their micronutrients and deliver an unmistakable crunch. Rich in Vitamin A, antioxidants, and fiber, these carrots are a go-to for improving vision, boosting immunity, and aiding skin health.
          Parents especially love including our carrots in their kids&apos; diets—be it raw, juiced, or cooked. Yes, they cost a bit more than what you&apos;ll find at a typical mandi, but you&apos;re paying for purity, care, and local sustainability. Taste one raw, and you&apos;ll know it&apos;s worth it.
        </p>
      ),
    },
  ];
  return (
    <div>
      <div className="p-6">
        <BlogModal blogs={blogs} />
      </div>
    </div>
  );
}
