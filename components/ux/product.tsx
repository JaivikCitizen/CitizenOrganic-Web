"use client";

export const products = [
  {
    id: 1,
    name: "Organic Tomatoes",
    price: "₹120 / kg",
    image: "/tomato.jpg",
    content: () => (
      <p>
        <strong>Fresh</strong> organic tomatoes, grown without chemicals. Packed with <em>flavor</em> and nutrients!
      </p>
    ),
    FName: "Rohit Kumar",
    FDescription: "Rohit ji, from Bihta, practices cow-based organic farming with traditional composting methods.",
    FoodJourny: "Cultivated in early winter and harvested in 75 days. Grown using cow dung compost, neem-based pest control. Slightly higher price due to off-season nurturing and manual weeding. Improves immunity and skin health."
  },
  {
    id: 2,
    name: "Broccoli",
    price: "₹80 / kg",
    image: "/broccoli.jpg",
    content: () => (
      <p>
        Crunchy <strong>broccoli</strong>, rich in vitamins and minerals, perfect for your healthy meals.
      </p>
    ),
    FName: "Pawan Singh",
    FDescription: "Pawan ji from Danapur is known for his commitment to natural soil regeneration practices.",
    FoodJourny: "Broccoli was planted during early November and harvested in January. It's irrigated with canal water and protected with homemade plant tonics. Supports detox and immunity — priced higher due to delicate handling."
  },
  {
    id: 3,
    name: "Crispy Lettuce",
    price: "₹60 / kg",
    image: "/letus.jpg",
    content: () => (
      <p>
        Fresh and crispy <strong>lettuce</strong>, ideal for salads and sandwiches.
      </p>
    ),
    FName: "Anita Devi",
    FDescription: "Anita Devi from Fatuha leads a women-run organic co-op focusing on leafy vegetables.",
    FoodJourny: "Sown in cold weather, harvested within 60 days. Grown without pesticides, using ash spray and garlic water. Supports digestion and is rich in fiber — premium price reflects hand-harvesting efforts."
  },
  {
    id: 4,
    name: "Leafy Lettuce",
    price: "₹60 / kg",
    image: "/leafy.jpg",
    content: () => (
      <p>
        Green and leafy <strong>lettuce</strong>, perfect for wraps and burgers!
      </p>
    ),
    FName: "Manoj Prasad",
    FDescription: "Manoj from Khagaul specializes in leafy greens cultivated using mulching.",
    FoodJourny: "Planted in raised beds, covered with natural mulch to retain moisture. No artificial inputs. Harvested every 50–55 days. Rich in folate and helps in weight loss. Slightly costly due to continuous hand-plucking."
  },
  {
    id: 5,
    name: "Carrot",
    price: "₹60 / kg",
    image: "/carrot.avif",
    content: () => (
      <p>
        Juicy orange <strong>carrots</strong>, full of Vitamin A and perfect for munching!
      </p>
    ),
    FName: "Rajesh Chaudhary",
    FDescription: "Rajesh grows seasonal root veggies in Parsa, using rainwater harvesting.",
    FoodJourny: "Sown in late November, carrots mature in 70 days. Cultivated without urea — compost and turmeric-water used instead. Rich in beta carotene, good for vision. Higher price due to manual soil preparation."
  },
  {
    id: 6,
    name: "Cauliflower",
    price: "₹60 / kg",
    image: "/Cauliflower.jpg",
    content: () => (
      <p>
        Fresh <strong>cauliflower</strong> ready for your favorite dishes — from stir-fries to curries!
      </p>
    ),
    FName: "Suman Devi",
    FDescription: "Suman Devi from Bakhtiyarpur grows seasonal cauliflowers without hybrid seeds.",
    FoodJourny: "Harvested 90 days after sowing in organic raised beds. Cow urine and banana peel compost were used. Strengthens gut health. Priced slightly more due to the rare heirloom variety used."
  },
  {
    id: 7,
    name: "Green Beans",
    price: "₹90 / kg",
    image: "/greenbeans.jpg",
    content: () => (
      <p>
        Tender <strong>green beans</strong>, perfect for stir-fries and sabzis!
      </p>
    ),
    FName: "Vinod Kumar",
    FDescription: "Vinod focuses on legumes and pulses grown without irrigation, using only dew-fed moisture.",
    FoodJourny: "Sown during mid-winter, hand-plucked. These beans are high in fiber and low in carbs. More expensive due to zero machinery use in harvesting."
  },
  {
    id: 8,
    name: "Bottle Gourd (Lauki)",
    price: "₹45 / kg",
    image: "/lauki.jpg",
    content: () => (
      <p>
        Hydrating and soft <strong>lauki</strong>, ideal for summer meals.
      </p>
    ),
    FName: "Rinku Yadav",
    FDescription: "Rinku ji grows creeper veggies on mud mounds with bamboo trellis systems.",
    FoodJourny: "Grown in warm weather, harvested every 3-4 days. Helps cool the body, good for digestion. Slight price bump due to manual trellis building and pest prevention."
  },
  {
    id: 9,
    name: "Spinach (Palak)",
    price: "₹35 / bunch",
    image: "/spinach.jpg",
    content: () => (
      <p>
        Nutrient-rich <strong>spinach</strong>, great for saag and smoothies.
      </p>
    ),
    FName: "Rashmi Kumari",
    FDescription: "Rashmi runs an urban farming plot in Kankarbagh with vermicomposting methods.",
    FoodJourny: "Grown in raised beds, watered every alternate day. Harvested in under 30 days. High in iron and folic acid. Slight premium due to fresh cut-to-order system."
  },
  {
    id: 10,
    name: "Radish (Mooli)",
    price: "₹30 / bunch",
    image: "/radish.jpg",
    content: () => (
      <p>
        Crisp <strong>radish</strong>, just right for your winter salads and parathas!
      </p>
    ),
    FName: "Deepak Singh",
    FDescription: "Deepak specializes in root vegetables grown in sandy soil near Ganga riverbanks.",
    FoodJourny: "Planted in sandy soil, harvested after 60 days. Boosts liver health and digestion. Manual harvesting and sandy wash process makes it costlier than market radish."
  },
  {
    id: 11,
    name: "Pumpkin (Kaddu)",
    price: "₹40 / kg",
    image: "/pumpkin.jpg",
    content: () => (
      <p>
        Naturally sweet <strong>pumpkin</strong>, perfect for sabzis and soups.
      </p>
    ),
    FName: "Shambhu Nath",
    FDescription: "Shambhu practices moon-phase sowing in Naubatpur — a unique approach in Bihar.",
    FoodJourny: "Harvested after 120 days from seed sowing. Very rich in fiber and antioxidants. Extra care during pollination requires manual labor — hence slightly premium."
  },
  {
    id: 12,
    name: "Turnip (Shalgam)",
    price: "₹50 / kg",
    image: "/turnip.jpg",
    content: () => (
      <p>
        Juicy <strong>turnips</strong>, mild and sweet — perfect for winter soups.
      </p>
    ),
    FName: "Geeta Kumari",
    FDescription: "Geeta manages 2 acres of winter produce using drip irrigation from solar pumps.",
    FoodJourny: "Turnips are grown in December and harvested by Feb. Packed with Vitamin C and potassium. Extra effort in sustainable irrigation adds to cost."
  },
  {
    id: 13,
    name: "Beetroot",
    price: "₹70 / kg",
    image: "/beetroot.jpg",
    content: () => (
      <p>
        Vibrant <strong>beetroots</strong> full of antioxidants and iron.
      </p>
    ),
    FName: "Niranjan Rai",
    FDescription: "Niranjan uses biofertilizers made from banana and jaggery on his farm.",
    FoodJourny: "Beets are sowed post-monsoon and mature by winter. Boosts blood flow and heart health. Cost is higher due to handmade nutrient sprays."
  },
  {
    id: 14,
    name: "Cabbage",
    price: "₹50 / kg",
    image: "/cabbage.jpg",
    content: () => (
      <p>
        Fresh <strong>cabbage</strong> with tightly packed leaves, great for sabzis and thalis!
      </p>
    ),
    FName: "Ashok Mishra",
    FDescription: "Ashok bhaiya's farm is known for large cabbage heads grown without artificial sprays.",
    FoodJourny: "Planted post-Diwali and harvested after 90 days. Helps digestion and boosts immunity. Slightly high due to careful pest monitoring without chemicals."
  },
  {
    id: 15,
    name: "Green Chili",
    price: "₹70 / 250g",
    image: "/chili.jpg",
    content: () => (
      <p>
        Spicy <strong>green chilies</strong> to add a zing to your food.
      </p>
    ),
    FName: "Gopal Thakur",
    FDescription: "Gopal grows spices naturally on his ancestral land in Digha.",
    FoodJourny: "Green chilies take 80-90 days. Great for metabolism and gut health. Higher price due to careful harvesting and sun-drying practices."
  }
];
