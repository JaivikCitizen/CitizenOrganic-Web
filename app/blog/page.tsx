"use client";
import { BlogModal } from "@/components/ux/blogs";
export default function BlogPage() {
  const blogs = [
    {
      id: 1,
      title: "How We Built CitizenJaivik",
      thumbnail: "/Broccoli.jpg",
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
          Regenerative agriculture is more than a buzzword — it&apos;s a powerful response to soil degradation, climate change, and food insecurity. At CitizenJaivik, we&apos;ve started adopting regenerative practices not just at the farm level but across our supply chain. This means focusing on practices like crop rotation, natural composting, minimal tillage, and biodiversity. Instead of extracting from the soil, our farmers feed it — with compost made from kitchen waste and cow dung, with cover crops that add nutrients, and with love that only a passionate farmer can provide.<br/>
  
          Our journey to scale these practices hasn&apos;t been easy. Convincing farmers to shift from synthetic to sustainable methods takes time, trust, and proof. But once they see healthier yields, better moisture retention, and more earthworms in the soil — the results speak for themselves. Our goal is to make regenerative farming mainstream, not just for sustainability, but for profitability too. When soil is alive, plants are healthier. When plants are healthier, people are healthier. And that&apos;s what CitizenJaivik stands for — a system where every actor wins: the farmer, the earth, and you, the consumer. Through tech, training, and community, we&apos;re scaling what was once a niche practice into a hopeful new standard for Bihar and beyond.
        </p>
      ),
    },
    {
      id: 4,
      title: "The Hidden Power of Organic Leafy Greens",
      thumbnail: "/leafy.jpg",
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
      title: "Why Our Organic Carrots Taste Sweeter",
      thumbnail: "/carrot.avif",
      content: () => (
        <p>
          One of the most common things customers tell us is how surprisingly sweet our carrots are. This isn&apos;t magic—it&apos;s mindful cultivation. Our organic carrots are grown in the mineral-rich soils of Bihar&apos;s outskirts where composted cow dung and neem-based organic fertilizers feed the roots slowly and naturally. Unlike mass-market varieties that are forced to grow quickly, our carrots are allowed to mature at their own pace, accumulating natural sugars and beta-carotene.
          They&apos;re hand-weeded, watered using drip irrigation, and harvested when their color deepens and scent is earthy—an indication of peak nutrition. Because no synthetic pesticides are used, they retain all their micronutrients and deliver an unmistakable crunch. Rich in Vitamin A, antioxidants, and fiber, these carrots are a go-to for improving vision, boosting immunity, and aiding skin health.
          Parents especially love including our carrots in their kids&apos; diets—be it raw, juiced, or cooked. Yes, they cost a bit more than what you&apos;ll find at a typical mandi, but you&apos;re paying for purity, care, and local sustainability. Taste one raw, and you&apos;ll know it&apos;s worth it.
        </p>
      ),
    },
    {
      id: 6,
      title: "Behind the Scenes: Our Organic Cauliflower Journey",
      thumbnail: "/Cauliflower.jpg",
      content: () => (
        <p>
          Growing organic cauliflower is not for the faint of heart. It&apos;s a crop that demands constant care, especially when you&apos;re committed to doing it without chemicals. At Citizen Jaivik, we start by preparing the soil with aged cow dung and vermicompost weeks before planting. The saplings are started in shaded nurseries and only transplanted into the field once the roots are strong.
          Regular spraying of neem oil and cow urine mixture keeps pests at bay, while intercropping with marigold helps reduce aphid attacks. This kind of natural pest management may take more time and effort than chemical sprays, but the result is a head of cauliflower that&apos;s pure white, tightly packed, and free from chemical residue.
          Our farmers in Maner, near Patna, monitor the field twice daily during growing season to ensure the crops are thriving. The heads are harvested early in the morning to maintain freshness and sent for delivery within hours. They&apos;re a bit pricier because each head requires labor-intensive attention, but what you get is unmatched in flavor and texture. Crisp, earthy, and perfect for curries and pakoras—this is cauliflower the way it&apos;s meant to be.
        </p>
      ),
    },
    {
      id: 7,
      title: "From Soil to Soul: Why We Avoid Pesticides",
      thumbnail: "/gobhi.jpg",
      content: () => (
        <p>
          At Citizen Jaivik, we believe food should nourish, not poison. That&apos;s why we completely avoid synthetic pesticides and chemical sprays across all our farms. This isn&apos;t just a marketing tactic—it&apos;s a return to traditional Indian farming rooted in sustainability. Instead of pesticides, we use natural deterrents like neem oil, ash, and buttermilk mixtures. We also grow flowering border plants like marigold and tulsi to attract beneficial insects that control pests naturally.
          Avoiding chemicals means our vegetables sometimes yield less or take longer to grow, but the trade-off is worth it. Customers who&apos;ve switched to our produce often report fewer stomach issues, improved energy, and even better sleep. It&apos;s all connected—what you eat becomes part of your body.
          Furthermore, pesticide-free farming protects our farmers. In Bihar, many farmers suffer long-term health issues due to direct exposure to harmful sprays. By eliminating these risks, we&apos;re also cultivating a healthier farming community. Choosing Citizen Jaivik means you&apos;re supporting a clean food ecosystem—from the soil to the soul.
        </p>
      ),
    },
    {
      id: 8,
      title: "Monsoon Farming: How We Grow Through the Rains",
      thumbnail: "/Broccoli.jpg",
      content: () => (
        <p>
          The monsoon season in Bihar brings much-needed rain but also poses challenges for organic farming. At Citizen Jaivik, we use this season strategically to grow crops like ladyfinger, ridge gourd, and leafy greens that thrive in moist soil. Raised bed planting and mulching help prevent waterlogging, while naturally treated cow dung compost ensures steady nutrition even during heavy rainfall.
          Unlike chemical farms that use fungicides during the monsoon, we rely on good spacing, regular aeration, and ancient seed varieties that are more resistant to rot. Our farmers monitor drainage channels to prevent fungal outbreaks and work through muddy fields to ensure crops stay strong.
          Monsoon-grown produce tends to be more nutrient-rich due to the slow, consistent hydration nature provides. You&apos;ll notice a fuller taste in our vegetables during these months. Our broccoli, for example, is dark green, firm, and robust in flavor thanks to this careful cultivation. Yes, it requires more labor, but the reward is a safer, tastier vegetable for your plate—and a livelihood preserved for our farmers through every season.
        </p>
      ),
    },
    {
      id: 9,
      title: "Farmers First: The Stories Behind Our Produce",
      thumbnail: "/letus.jpg",
      content: () => (
        <p>
          Every vegetable you buy from Citizen Jaivik has a farmer&apos;s story behind it. Take Ramesh ji from Danapur—he shifted to organic farming three years ago after falling sick from frequent exposure to chemical fertilizers. Today, his fields produce some of our best tomatoes and chillies, grown without any harmful inputs.
          Then there&apos;s Meena Devi in Phulwari Sharif, who manages a one-acre patch of land with her husband. Their organic methi and mustard greens are local favorites. These farmers don&apos;t work for us—they partner with us. They set their prices, receive upfront payment, and attend training sessions organized by Citizen Jaivik to improve yield through organic methods.
          Supporting our brand means these farmers get a stable, fair income and dignity in their work. It also means you get vegetables that are grown with care, without shortcuts. We believe in transparency, and that&apos;s why we share these stories—because food is not just about nutrition, it&apos;s about connection. When you choose Citizen Jaivik, you&apos;re supporting honest livelihoods and bringing home produce with purpose.
        </p>
      ),
    },
    {
      id: 10,
      title: "Are Organic Vegetables Really Better for You?",
      thumbnail: "/carrot.avif",
      content: () => (
        <p>
          This is a question we hear often. And the answer is simple: yes. Organic vegetables are not only free from harmful pesticides and GMOs, but they also retain more nutrients, flavor, and texture. Several studies show that organically grown crops often have higher levels of Vitamin C, iron, magnesium, and phosphorus than their conventionally grown counterparts.
          At Citizen Jaivik, we go a step further by harvesting fresh and local. Our vegetables travel fewer miles and spend less time in storage, which helps retain nutritional value. What&apos;s more, our vegetables are grown in naturally enriched soil, teeming with life thanks to compost and organic matter. This makes a difference you can actually taste.
          Health-wise, our customers report better digestion, fewer allergic reactions, and even clearer skin. Especially for kids, seniors, and anyone with a sensitive stomach, switching to organic can be life-changing. While the price might be a bit higher, you&apos;re not paying for marketing—you&apos;re paying for honest food that heals rather than harms.
        </p>
      ),
    },
    {
      id: 11,
      title: "The Role of Traditional Indian Farming Wisdom",
      thumbnail: "/leafy.jpg",
      content: () => (
        <p>
          Much of what we call &quot;organic farming&quot; today is rooted in ancient Indian practices. At Citizen Jaivik, we embrace this wisdom wholeheartedly. We use Jeevamrit—a natural growth enhancer made from cow dung, urine, jaggery, and pulse flour—on all our fields. We also follow lunar cycles and seasonal rhythms when planting, which is how farming was done for centuries in India.
          Our grandmothers didn&apos;t need imported solutions. They used ash for pest control, sun-dried seeds for preservation, and compost for nourishment. We&apos;re simply reviving that system—with modern hygiene and logistics. This traditional approach is not only sustainable, it&apos;s deeply respectful of the Earth.
          What&apos;s fascinating is how this wisdom aligns with modern science. Rotational cropping improves soil fertility. Compost enhances microbial activity. The same old methods, now validated by research, are the foundation of our operations. 
          By eating Citizen Jaivik produce, you&apos;re participating in this revival. It&apos;s not just good for you—it&apos;s a way to keep our heritage alive.
        </p>
      ),
    },
    {
      id: 12,
      title: "Kitchen to Compost: Closing the Organic Loop",
      thumbnail: "/gobhi.jpg",
      content: () => (
        <p>
          Sustainability doesn&apos;t end at the farm—it must come full circle. At Citizen Jaivik, we encourage our customers to compost kitchen waste at home. Peels, stems, and used leaves can be turned into powerful compost for home gardens or community farms. We provide free tutorials on how to get started with bokashi bins or earthen pots.
          Our own farms close the loop too. Any vegetable that doesn&apos;t meet quality standards isn&apos;t wasted—it&apos;s composted or fed to livestock. This circular model reduces waste, nourishes the soil, and makes our entire ecosystem healthier. 
          Composting also teaches patience and mindfulness. It connects you to the food cycle—from seed to plate, and back to soil. And when you buy from Citizen Jaivik, you&apos;re part of that circle. We&apos;re even working on offering compost return programs, where you can give us your compost and we&apos;ll use it to enrich our farms—ensuring your waste becomes life once again.
        </p>
      ),
    },
    
    {
      id: 13,
      title: "The Impact of Organic Farming on Biodiversity",
      thumbnail: "/letus.jpg",
      content: () => (
        <p>
          Organic farming is not just about growing healthy food—it&apos;s about fostering a healthier ecosystem. By avoiding chemical pesticides and synthetic fertilizers, organic farms create an environment where biodiversity can thrive. At Citizen Jaivik, we believe that a farm should be a sanctuary for various forms of life, from the smallest insects to the tallest trees.
          Organic farming methods encourage the presence of beneficial organisms—like earthworms, pollinators, and predatory insects—who play a crucial role in maintaining soil health and plant growth. By planting a variety of crops and using natural pest control methods, we minimize the risk of monocultures that are susceptible to diseases and pests.
          Our farms in Bihar have seen a significant increase in beneficial insects, such as ladybugs and bees, since we transitioned to organic methods. These creatures are not only important for maintaining a balanced ecosystem, but they also contribute to better yields and healthier crops. The natural biodiversity on our farms helps create a more resilient and sustainable agricultural system, ensuring that future generations will be able to continue enjoying clean, nutritious food.
          Supporting organic farming means supporting biodiversity—and we&apos;re proud to be part of that movement. When you buy from Citizen Jaivik, you&apos;re not just choosing better food for yourself, you&apos;re choosing a healthier planet for everyone.
        </p>
      ),
    },
    {
      id: 14,
      title: "The Science Behind Organic Soil Health",
      thumbnail: "/carrot.avif",
      content: () => (
        <p>
          One of the most important aspects of organic farming is the health of the soil. At Citizen Jaivik, we prioritize soil health above all else. Healthy soil is the foundation of healthy plants, which in turn produce healthy food. But what does healthy soil look like, and how do we ensure it remains nutrient-rich and alive?
          Organic soil is teeming with life—beneficial microorganisms like bacteria, fungi, and earthworms that break down organic matter and recycle nutrients. These microbes create a network of channels in the soil, allowing air, water, and nutrients to reach plant roots. By avoiding synthetic chemicals and pesticides, we allow this underground ecosystem to flourish.
          To nourish our soil, we use compost, green manure, crop rotation, and mulching. Compost provides a steady source of organic matter, while green manure—plants like legumes that are grown specifically to be turned back into the soil—adds nitrogen and other essential nutrients. Crop rotation ensures that soil fertility is maintained year after year, preventing the depletion of key minerals.
          The result is soil that&apos;s more resilient, more fertile, and more capable of supporting healthy crops without relying on chemical fertilizers. Organic farming is a long-term investment in soil health—and by choosing Citizen Jaivik, you&apos;re investing in better soil, better food, and a more sustainable future.
        </p>
      ),
    },
    {
      id: 15,
      title: "The Future of Food: Why We Need More Organic Farms",
      thumbnail: "/leafy.jpg",
      content: () => (
        <p>
          The future of food is organic. As global populations grow and the climate crisis intensifies, it&apos;s becoming more important than ever to transition to sustainable agricultural practices. Organic farming offers a solution that benefits not only our health, but also the planet&apos;s health. At Citizen Jaivik, we believe that the future of food lies in reconnecting with nature, working with the earth rather than against it.
          Organic farming is not just about avoiding chemicals; it&apos;s about cultivating healthy ecosystems, conserving water, improving soil health, and reducing carbon footprints. By choosing organic methods, we can reverse the damage done by industrial farming and create a more resilient and sustainable food system.
          Unfortunately, organic farming is often overlooked in favor of large-scale, industrial agriculture that prioritizes profit over people and the planet. However, small-scale organic farms like Citizen Jaivik prove that there&apos;s a better way—one that focuses on quality, sustainability, and community. Our farmers are committed to producing food that&apos;s not only healthier but also more delicious, full of flavor and nutrition that can&apos;t be found in conventionally grown produce.
          By supporting organic farming, we&apos;re building a future where food is grown responsibly, where our soil is preserved for generations to come, and where the health of our planet and people is prioritized. The future of food is organic, and Citizen Jaivik is proud to be leading the way.
        </p>
      ),
    },
    {
      id: 16,
      title: "How Organic Farming Can Help Combat Climate Change",
      thumbnail: "/Broccoli.jpg",
      content: () => (
        <p>
          Climate change is one of the most pressing issues of our time, and agriculture plays a significant role in both contributing to and combating it. At Citizen Jaivik, we are committed to using organic farming methods that not only reduce our carbon footprint but actively help mitigate climate change. Organic farming is an essential part of the solution, and here&apos;s how.
          First, organic farms use less energy and water than conventional farms. By avoiding synthetic fertilizers and pesticides, organic farmers reduce their dependence on fossil fuels, which are used to produce these chemicals. Organic farming also promotes soil health, which is crucial for carbon sequestration. Healthy soil acts as a carbon sink, capturing carbon from the atmosphere and storing it in the ground. This helps reduce the overall concentration of greenhouse gases in the atmosphere.
          Moreover, organic farming uses crop rotation, intercropping, and agroforestry to maintain biodiversity and reduce the risk of soil erosion. These practices increase the resilience of farms to extreme weather events like droughts and floods, which are becoming more frequent due to climate change. By restoring and preserving the health of the land, organic farming helps mitigate the negative impacts of climate change on both the environment and local communities.
          At Citizen Jaivik, we are proud to be part of the solution. Every organic vegetable we produce is a small step toward reducing the environmental impact of agriculture and combating climate change. When you choose Citizen Jaivik, you&apos;re not just choosing better food for your family—you&apos;re supporting a sustainable future for the planet.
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
