let products = [
  {
    id: 1,
    name: "LA ROCHE POSAY Mela B3 Niacinamide Dark Spot Corrector Serum 30ml",
    price: 950,
    oldPrice: 969,
    discount: 2,
    rating: 3.8,
    reviews: 5,
    image:
      "https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/87/0419523/1.jpg",
    description:
      "Advanced Anti-Pigmentation, Brightening & Even Skin Tone Face Serum for Hyperpigmentation, Acne Marks and Melasma",
    category: "Skincare",
  },
  {
    id: 2,
    name: "LA ROCHE POSAY Pure Vitamin C Face Serum",
    price: 869,
    oldPrice: 899,
    discount: 3,
    rating: 4.5,
    reviews: 8,
    image:
      "https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/60/5868523/1.jpg?8091",
    description:
      "With Hyaluronic Acid & Salicylic Anti Aging Face Serum for Wrinkles & Uneven Skin Tone",
    category: "Skincare",
  },
  {
    id: 3,
    name: "La Roche-Posay Anthelios UVMune 400 Invisible Fluid SPF 50+",
    price: 899,
    oldPrice: 949,
    discount: 5,
    rating: 5.0,
    reviews: 1,
    image:
      "https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/23/2410623/1.jpg?5949",
    description:
      "Advanced UVA/UVB Protection, Lightweight & Non-Greasy Formula for Sensitive Skin (50ml)",
    category: "Skincare",
  },
  {
    id: 4,
    name: "LA ROCHE POSAY Effaclar Duo+ Anti-Acne Treatment",
    price: 1850,
    oldPrice: 1900,
    discount: 3,
    rating: 4.7,
    reviews: 12,
    image:
      "https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/47/7868523/1.jpg?2431",
    description:
      "Targeted Acne Treatment with Salicylic Acid & Niacinamide 40ml",
    category: "Skincare",
  },
  {
    id: 5,
    name: "LA ROCHE POSAY Hyalu B5 Pure Hyaluronic Acid Serum",
    price: 2400,
    oldPrice: 2500,
    discount: 4,
    rating: 4.8,
    reviews: 6,
    image:
      "data:image/webp;base64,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",
    description:
      "Anti-Aging Face Serum with Vitamin B5 for All Skin Types 30ml",
    category: "Skincare",
  },
  {
    id: 6,
    name: "CeraVe Acne Control Cleanser",
    price: 948,
    oldPrice: 969,
    discount: 2,
    rating: 4.2,
    reviews: 3,
    image:
      "https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/17/2529523/1.jpg?4175",
    description:
      "Salicylic Acid Face Wash for Acne-Prone & Oily Skin, Anti-Blemish, Blackhead & Oil Control Cleanser",
    category: "Skincare",
  },
  {
    id: 7,
    name: "CeraVe Hydrating Facial Cleanser",
    price: 929,
    oldPrice: 940,
    discount: 1,
    rating: 4.6,
    reviews: 15,
    image:
      "https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/47/2868523/1.jpg?4873",
    description:
      "Remove Dirt, Makeup And Debris - Gentle Non-Foaming Face Wash 236ml",
    category: "Skincare",
  },
  {
    id: 8,
    name: "CeraVe Foaming Cleanser For Normal To Oily Skin",
    price: 969,
    oldPrice: 999,
    discount: 3,
    rating: 4.5,
    reviews: 10,
    image:
      "https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/45/2653623/1.jpg?0900",
    description: "Gentle foaming cleanser for daily use with ceramides",
    category: "Skincare",
  },
  {
    id: 9,
    name: "CeraVe SA Cream for Rough Skin",
    price: 959,
    oldPrice: 969,
    discount: 1,
    rating: 4.8,
    reviews: 1,
    image:
      "https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/35/1868523/1.jpg?4279",
    description: "Exfoliating & Moisturizing Cream with Salicylic Acid (340g)",
    category: "Skincare",
  },
  {
    id: 10,
    name: "CeraVe Acne Control Cleanser + Acne Control Gel Duo",
    price: 1699,
    oldPrice: 1899,
    discount: 11,
    rating: 4.3,
    reviews: 1,
    image:
      "https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/49/4569523/1.jpg?4039",
    description:
      "Salicylic Acid Acne Treatment Set for Oily & Acne-Prone Skin (2-in-1 combo)",
    category: "Skincare",
  },
  {
    id: 11,
    name: "CeraVe Mineral Hydrating Sunscreen SPF 50",
    price: 699,
    oldPrice: 769,
    discount: 9,
    rating: 4.0,
    reviews: 2,
    image:
      "https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/49/1653623/1.jpg?9632",
    description: "Green tinted mineral sunscreen with ceramides 75ml",
    category: "Skincare",
  },
  {
    id: 12,
    name: "CeraVe Moisturizing Cream 340g",
    price: 1500,
    oldPrice: 1600,
    discount: 6,
    rating: 4.8,
    reviews: 20,
    image:
      "https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/48/3111623/1.jpg?9881",
    description: "Daily Face and Body Moisturizing Cream for Dry Skin",
    category: "Skincare",
  },
  {
    id: 13,
    name: "CeraVe Daily Moisturizing Lotion 236ml",
    price: 1100,
    oldPrice: 1200,
    discount: 8,
    rating: 4.7,
    reviews: 14,
    image:
      "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSCklt6CZSslBUIwnsY7lg6nFWgmE5O_SdWx5fjZ7kk9i-f7SpvrF1GnJgoK1pn-LONa4VTGhQH7X3F-SGTkYHIK1XUWck2uH4Hu4QPxwK-tSzJD8fBHwjn1hs51mibWi0l1UThSw&usqp=CAc",
    description: "Lightweight Face and Body Lotion for Normal to Dry Skin",
    category: "Skincare",
  },
  {
    id: 14,
    name: "CeraVe PM Facial Moisturizing Lotion",
    price: 1250,
    oldPrice: 1350,
    discount: 7,
    rating: 4.6,
    reviews: 9,
    image:
      "data:image/jpeg;base64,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",
    description:
      "Ultra Lightweight Night Cream with Hyaluronic Acid & Niacinamide",
    category: "Skincare",
  },
  {
    id: 15,
    name: "CeraVe Resurfacing Retinol Serum",
    price: 1800,
    oldPrice: 1950,
    discount: 8,
    rating: 4.7,
    reviews: 11,
    image:
      "https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/24/3529523/1.jpg?6751",
    description: "Post-Acne Marks and Skin Resurfacing Serum 30ml",
    category: "Skincare",
  },
  {
    id: 16,
    name: "Cetaphil Gentle Skin Cleanser 500ml",
    price: 1400,
    oldPrice: 1500,
    discount: 7,
    rating: 4.5,
    reviews: 18,
    image:
      "data:image/webp;base64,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",
    description: "Gentle Cleansing for All Skin Types",
    category: "Skincare",
  },
  {
    id: 17,
    name: "Cetaphil Daily Facial Moisturizer SPF 50",
    price: 1300,
    oldPrice: 1450,
    discount: 10,
    rating: 4.6,
    reviews: 12,
    image:
      "https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/48/490835/1.jpg?6122",
    description: "Daily Facial Moisturizer with Sunscreen",
    category: "Skincare",
  },
  {
    id: 18,
    name: "37 Grids Silicon Ice Cube Maker Tray + Top Cover",
    price: 350,
    oldPrice: 500,
    discount: 9,
    rating: 4.7,
    reviews: 16,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/22/5497803/1.jpg?2023",
    description:
      "ou can now create a large number of ice cubes that you store inside the ice tray itself as you freeze. Using our ice cube maker tray, you can save a ton of space in your freezer",
    category: "Home & kitchen",
  },
  {
    id: 19,
    name: "Aloe New Aloevera Soothing Gel",
    price: 649,
    oldPrice: 100,
    discount: 11,
    rating: 4.6,
    reviews: 22,
    image:
      "https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/70/9075603/1.jpg?5405",
    description:
      "Aloe 99% Soothing Gel is a lightweight body moisturizer with Aloe Vera extract. The soothing gel helps to relive irritated and stressed skin  from harmful environmental factors or dehydration. Its gel type formula penetrates deep within the skin but does leave skin feeling greasy or sticky.",
    category: "Skincare",
  },
  {
    id: 20,
    name: "Ceravee Skin Renewing Night Cream -Moisturize Repair Antiaging Nongrease-48g",
    price: 950,
    oldPrice: 1100,
    discount: 14,
    rating: 4.4,
    reviews: 15,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/73/4653623/1.jpg?1285",
    description:
      "Nighttime is the skin’s chance to repair and renew itself, and a properly formulated night cream provides hydrating and rejuvenating ingredients. We recommend looking for moisture-rich hyaluronic acid, calming niacinamide and barrier-replenishing ceramides like our  Skin Renewing Night Cream, which also features peptides to help improve the appearance of fatigued skin overnight.",
    category: "Skincare",
  },
  {
    id: 21,
    name: "La Roche-Posay Breakout-Fighting Set (High Strength): Effaclar Cleanser + Serum + Corrective Care",
    price: 2769,
    oldPrice: 3000,
    discount: 12,
    rating: 4.7,
    reviews: 19,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/66/2673623/1.jpg?8656",
    description:
      "This dermatologist-recommended trio is formulated for oily, acne-prone, and sensitive skin, combining the power of salicylic acid, niacinamide, and La Roche-Posay Thermal Spring Water to deliver visible results.",
    category: "Skincare",
  },
  {
    id: 22,
    name: "The Ordinary Niacinamide 10% + Zinc 1%",
    price: 850,
    oldPrice: 950,
    discount: 11,
    rating: 4.8,
    reviews: 45,
    image:
      "https://portalpharmacy.ke/image/cache/catalog/The-Ordinary-Niacinamide-10-Zinc-1-30ml-550x550.jpg",
    description: "High-Strength Vitamin and Mineral Blemish Formula 30ml",
    category: "Skincare",
  },
  {
    id: 23,
    name: "The Ordinary Hyaluronic Acid 2% + B5",
    price: 900,
    oldPrice: 1000,
    discount: 10,
    rating: 4.7,
    reviews: 38,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/94/1208592/1.jpg?3901",
    description:
      "with Ceramides- face serum to hydrate, smooth and visibly reduce lines and wrinkles30ml",
    category: "Skincare",
  },
  {
    id: 24,
    name: "The Ordinary AHA 30% + BHA 2% Peeling Solution",
    price: 1769,
    oldPrice: 2500,
    discount: 12,
    rating: 4.6,
    reviews: 28,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/87/3337523/1.jpg?9635",
    description:
      "The Ordinary Skincare Vico Trio 3in1 Set AHA 30% BHA 2% Peeling Solution, Caffeine Solution 5% + EGCG, Niacinamide 10% + Zinc 1%",
    category: "Skincare",
  },
  {
    id: 25,
    name: "Scientific Calculator - FX-82ms",
    price: 1169,
    oldPrice: 2000,
    discount: 10,
    rating: 4.5,
    reviews: 32,
    image:
      "https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/37/4665623/1.jpg?0759",
    description:
      "Casio products can give you both. Whether you work in an office, at home or in an industrial workplace, Casio has what you need to get organized and complete everyday tasks - in less time",
    category: "Electronic",
  },
  {
    id: 26,
    name: "La Roche-Posay Pure Vitamin C10 Serum + Anthelios UVMune 400 Invisible Fluid SPF 50+ Duo",
    price: 1749,
    oldPrice: 2000,
    discount: 15,
    rating: 4.5,
    reviews: 25,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/33/0321623/1.jpg?3194",
    description:
      "Brightening Anti-Aging Serum & Daily Sunscreen Set (30ml + 50ml)",
    category: "Skincare",
  },
  {
    id: 27,
    name: "Vaseline Lip Therapy Rosy Lips Balm",
    price: 499,
    oldPrice: 650,
    discount: 15,
    rating: 4.6,
    reviews: 22,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/36/5857213/1.jpg?8896",
    description: "Moisturizing Lip Care for Soft & Pink Lips-20g",
    category: "Skincare",
  },
  {
    id: 28,
    name: "Dove Original Beauty Bar Soap",
    price: 439,
    oldPrice: 599,
    discount: 15,
    rating: 4.4,
    reviews: 18,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/50/1475023/1.jpg?3951",
    description:
      "Pack Of 36 X 2.6 Oz – Gentle Cleansing Soap For Soft & Smooth Skin With ¼ Moisturizing Cream – For Face & Body, Dermatologist Recommended",
    category: "Bath & Body",
  },
  {
    id: 29,
    name: "Mega Growth Deep Strengthening Treatment Anti-Breakage 250g",
    price: 590,
    oldPrice: 690,
    discount: 13,
    rating: 4.7,
    reviews: 30,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/23/8539503/1.jpg?7423",
    description:
      "Strengthen and protect your hair with Growth Deep Strengthening Treatment, a powerful formula designed to reduce breakage and promote healthier, stronger hair",
    category: "Hair Care",
  },
  {
    id: 30,
    name: "Sea Moss Gummies Highly Effective Anti-Aging, Cardiovascular Health, Cholesterol Support, Energy Support, Immune Support",
    price: 1800,
    oldPrice: 1900,
    discount: 13,
    rating: 4.6,
    reviews: 27,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/42/7786623/1.jpg?8580",
    description:
      "Anti-Aging, Blood Sugar Support, Bone & Joint Health, Cardiovascular Health, Cholesterol Support, Cleansing & Detoxification, Cognitive Health, Constipation Relief, Digestive Support, Energy Support, General Wellness, Immune Support, Metabolism Support, Muscle Health, Thyroid Support, Weight Management, Lower Blood Lipids",
    category: "Skincare",
  },
  {
    id: 31,
    name: "La Roche-Posay Cicaplast Baume B5+ Soothing Repairing Balm",
    price: 969,
    oldPrice: 1200,
    discount: 21,
    rating: 4.8,
    reviews: 42,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/34/1230623/1.jpg?7563",
    description:
      "multi-purpose repairing cream designed to soothe, protect, and restore the skin barrier.",
    category: "Skincare",
  },
  {
    id: 32,
    name: "Electric LEEONS Hot Comb – Professional Hair Straightening Comb for Natural & Curly Hair",
    price: 999,
    oldPrice: 1150,
    discount: 22,
    rating: 4.7,
    reviews: 35,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/74/9327523/1.jpg?1944",
    description:
      "The LEEONS Electric Hot Comb is a salon-grade straightening tool designed to give you smooth, silky, and frizz-free hair in minutes. Perfect for natural, curly, thick, or coarse hair, this hot comb delivers powerful heat directly to the roots for a sleek and polished look.",
    category: "Hair Care",
  },
  {
    id: 33,
    name: "SAAM. Renewal Face Cream – All-in-One Solution for Melasma & Freckles",
    price: 1169,
    oldPrice: 1900,
    discount: 22,
    rating: 4.3,
    reviews: 16,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/56/3485623/1.jpg?8260",
    description:
      "is Renewal Face Cream goes beyond surface whitening. Powered by a multi-layered biological mechanism, this cream targets pigmentation at root, deeply hydrates dry or post-treated skin, and restores skin resilience over time.",
    category: "Skincare",
  },
  {
    id: 34,
    name: "Ceravee 4-in-1 combo, Hydrating Mineral Sunscreen SPF 50 – 75ml, Acne Foaming Cream Cleanser – 150ml,Skin Renewing Night Cream – 48g ,Skin Renewing Retinol Serum – 30mls",
    price: 4569,
    oldPrice: 5000,
    discount: 22,
    rating: 4.3,
    reviews: 14,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/22/1849523/1.jpg?7056",
    description:
      "Reveal smoother, clearer, and younger-looking skin with the  4-in-1 Complete Skincare Bundle – a dermatologist-developed solution designed for acne-prone, aging, and sensitive skin",
    category: "Skincare",
  },
  {
    id: 35,
    name: "Ceravee Eye Repair Cream- Targets Dark Circles And Puffiness Around Eye Areas.",
    price: 960,
    oldPrice: 1250,
    discount: 24,
    rating: 4.4,
    reviews: 20,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/27/8753623/1.jpg?6949",
    description:
      "Eye puffiness and dark circles are among the most common eye-area skin concerns but a repair eye cream can help smooth and brighten this delicate skin",
    category: "Skincare",
  },
  {
    id: 36,
    name: "Dove Purely Pampering Shower Gel 500ml",
    price: 969,
    oldPrice: 1150,
    discount: 24,
    rating: 4.4,
    reviews: 18,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/77/3771303/1.jpg?7878",
    description:
      "Gives you softer, smoother skin after just one shower NutriumMoisture technology delivers skin natural nutrients Helps maintain your skin's moisture barrier as you cleanse Gives a shower experience that nourishes and pampers",
    category: "Skincare",
  },

  /*continue*/
  {
    id: 37,
    name: "La Roche-Posay Effaclar Purifying Foaming Gel – Oil Control Face Wash for Oily, Sensitive & Acne-Prone Skin (400ml)",
    price: 1269,
    oldPrice: 2000,
    discount: 20,
    rating: 4.5,
    reviews: 24,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/72/6793623/1.jpg?1343",
    description:
      "Cleanse and purify your skin with the La Roche-Posay Effaclar Purifying Foaming Gel, a gentle yet powerful face wash designed for oily, acne-prone, and sensitive skin",
    category: "Skincare",
  },
  {
    id: 38,
    name: "Akira 3-in-1 Facial, Cake & Garment Steamer – Multi-Purpose High-Performance Steaming Machine",
    price: 2200,
    oldPrice: 2999,
    discount: 30,
    rating: 5.0,
    reviews: 5,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/42/9027523/1.jpg?9056",
    description:
      "The Akira 3-in-1 Steamer is a versatile, powerful, and compact steaming solution designed to make your daily life easier. Whether you want to refresh your face with a relaxing steam facial, steam garments to remove wrinkles, or prepare cakes and pastries, this steamer is built to handle it all",
    category: "Skincare",
  },
  {
    id: 39,
    name: "Organic African Black Soap Bar – 120g ",
    price: 399,
    oldPrice: 599,
    discount: 27,
    rating: 5.0,
    reviews: 1,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/48/4075023/1.jpg?5342",
    description:
      "Deep Cleansing Natural Face & Body Soap With Cocoa Butter & Vitamin E – For Acne, Eczema, Oily Skin, Blemishes & Uneven Tone",
    category: "Bath & Body",
  },
  {
    id: 40,
    name: "Ceravee AM Facial Moisturizing Lotion- Lightweight and Repair Sensitive Skin (52ml)",
    price: 850,
    oldPrice: 999,
    discount: 17,
    rating: 4.6,
    reviews: 12,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/59/8233623/1.jpg?5071",
    description:
      "This is the all day bundle pack from  that includes Facial Moisturiz-ing Lotion AM and Facial Moisturiz-ing Lotion PM",
    category: "Skincare",
  },
  {
    id: 41,
    name: "Hand-Held Folding Manual Fan – Portable Rechargeable-Free Fan for Travel, Outdoor, Office & Home – Compact Pocket Design (Black / Pink / White)",
    price: 799,
    oldPrice: 900,
    discount: 17,
    rating: 4.5,
    reviews: 10,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/73/7942623/1.jpg?4796",
    description:
      "Stay cool anywhere with this Hand-Held Folding Manual Fan, designed for maximum portability and instant airflow without batteries or charging.",
    category: "Bath & Body",
  },
  {
    id: 42,
    name: "La Roche-Posay Oil Skin Combo – Effaclar Purifying Foaming Gel 400ml + Cicaplast Baume B5 100ml + Anthelios Shaka Fluid Sunscreen SPF50+",
    price: 2489,
    oldPrice: 4000,
    discount: 20,
    rating: 4.5,
    reviews: 15,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/30/6793623/1.jpg?0608",
    description:
      "Achieve a clear, healthy, and protected complexion with the La Roche-Posay Oil Skin Combo, a dermatologist-approved skincare set specifically designed for oily, acne-prone, and sensitive skin",
    category: "Skincare",
  },
  {
    id: 43,
    name: "Ampro Shine 'n Jam Conditioning Gel Extra Hold – 8oz - Non-Flaking Edge Control for Braids, Twists, Natural Hair -Alcohol-Free, Moisturizing Gel for All Hair Types",
    price: 965,
    oldPrice: 1000,
    discount: 19,
    rating: 4.6,
    reviews: 18,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/19/3303523/1.jpg?4768",
    description:
      "Ampro Shine 'n Jam Extra Hold Conditioning Gel is your go-to styling companion for sleek edges, perfect braids, twists, and defined styles. Designed for natural and chemically treated hair, this 8oz jar delivers superior hold without the crunch or flakes — all while nourishing your strands with moisture and shine.",
    category: "Hair Care",
  },
  {
    id: 44,
    name: "Roushun Vitamin C Face Serum With Hyaluronic Acid & Vitamin E – Brightening, Anti-Aging & Hydrating Facial Serum",
    price: 650,
    oldPrice: 900,
    discount: 22,
    rating: 4.6,
    reviews: 14,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/53/2463813/1.jpg?9914",
    description:
      "Achieve radiant, youthful skin with Roushun Vitamin C Serum, your go-to solution for brighter, smoother, and healthier-looking skin. Formulated with a powerful blend of Vitamin C, Hyaluronic Acid, and Vitamin E, this serum helps reduce dark spots, fine lines, acne scars, and signs of aging, while deeply hydrating your skin.",
    category: "Skincare",
  },
  {
    id: 45,
    name: "American Dream Cocoa Butter Lemon Brightening Cream Infused With Lemon Oil & Vitamin E 500ml",
    price: 1500,
    oldPrice: 1999,
    discount: 75,
    rating: 5.0,
    reviews: 1,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/02/7593603/1.jpg?1740",
    description:
      "American Dream best-selling cocoa butter with added lemon oil to promote skin brightening",
    category: "Skincare",
  },
  {
    id: 46,
    name: "Amlactin Daily Moisturizing Body Lotion With 12% Lactic Acid – Hydrating & Exfoliating Lotion For Rough, Dry Skin",
    price: 1199,
    oldPrice: 2350,
    discount: 29,
    rating: 4.6,
    reviews: 8,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/87/5874613/1.jpg?7383",
    description:
      "AmLactin Daily Moisturizing Lotion is a dermatologist-recommended body moisturizer formulated with 12% lactic acid, which both exfoliates and hydrates to reveal softer, smoother skin",
    category: "Skincare",
  },
  {
    id: 47,
    name: "Bamsi Baby Love Anti-Dandruff, Anti-Anti-Itching Fomula.",
    price: 499,
    oldPrice: 600,
    discount: 18,
    rating: 4.5,
    reviews: 12,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/07/2965603/1.jpg?0904",
    description:
      "Anti dandruff formula is a special formula that  helps to control dandruff.reliefs itching and Irritating scalp decrease occurrence of eczema and folliculitis.",
    category: "Hair Care",
  },
  {
    id: 48,
    name: "Holder Soap Pump Dispenser with Built-in Sponge – 2-in-1 Kitchen Sink Organizer",
    price: 499,
    oldPrice: 600,
    discount: 21,
    rating: 4.7,
    reviews: 20,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/56/3127523/1.jpg?0740",
    description:
      "Keep your kitchen sink neat and organized with the 2-in-1 Soap Pump Dispenser and Sponge Holder – the perfect combination of convenience and efficiency. ",
    category: "Home & Kitchen",
  },
  {
    id: 49,
    name: "L.A. Girl Pro Conceal HD Concealer - Toffee Shade (3 Pack) Full Coverage & Lightweight Formula",
    price: 569,
    oldPrice: 750,
    discount: 19,
    rating: 4.4,
    reviews: 16,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/91/9557213/1.jpg?9130",
    description:
      "Achieve a flawless complexion with the LA Girl Pro Conceal HD Concealer in Toffee. This 3-pack bundle provides long-lasting, crease-resistant coverage while remaining lightweight and breathable. Perfect for concealing blemishes, dark circles, and uneven skin tones, as well as for contouring and highlighting.",
    category: "Skincare",
  },
  {
    id: 50,
    name: "Crystal Rechargeable LED, Crescent Moon Night Light – Decorative Touch Lamp For Bedroom, Kids, Living Room, Bedside, Gift – Warm Light Table Lamp",
    price: 1569,
    oldPrice: 2350,
    discount: 19,
    rating: 4.6,
    reviews: 14,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/13/4130323/1.jpg?1033",
    description:
      "Add a magical glow to your space with this Rechargeable LED Crescent Moon Lamp, designed to bring warmth, beauty, and charm to any room. This crystal-effect night light mimics a glowing crescent moon, creating a cozy, enchanting ambiance ideal for bedrooms, kids' rooms, living rooms, or workspaces.",
    category: "Electronics",
  },
  {
    id: 51,
    name: "La Roche Possay Anthelios UVMUNE 400 Invisible Fluid SPF50-Oil cNTROL 50ML",
    price: 950,
    oldPrice: 1200,
    discount: 73,
    rating: 3.4,
    reviews: 5,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/72/1748523/1.jpg?3389",
    description:
      "La Roche-Posay Anthelios UVMUNE 400 Invisible Fluid SPF50 is a cutting-edge sunscreen specifically formulated to deliver very high protection against harmful UV rays. Infused with the innovative MEXORYL400 filter, it shields the skin from UVA, UVB, and ultra-long UVA damage, making it a top choice for those seeking reliable sun protection",
    category: "Skincare",
  },
  {
    id: 52,
    name: "Vaseline Lip Therapy Rosy Lips (Soothes Dry Lips)",
    price: 399,
    oldPrice: 500,
    discount: 15,
    rating: 4.5,
    reviews: 22,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/55/3614672/1.jpg?4815",
    description:
      "Vaseline Lip Therapy Rosy Lips is a must-have lip balm that provides essential moisturization for dry and dull lips, leaving them feeling softer, smoother, and healthier-looking. It comes in various forms, including a mini tin, a lip balm stick, and a tin, each offering the same benefits with slight variations in packaging and ingredients.",
    category: "Skincare",
  },
  {
    id: 53,
    name: "Blue Magic Indian Hemp Herbal Hair & Scalp Conditioner – With Natural Indian Hemp, Lanolin & Coconut Oil – Moisturizes Dry Scalp, Promotes Healthy Hair Growth & Shine – Anti-Dandruff Hair Cream 340g",
    price: 1330,
    oldPrice: 1500,
    discount: 21,
    rating: 4.4,
    reviews: 18,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/80/9660023/1.jpg?9975",
    description:
      "Say goodbye to dry scalp, dandruff, and weak hair strands with Blue Magic Indian Hemp Herbal Hair & Scalp Conditioner – the ultimate hair care solution trusted for generations.",
    category: "Skincare",
  },
  {
    id: 54,
    name: "Olay Regenerist Micro-Sculpting Cream",
    price: 2200,
    oldPrice: 2500,
    discount: 12,
    rating: 4.6,
    reviews: 15,
    image:
      "https://ke.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/90/5029523/1.jpg",
    description: "Advanced Anti-Aging Moisturizer 50ml",
    category: "Skincare",
  },
  {
    id: 55,
    name: "DR RASHEL Anti Aging SPF 60 UVA/UVB moisture sun cream",
    price: 669,
    oldPrice: 750,
    discount: 21,
    rating: 4.2,
    reviews: 25,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/28/2573703/1.jpg?5677",
    description:
      "A powerful antioxidant complex to help protect skin from free radicals caused by UV rays while reserving its youthful look. Regular use every day can protect the skin from sun damage and keep the skin from getting premature aging, dark spots due to sunlight. Its lightweight formula can be absorbed quickly, is oil-free, non-comedogenic and will not clog pores. ",
    category: "Skincare",
  },
  {
    id: 56,
    name: "Dove Body Love Intense Care Body Lotion – 250ml",
    price: 999,
    oldPrice: 1050,
    discount: 24,
    rating: 4.3,
    reviews: 30,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/92/9913603/1.jpg?5039",
    description:
      "Dove Body Love Intense Care deeply nourishes and repairs very dry and rough skin. With its rich formula infused with deep care complex, it provides intense hydration and restores your skin’s natural softness, keeping it moisturized for up to 48 hours.",
    category: "Skincare",
  },
  {
    id: 57,
    name: "Star Lamp, Cute Night Light for Kids, Cordless Rechargeable Stepless Dimmable Touch Lamp with 3 Colors Modes for Living Room, Bedroom,Christmas Decorations",
    price: 1687,
    oldPrice: 2000,
    discount: 8,
    rating: 4.8,
    reviews: 12,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/02/8464523/1.jpg?6882",
    description:
      "Add a magical glow to your space with this Rechargeable LED Crescent Star Lamp, designed to bring warmth, beauty, and charm to any room. This crystal-effect night light mimics a glowing crescent moon, creating a cozy, enchanting ambiance ideal for bedrooms, kids' rooms, living rooms, or workspaces.",
    category: "Electronics",
  },
  {
    id: 58,
    name: "TCB Naturals Naturals Leave-in Anti-Dandruff Braid Spray With Coconut & Menthol – 500ML",
    price: 1499,
    oldPrice: 1800,
    discount: 11,
    rating: 4.7,
    reviews: 10,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/81/8539503/1.jpg?6754",
    description:
      "Say goodbye to dandruff and hello to healthy, nourished braids with TCB Naturals Leave-in Anti-Dandruff Braid Spray. Infused with the natural goodness of coconut oil and the soothing power of menthol, this spray hydrates the scalp, reduces dandruff, and refreshes your hair",
    category: "Hair Care",
  },
  {
    id: 59,
    name: "Ceravee Acne Foaming Cream Cleanser + AM Facial Moisturizing Lotion SPF 30 + PM Facial Moisturizing Lotion + Resurfacing Retinol Serum – Complete 4-IN-1 Acne & Texture Repair Set",
    price: 3449,
    oldPrice: 4500,
    discount: 17,
    rating: 4.3,
    reviews: 20,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/84/8233623/1.jpg?5019",
    description:
      "Transform your skincare routine with the Complete Acne & Skin Renewal Set, formulated with dermatologist-developed ingredients to clear breakouts, smooth texture, and restore your skin barrier",
    category: "Skincare",
  },
  {
    id: 60,
    name: "La Roche-Posay Breakout-Fighting Set – High Strength (Effaclar Cleanser + Effaclar Serum + Effaclar Duo Corrective Care)",
    price: 2469,
    oldPrice: 3000,
    discount: 21,
    rating: 4.2,
    reviews: 16,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/62/5793623/1.jpg?8821",
    description:
      "Say goodbye to stubborn acne and blemishes with the La Roche-Posay Breakout-Fighting Set – High Strength, a dermatologist-developed 3-step routine designed for oily, acne-prone, and sensitive skin. This powerful skincare trio helps to deeply cleanse pores, target breakouts, fade acne marks, and prevent new blemishes.",
    category: "Skincare",
  },
  {
    id: 61,
    name: "TOOLS 6-in-1 Measuring Cups & Spoons Set – Stackable, Durable & Easy-to-Read Kitchen Measuring",
    price: 450,
    oldPrice: 600,
    discount: 25,
    rating: 4.7,
    reviews: 18,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/76/4127523/1.jpg?1486",
    description:
      "Make cooking and baking precise and effortless with the 6-in-1 Measuring Cups & Spoons Set – your must-have kitchen essential! Designed for accuracy, durability, and convenience, this set includes 6 different cup sizes to measure both dry and liquid ingredients with ease.",
    category: "Home & Kitchen",
  },
  {
    id: 62,
    name: "Gym/Bikers High-Quality Half-Finger Gloves – Non-Slip, Breathable & Durable",
    price: 849,
    oldPrice: 900,
    discount: 33,
    rating: 4.5,
    reviews: 12,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/42/2917523/1.jpg?4299",
    description:
      "Take your workouts and rides to the next level with these High-Quality Half-Finger Gym & Biker Gloves, designed for maximum comfort, grip, and performance. Made from premium breathable fabric with a non-slip palm, these gloves offer superior control during intense training sessions or long rides.",
    category: "Bath & Body",
  },
  {
    id: 63,
    name: "Luron Honey & Cocoa Butter Crème – Deep Moisturizing Body Cream For Dry & Rough Skin",
    price: 1450,
    oldPrice: 2000,
    discount: 30,
    rating: 4.4,
    reviews: 15,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/43/1396713/1.jpg?9738",
    description:
      "Indulge your skin in luxurious moisture with Luron Honey & Cocoa Butter Crème, a rich, creamy body moisturizer designed to nourish, soften, and hydrate dry, rough skin. Formulated with pure honey extract and cocoa butter, this creamy blend deeply penetrates the skin, locking in moisture while leaving a warm, sweet scen",
    category: "Skincare",
  },
  {
    id: 64,
    name: "Pro Conceal Pro Concealer HD Concealer - Toffee",
    price: 254,
    oldPrice: 350,
    discount: 24,
    rating: 4.5,
    reviews: 20,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/65/2604603/1.jpg?6743",
    description:
      "Get a flawless, natural look with Pro Conceal HD Concealer - Toffee, a full-coverage, lightweight concealer that corrects imperfections, hides dark spots, and evens out skin tone. This high-definition formula is crease-resistant, long-lasting, and easy to blend, giving you a smooth, matte finish that lasts all day",
    category: "Skincare",
  },
  {
    id: 65,
    name: "Ceravee AM Facial Moisturizing Lotion SPF 30 (89ml) + PM Facial Moisturizing Lotion (89ml) – Day & Night Hydrating Face Cream Duo with Ceramides, Niacinamide & Hyaluronic Acid",
    price: 1750,
    oldPrice: 1950,
    discount: 21,
    rating: 4.4,
    reviews: 16,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/37/4059523/1.jpg?1276",
    description:
      "Keep your skin hydrated and protected day and night with the  AM & PM Facial Moisturizing Lotion Duo, developed with dermatologists for normal to oily and sensitive skin.",
    category: "Skincare",
  },
  {
    id: 66,
    name: "Dove Pampering Shower Gel +Intense Nourishment Body Lotion + Beauty Bar Soap – Deep Moisturizing & Soft Skin Care Set",
    price: 1899,
    oldPrice: 2150,
    discount: 22,
    rating: 4.7,
    reviews: 25,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/83/9637523/1.jpg?1013",
    description:
      "Pamper your skin daily with this complete Dove skincare trio designed to cleanse, hydrate, and deeply nourish for soft, smooth, and radiant skin. Suitable for all skin types, this combo combines a luxurious shower gel, an ultra-rich body lotion, and a gentle beauty soap – all infused with Dove’s signature moisturizing formula and natural ingredients.g",
    category: "Bath & Body",
  },
  {
    id: 67,
    name: "The Ordinary Glycolic Acid 7% Toning Solution –Exfoliating Toner for Glowing Skin, Minimizes Pores, Evens Tone, Anti-Acne",
    price: 1269,
    oldPrice: 1350,
    discount: 29,
    rating: 4.3,
    reviews: 18,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/03/8041523/1.jpg?1631",
    description:
      "Uncover brighter, smoother, and healthier-looking skin with The Ordinary Glycolic Acid 7% Toning Solution — a powerful exfoliating toner designed to improve skin texture, clarity, and radiance.",
    category: "Skincare",
  },
  {
    id: 68,
    name: "Mini Hair Straightener Flat Iron – Portable Ceramic Hair Styling Tool For Quick Touch-Ups & Travel",
    price: 969,
    oldPrice: 1050,
    discount: 19,
    rating: 4.6,
    reviews: 22,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/75/7032813/1.jpg?7577",
    description:
      "Get salon-smooth hair on the go with the Mini Hair Straightener Flat Iron, your ultimate styling companion for quick touch-ups, bangs, short hair, or travel needs. Its ceramic plates heat up quickly and evenly to deliver sleek, frizz-free results without damaging your hair.",
    category: "Hair Care",
  },
  {
    id: 69,
    name: "La Roche-Posay Effaclar Ultra Concentrated Serum – Anti-Acne, Pore Refining & Exfoliating Face Serum with Salicylic Acid, Niacinamide & Glycolic Acid (30ml)",
    price: 929,
    oldPrice: 999,
    discount: 9,
    rating: 4.8,
    reviews: 10,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/59/4059523/1.jpg?1333",
    description:
      "Experience visibly clearer, smoother, and renewed skin with the La Roche-Posay Effaclar Ultra Concentrated Serum, a powerful daily exfoliating treatment for acne-prone and oily skin.",
    category: "Skincare",
  },
  {
    id: 70,
    name: "AXIS - Y Dark Spot Correcting Glow Serum with Niacinamide + Dark Spots Correcting Glow Cream. Moisturizes, Glows, Fades Dark spots, Marks, Blemishes, Hyperpigmentation & Evens the skin tone",
    price: 969,
    oldPrice: 1000,
    discount: 15,
    rating: 4.5,
    reviews: 18,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/26/3123623/1.jpg?4041",
    description:
      "1. AXIS-Y Dark Spot Correcting Glow Cream with Niacinamide & Alpha Arbutin. Removes Dark Spots, Moisturizes, Glows, Fades Dark Spots, Marks, Blemishes, Soothes, Reveals a clearer, more radiant complexion",
    category: "Skincare",
  },
  {
    id: 71,
    name: "YARA Eau De Parfum Natural Spray – 100ml",
    price: 2000,
    oldPrice: 3050,
    discount: 11,
    rating: 4.7,
    reviews: 14,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/66/0095523/1.jpg?6450",
    description:
      "YARA Eau De Parfum Natural Spray is a luxurious fragrance crafted for the modern woman who desires elegance, confidence, and long-lasting freshness. With its enchanting blend of floral, fruity, and musky notes, YARA creates a captivating scent trail that leaves a memorable impression.",
    category: "Bath & Body",
  },
  {
    id: 72,
    name: "Beauty Clinic SPF 90 Sunscreen – High Protection Formula 150ml - Broad Spectrum - Water-Resistant - No shine, no white residue.-Suitable for All Skin Types",
    price: 1699,
    oldPrice: 2000,
    discount: 13,
    rating: 4.8,
    reviews: 12,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/17/3543523/1.jpg?5055",
    description:
      "Protect your skin like never before with Beauty Clinic SPF 90 Sunscreen, a powerful formula crafted to shield against harsh UVA and UVB rays. Whether you're stepping out on a sunny day or spending long hours outdoors, this sunscreen delivers superior protection while keeping your skin moisturized and refreshed",
    category: "Skincare",
  },
  {
    id: 73,
    name: "Dr. Rashel Brightening & Anti-Aging Eye Serum – Radiant & Youthful Eyes",
    price: 2400,
    oldPrice: 2700,
    discount: 11,
    rating: 4.6,
    reviews: 10,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/63/4658503/1.jpg?8878",
    description:
      "Brightening Power: Infused with Vitamin C to visibly reduce dark circles.",
    category: "Skincare",
  },
  {
    id: 74,
    name: "Dove Purely Pampering Shower Gel 2 Pack - Shea Butter & Warm Vanilla Body Wash (500ml X2)",
    price: 1600,
    oldPrice: 7000,
    discount: 7,
    rating: 4.9,
    reviews: 8,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/34/2396213/1.jpg?9046",
    description: "Vitamin C Day Serum 30ml",
    category: "Skincare",
  },
  {
    id: 75,
    name: "Samsung Galaxy A16 Soft Silicone Back Cover Case – Matte Black, Slim Fit, Shockproof & Scratch-Resistant Protective Phone Case",
    price: 600,
    oldPrice: 1500,
    discount: 9,
    rating: 4.9,
    reviews: 6,
    image:
      "https://ke.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/84/8724813/1.jpg?9508",
    description:
      "Its matte black finish gives a modern and sophisticated look while resisting fingerprints and scratches. The shock-absorbing inner layer shields your device from accidental drops, bumps, and daily wear and tear.",
    category: "Electronic",
  },
  {
    id: 76,
    name: "American Dream 500Ml Cocoa Butter Lemon Body Brightening Cream with Lemon oil and Vitamin E",
    price: 1200,
    oldPrice: 2500,
    discount: 12,
    rating: 4.7,
    reviews: 16,
    image:
      "https://ke.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/71/5177503/1.jpg?8374",
    description:
      "Reveal smoother, brighter, and more radiant skin with the American Dream Cocoa Butter Lemon Body Brightening Cream. Infused with the nourishing power of cocoa butter, lemon oil, and vitamin E, this rich formula hydrates deeply while helping to improve uneven skin tone and dark spots.",
    category: "Skincare",
  },
  {
    id: 77,
    name: "PALMER'S Cocoa Butter Massage Lotion for Stretch Marks – With Shea Butter, Vitamin E, Collagen & Elastin – Pregnancy Belly & Body Cream",
    price: 1500,
    oldPrice: 2100,
    discount: 14,
    rating: 4.5,
    reviews: 12,
    image:
      "https://ke.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/13/8130623/1.jpg?4714",
    description:
      "Palmer’s Cocoa Butter Massage Lotion for Stretch Marks is a dermatologist-recommended moisturizer designed to improve skin elasticity, reduce stretch marks, and deeply hydrate dry, stretched skin.",
    category: "Skincare",
  },
  {
    id: 78,
    name: "L'Uodais L’UODAIS Wig Serum – Leave-In Hair Serum for Wigs & Human Hair – Nourishing, Softening & Anti-Frizz Formula (100ml)",
    price: 550,
    oldPrice: 1050,
    discount: 19,
    rating: 4.6,
    reviews: 24,
    image:
      "https://ke.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/10/1857523/1.jpg?2036",
    description:
      "Infused with rich vitamins and essential oils, it penetrates deeply into hair fibers to repair dryness, prevent tangling, and leave your wig feeling silky, manageable, and fresh all day.",
    category: "Skincare",
  },
  {
    id: 79,
    name: "Dove Body Love Essential Care Body Lotion – 250ml",
    price: 550,
    oldPrice: 1700,
    discount: 15,
    rating: 4.5,
    reviews: 14,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/53/3023603/1.jpg?6115",
    description:
      "Dove Body Love Essential Care Body Lotion is perfect for everyday hydration. Infused with nutrients and moisturizing agents, it provides essential nourishment to leave your skin soft, smooth, and healthy-looking.",
    category: "Skincare",
  },
  {
    id: 80,
    name: "Dove Body Love Light Care Body Lotion – 250ml",
    price: 550,
    oldPrice: 1900,
    discount: 13,
    rating: 4.7,
    reviews: 18,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/77/1123603/1.jpg?8095",
    description:
      "For those who prefer a lighter touch, Dove Body Love Light Care Body Lotion is the ideal choice. With a fast-absorbing formula, it provides hydration without weighing your skin down, making it perfect for hot or humid climates.",
    category: "Skincare",
  },
  {
    id: 81,
    name: "SPEED 600ml Protein Shaker Bottle – Leakproof, BPA-Free, Travel-Friendly Water Bottle for Gym, Fitness & Daily Hydration",
    price: 550,
    oldPrice: 1100,
    discount: 23,
    rating: 4.5,
    reviews: 20,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/74/5127523/1.jpg?2058",
    description:
      "Made from high-quality, BPA-free plastic, this bottle is safe, durable, and built to last. The secure leakproof flip lid and screw-on cap prevent spills, making it perfect for gym sessions, travel, or office use. Its ergonomic design and easy-grip body ensure comfort, while the mixing ball inside guarantees smooth, lump-free shakes every time.",
    category: "Skincare",
  },
  {
    id: 82,
    name: "Dr. Rashel DR RASHEL Anti-Aging & Moisture Sun Cream SPF 60++ – 60g",
    price: 540,
    oldPrice: 950,
    discount: 24,
    rating: 4.4,
    reviews: 16,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/97/4921603/1.jpg?8991",
    description:
      "Protect your skin with DR RASHEL Anti-Aging & Moisture Sun Cream SPF 60++. This advanced sunscreen provides high-level UVA and UVB protection to shield your skin from harmful sun exposure while preventing premature aging.",
    category: "Skincare",
  },
  {
    id: 83,
    name: "TCB Naturals TCB Natural Oils Triple Shine Spray",
    price: 600,
    oldPrice: 800,
    discount: 25,
    rating: 4.3,
    reviews: 14,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/81/8881603/1.jpg?6573",
    description:
      "Keep your hair looking vibrant and radiant with TCB Three Oil Sheen Spray. Formulated with a unique blend of natural oils, including coconut oil, olive oil, and argan oil, this spray provides intense shine and nourishment to dull, dry hair.",
    category: "Hair Care",
  },
  {
    id: 84,
    name: "Sayona High Quality 2000W Professional Hair Blow Dryer – Fast Drying, Hot & Cold Settings",
    price: 4000,
    oldPrice: 6000,
    discount: 22,
    rating: 4.5,
    reviews: 22,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/44/3917523/1.jpg?5349",
    description:
      "It features 2 speed settings and 3 heat modes, including a cool shot function to set your style. The lightweight and ergonomic design ensures comfort during use, while the detachable filter makes cleaning easy. Perfect for all hair types — from straight to curly and everything in between.",
    category: "Electronic",
  },
  {
    id: 85,
    name: "Ingram's Moisture Plus Aloe Vera & Vitamin E Triple Glycerine Cream – Intense Hydration for Soft, Glowing Skin",
    price: 1150,
    oldPrice: 1950,
    discount: 21,
    rating: 4.4,
    reviews: 18,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/47/4514603/1.jpg?9909",
    description:
      "Rejuvenate and pamper your skin with Moisture Plus Aloe Vera & Vitamin E Triple Glycerine Cream, a richly formulated moisturizer designed to provide deep hydration and nourishment. Infused with the soothing properties of Aloe Vera, the antioxidant benefits of Vitamin E, and the intense moisturizing power of Triple Glycerine, this cream helps to restore your skin’s natural softness and glow.",
    category: "Skincare",
  },
  {
    id: 86,
    name: "DR RASHEL Anti Aging SPF 60 UVA/UVB moisture sunscreen-pcs",
    price: 1900,
    oldPrice: 4550,
    discount: 15,
    rating: 4.7,
    reviews: 15,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/75/3573703/1.jpg?5087",
    description:
      "A powerful antioxidant complex to help protect skin from free radicals caused by UV rays while reserving its youthful look. Regular use every day can protect the skin from sun damage and keep the skin from getting premature aging, dark spots due to sunlight. Its lightweight formula can be absorbed quickly, is oil-free, non-comedogenic and will not clog pores.",
    category: "Skincare",
  },
  {
    id: 87,
    name: "Vaseline Gluta-Hya Dewy Radiance Serum-in-Lotion",
    price: 1350,
    oldPrice: 1600,
    discount: 16,
    rating: 4.6,
    reviews: 12,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/14/0793603/1.jpg?8723",
    description:
      "Transform your skincare routine with the Gluta-Hya Dewy Radiance Serum-in-Lotion, a powerful blend of GlutaGlow, Hyaluronic Acid, and Niacinamide. This luxurious, lightweight lotion delivers 10x more brightening power than Vitamin C, giving your skin an instant glow while deeply hydrating and nourishing it. Perfect for achieving a radiant, smooth, and even-toned complexion without any sticky residue.",
    category: "Skincare",
  },
  {
    id: 88,
    name: "TCB Naturals TCB Three Oil Sheen Spray - 450ml",
    price: 2800,
    oldPrice: 3200,
    discount: 13,
    rating: 4.8,
    reviews: 20,
    image:
      "https://ke.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/83/0031603/1.jpg?9341",
    description:
      "Keep your hair looking vibrant and radiant with TCB Three Oil Sheen Spray. Formulated with a unique blend of natural oils, including coconut oil, olive oil, and argan oil, this spray provides intense shine and nourishment to dull, dry hair. It works to condition and hydrate your strands while protecting against dryness and frizz. Perfect for all hair types, this lightweight spray delivers a glossy, salon-finish look without leaving any greasy residue. Use it as the final touch to enhance your hairstyle and keep your hair looking its best all day long.",
    category: "Hair Care",
  },
  {
    id: 89,
    name: "YARA Long Lasting Eau De Perfume – Unisex Fragrance (100ml)",
    price: 2200,
    oldPrice: 4600,
    discount: 15,
    rating: 4.7,
    reviews: 14,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/82/0357113/1.jpg?3223",
    description:
      "Experience the luxurious and captivating scent of Ya'ra Eau De Perfume, a premium imported fragrance designed for both men and women. This long-lasting oriental, floral, and woody blend offers a sensual and sophisticated aura, making it perfect for daily wear, special occasions, or romantic evenings. Encased in an elegant bottle, this perfume makes a perfect gift for fragrance lovers.",
    category: "Skincare",
  },
  {
    id: 90,
    name: "Papaya Body skin care natural face hand cream vitamin c pawpaw whiting lightening moisturizing brightening body lotion",
    price: 800,
    oldPrice: 2100,
    discount: 14,
    rating: 4.6,
    reviews: 16,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/96/5704603/1.jpg?1362",
    description:
      "Pamper your skin with our Natural Vitamin C & Pawpaw Whitening & Brightening Body Lotion, a powerful formula designed to moisturize, lighten, and brighten your skin naturally. Infused with Vitamin C, Pawpaw (Papaya), and natural antioxidants, this lotion targets dark spots, uneven skin tone, and dullness, leaving your skin looking luminous and radiant.",
    category: "Skincare",
  },
  {
    id: 91,
    name: "TCB Naturals No Base Cream Relaxer plus free Neutralizing Shampoo",
    price: 1100,
    oldPrice: 3000,
    discount: 13,
    rating: 4.8,
    reviews: 10,
    image:
      "https://ke.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/52/3075603/1.jpg?2741",
    description:
      "TCB Naturals Crème Hair Relaxer contains Naturals Oils, Protein and DNA to strengthen and protect hair, while effectively relaxing it.",
    category: "Hair Care",
  },
  {
    id: 92,
    name: "F and White 2-in-1 Shower Gel and Body Wash",
    price: 900,
    oldPrice: 1000,
    discount: 13,
    rating: 4.9,
    reviews: 18,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/03/6058523/1.jpg?2311",
    description:
      "Infused with moisturizing ingredients and brightening extracts, it helps maintain smooth, even-toned skin while removing dirt, oil, and impurities. Perfect for daily use by both men and women, the F & White 2-in-1 formula combines luxury skincare and convenience in one bottle.",
    category: "Hair Care",
  },
  {
    id: 93,
    name: "Drawer Store Big Size Expandable Drawer Cutlery Organizer – Adjustable Kitchen Utensil Tray",
    price: 1300,
    oldPrice: 2000,
    discount: 11,
    rating: 4.7,
    reviews: 12,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/24/1427523/1.jpg?1977",
    description:
      "Keep your kitchen neat, organized, and efficient with the Big Size Expandable Drawer Cutlery Organizer. Designed with adjustable compartments, this premium-quality tray expands to fit different drawer sizes, providing maximum storage space for all your cutlery and utensils.",
    category: "Home & Kitchen",
  },
  {
    id: 94,
    name: "Dove Body Love Restoring Care Body Lotion – 250ml",
    price: 540,
    oldPrice: 670,
    discount: 12,
    rating: 4.6,
    reviews: 14,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/38/0223603/1.jpg?0554",
    description:
      "Restore your skin’s natural moisture with Dove Body Love Restoring Care, enriched with coconut oil and almond milk. This nourishing lotion penetrates deep to hydrate and revitalize dry skin, leaving it glowing and smooth.",
    category: "Skincare",
  },

  {
    id: 96,
    name: "Farmasi Dr. C. Tuna Calendula Oil Face Cream – 50ml",
    price: 700,
    oldPrice: 900,
    discount: 22,
    rating: 4.5,
    reviews: 18,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/26/0801603/1.jpg?9653",
    description:
      "Experience the soothing and hydrating benefits of Dr. C. Tuna Calendula Oil Face Cream. Infused with natural calendula oil, this gentle formula provides intense moisture and nourishment to your skin. Ideal for dry and sensitive skin, it helps restore the skin's natural barrier, reduces redness, and calms irritation. Its lightweight, non-greasy texture absorbs quickly, leaving your skin feeling soft, smooth, and refreshed. Perfect for daily use, this face cream delivers long-lasting hydration while promoting a healthy, radiant complexion.",
    category: "Bath & Body",
  },
  {
    id: 97,
    name: "Cronier professional 2-in-1 Ceramic Flat Iron Hair Straightener",
    price: 1500,
    oldPrice: 1850,
    discount: 17,
    rating: 4.6,
    reviews: 16,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/42/3427523/1.jpg?2008",
    description:
      "Achieve salon-quality styling at home with the Cronier Professional 2-in-1 Ceramic Flat Iron Hair Straightener. Designed with advanced ceramic heating technology, it heats up quickly and evenly to deliver smooth, frizz-free results while protecting your hair from heat damage.",
    category: "Electronics",
  },
  {
    id: 98,
    name: "IREV Retinol Facial Mask – Anti-Aging, Brightening and Hydrating Sheet Mask Single Pack -With Retinol, Collagen & Hyaluronic Acid - For All Skin Types",
    price: 650,
    oldPrice: 1200,
    discount: 21,
    rating: 4.4,
    reviews: 14,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/97/4793523/1.jpg?2127",
    description:
      "Pamper your skin with the IREV Retinol Facial Mask, a powerful treatment that combines Retinol, Collagen, and Hyaluronic Acid to fight signs of aging, brighten dull skin, and provide intense hydration.",
    category: "Skincare",
  },
  {
    id: 99,
    name: "Lanolin Vitamin E Moisturising Cream – Deep Hydration, Soothing and Anti-Aging Face & Body Cream for All Skin Types",
    price: 700,
    oldPrice: 1350,
    discount: 19,
    rating: 4.7,
    reviews: 12,
    image:
      "https://ke.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/64/7830523/1.jpg?3134",
    description:
      "Lanolin Vitamin E Moisturising Cream is a rich, nourishing daily cream designed to hydrate, protect, and rejuvenate your skin. Infused with pure Lanolin (a natural emollient derived from wool wax) and Vitamin E, this cream creates a protective barrier that locks in moisture, soothes irritation, and supports skin elasticity.",
    category: "Skincare",
  },
  {
    id: 100,
    name: "Coffee Shower Gel 2-in-1 Scrub – Exfoliating & Moisturizing Body Wash (1000ml)",
    price: 700,
    oldPrice: 1500,
    discount: 18,
    rating: 4.6,
    reviews: 22,
    image:
      "https://ke.jumia.is/unsafe/fit-in/680x680/filters:fill(white)/product/37/5158523/1.jpg?2706",
    description:
      "Awaken your senses and energize your skin with the Coffee Shower Gel 2-in-1 Scrub — the perfect blend of cleansing and exfoliation in one luxurious formula. Enriched with natural coffee extracts and gentle exfoliating beads, this body wash removes dead skin cells, unclogs pores, and leaves your skin irresistibly smooth and glowing.",
    category: "Bath & Body",
  },
];
let cart = [];
let selectedCategory = "All";
let selectedProduct = null;
let editingProduct = null;
let showAdmin = false;
const ADMIN_PASSWORD = "theeoval2025";
let isAdminAuthenticated = false;

function init() {
  renderCategories();
  renderProducts();
  setupEventListeners();
  loadCart();
  checkAdminSession();
}

// 🔐 Check if admin is already logged in
function checkAdminSession() {
  const session = sessionStorage.getItem("theeovalAdminAuth");
  if (session === "authenticated") {
    isAdminAuthenticated = true;
  }
}

// 🔐 Admin login function
function adminLogin() {
  if (isAdminAuthenticated) {
    toggleAdminPanel();
    return;
  }

  const password = prompt("🔒 Enter Admin Password:");

  if (password === null) {
    return;
  }

  if (password === ADMIN_PASSWORD) {
    isAdminAuthenticated = true;
    sessionStorage.setItem("theeovalAdminAuth", "authenticated");
    showNotification("✅ Admin access granted!");
    toggleAdminPanel();
  } else {
    alert("❌ Incorrect password!");
  }
}

// 🔐 Admin logout function
function adminLogout() {
  if (confirm("Are you sure you want to logout from admin panel?")) {
    isAdminAuthenticated = false;
    sessionStorage.removeItem("theeovalAdminAuth");
    showAdmin = false;
    document.getElementById("storeView").style.display = "block";
    document.getElementById("adminPanel").classList.remove("active");
    document.getElementById("categoriesBar").style.display = "block";
    document.getElementById("adminToggle").textContent = "Manage Products";
    showNotification("👋 Logged out successfully!");
  }
}

// 🔐 Toggle admin panel with authentication
function toggleAdminPanel() {
  showAdmin = !showAdmin;
  document.getElementById("storeView").style.display = showAdmin
    ? "none"
    : "block";
  document.getElementById("adminPanel").classList.toggle("active", showAdmin);
  document.getElementById("categoriesBar").style.display = showAdmin
    ? "none"
    : "block";
  document.getElementById("adminToggle").textContent = showAdmin
    ? "Back to Store"
    : "Manage Products";

  if (showAdmin) {
    renderAdminProducts();
  }
}

function renderCategories() {
  const cats = new Set(["All"]);
  products.forEach((p) => cats.add(p.category));
  const html = Array.from(cats)
    .map(
      (c) =>
        `<button class="category-btn ${c === selectedCategory ? "active" : ""}" data-category="${c}">${c}</button>`,
    )
    .join("");
  document.getElementById("categoriesContent").innerHTML = html;
}

function getFilteredProducts() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  return products.filter((p) => {
    const matchCategory =
      selectedCategory === "All" || p.category === selectedCategory;
    const matchSearch =
      !search ||
      p.name.toLowerCase().includes(search) ||
      p.description.toLowerCase().includes(search);
    return matchCategory && matchSearch;
  });
}

function renderProducts() {
  const filtered = getFilteredProducts();
  document.getElementById("categoryTitle").textContent =
    selectedCategory === "All" ? "All Products" : selectedCategory;
  document.getElementById("productCount").textContent =
    `${filtered.length} products found`;

  const html = filtered
    .map(
      (p) => `
      <div class="product-card">
        <div class="product-image-container" onclick="showProductDetail(${p.id})">
          <img src="${p.image}" alt="${p.name}" class="product-image">
          ${p.discount ? `<span class="discount-badge">-${p.discount}%</span>` : ""}
        </div>
        <div class="product-info">
          <h3 class="product-name" onclick="showProductDetail(${p.id})">${p.name}</h3>
          <div class="product-rating">
            <span>${"⭐".repeat(Math.round(p.rating))}${"☆".repeat(5 - Math.round(p.rating))}</span>
            <span class="rating-count">(${p.reviews})</span>
          </div>
          <div class="product-price">
            <span class="current-price">KSh ${p.price.toLocaleString()}</span>
            ${p.oldPrice ? `<span class="old-price">KSh ${p.oldPrice.toLocaleString()}</span>` : ""}
          </div>
          <button class="add-to-cart-btn" onclick="addToCart(${p.id}, event)">
            🛒 Add to Cart
          </button>
        </div>
      </div>
    `,
    )
    .join("");

  document.getElementById("productsGrid").innerHTML =
    html ||
    '<div style="text-align: center; padding: 3rem; color: #6b7280;">No products found</div>';
}

function showProductDetail(id) {
  selectedProduct = products.find((p) => p.id === id);
  if (!selectedProduct) return;

  document.getElementById("modalProductName").textContent =
    selectedProduct.name;
  document.getElementById("modalProductImage").src = selectedProduct.image;
  document.getElementById("modalProductCategory").textContent =
    selectedProduct.category;
  document.getElementById("modalProductRating").innerHTML = `
    <div class="product-rating">
      <span>${"⭐".repeat(Math.round(selectedProduct.rating))}${"☆".repeat(5 - Math.round(selectedProduct.rating))}</span>
      <span class="rating-count">(${selectedProduct.reviews} reviews)</span>
    </div>
  `;
  document.getElementById("modalProductPrice").innerHTML = `
    <div class="product-price">
      <span class="current-price">KSh ${selectedProduct.price.toLocaleString()}</span>
      ${selectedProduct.oldPrice ? `<span class="old-price">KSh ${selectedProduct.oldPrice.toLocaleString()}</span>` : ""}
    </div>
  `;
  document.getElementById("modalProductDescription").textContent =
    selectedProduct.description;

  document.getElementById("productModal").classList.add("active");
}

function addToCart(id, event) {
  if (event) event.stopPropagation();

  const product = products.find((p) => p.id === id);
  if (!product) return;

  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  updateCartBadge();
  showNotification("✅ Added to cart!");
}

function updateCartBadge() {
  const badge = document.getElementById("cartBadge");
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (count > 0) {
    badge.textContent = count;
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
}

function renderCart() {
  const itemsContainer = document.getElementById("cartItems");
  const footer = document.getElementById("cartFooter");

  if (cart.length === 0) {
    itemsContainer.innerHTML = `
      <div class="empty-cart">
        <div class="empty-cart-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Add some products to get started!</p>
      </div>
    `;
    footer.classList.add("hidden");
    document.getElementById("cartItemCount").textContent = "0";
    return;
  }

  const html = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">KSh ${item.price.toLocaleString()}</div>
          <div class="quantity-controls">
            <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
            <span>${item.quantity}</span>
            <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">🗑️ Remove</button>
          </div>
        </div>
        <div class="cart-item-total">
          KSh ${(item.price * item.quantity).toLocaleString()}
        </div>
      </div>
    `,
    )
    .join("");

  itemsContainer.innerHTML = html;

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("cartTotalAmount").textContent =
    `KSh ${total.toLocaleString()}`;
  document.getElementById("cartItemCount").textContent = cart.length;
  footer.classList.remove("hidden");
}

function updateQuantity(id, delta) {
  const item = cart.find((c) => c.id === id);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(id);
  } else {
    saveCart();
    renderCart();
    updateCartBadge();
  }
}

function removeFromCart(id) {
  cart = cart.filter((c) => c.id !== id);
  saveCart();
  renderCart();
  updateCartBadge();
}

function orderOnWhatsApp() {
  const itemsList = cart
    .map((item, index) => {
      const subtotal = item.price * item.quantity;
      return `${index + 1}. *${item.name}*
   Quantity: ${item.quantity}
   Price: KSh ${item.price.toLocaleString()} each
   Subtotal: KSh ${subtotal.toLocaleString()}`;
    })
    .join("\n\n");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const fullMessage = `🛍️ *New Order from TheeOval Store*

*Order Details:*
━━━━━━━━━━━━━━━

${itemsList}

━━━━━━━━━━━━━━━

*TOTAL: KSh ${total.toLocaleString()}*

📍 Please provide your delivery address to complete the order.`;

  const whatsappNumber = "254720636841";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(fullMessage)}`;

  window.open(whatsappUrl, "_blank");
}

function saveCart() {
  localStorage.setItem("theeovalCart", JSON.stringify(cart));
}

function loadCart() {
  const saved = localStorage.getItem("theeovalCart");
  if (saved) {
    cart = JSON.parse(saved);
    updateCartBadge();
  }
}

function showNotification(message) {
  const notification = document.createElement("div");
  notification.textContent = message;
  notification.style.cssText =
    "position: fixed; top: 80px; right: 20px; background: #22c55e; color: white; padding: 1rem 1.5rem; border-radius: 8px; z-index: 1000; box-shadow: 0 4px 6px rgba(0,0,0,0.1);";
  document.body.appendChild(notification);
  setTimeout(() => notification.remove(), 2000);
}

function renderAdminProducts() {
  const html = products
    .map(
      (p) => `
      <tr>
        <td>
          <div style="display: flex; align-items: center;">
            <img src="${p.image}" class="product-thumb">
            <span>${p.name}</span>
          </div>
        </td>
        <td>${p.category}</td>
        <td>KSh ${p.price.toLocaleString()}</td>
        <td>
          <div class="action-btns">
            <button class="icon-btn" onclick="editProduct(${p.id})" title="Edit">✏️</button>
            <button class="icon-btn" onclick="deleteProduct(${p.id})" title="Delete">🗑️</button>
          </div>
        </td>
      </tr>
    `,
    )
    .join("");
  document.getElementById("adminProductsList").innerHTML = html;
}

function editProduct(id) {
  editingProduct = products.find((p) => p.id === id);
  if (!editingProduct) return;

  document.getElementById("formTitle").textContent = "Edit Product";
  document.getElementById("editName").value = editingProduct.name;
  document.getElementById("editPrice").value = editingProduct.price;
  document.getElementById("editOldPrice").value = editingProduct.oldPrice || "";
  document.getElementById("editImage").value = editingProduct.image;
  document.getElementById("editDescription").value = editingProduct.description;

  populateCategorySelect();
  document.getElementById("editCategory").value = editingProduct.category;

  document.getElementById("editForm").classList.remove("hidden");
}

function addNewProduct() {
  editingProduct = null;
  document.getElementById("formTitle").textContent = "Add New Product";
  document.getElementById("editName").value = "";
  document.getElementById("editPrice").value = "";
  document.getElementById("editOldPrice").value = "";
  document.getElementById("editImage").value = "";
  document.getElementById("editDescription").value = "";

  populateCategorySelect();
  document.getElementById("editForm").classList.remove("hidden");
}

function populateCategorySelect() {
  const cats = new Set();
  products.forEach((p) => cats.add(p.category));
  const html = Array.from(cats)
    .map((c) => `<option value="${c}">${c}</option>`)
    .join("");
  document.getElementById("editCategory").innerHTML = html;
}

function saveProduct() {
  const name = document.getElementById("editName").value.trim();
  const price = parseFloat(document.getElementById("editPrice").value);
  const oldPrice =
    parseFloat(document.getElementById("editOldPrice").value) || null;
  const category = document.getElementById("editCategory").value;
  const image = document.getElementById("editImage").value.trim();
  const description = document.getElementById("editDescription").value.trim();

  if (!name || !price || !category || !image) {
    alert("Please fill in all required fields");
    return;
  }

  if (editingProduct) {
    Object.assign(editingProduct, {
      name,
      price,
      oldPrice,
      category,
      image,
      description,
      discount: oldPrice ? Math.round((1 - price / oldPrice) * 100) : 0,
    });
  } else {
    const newId = Math.max(...products.map((p) => p.id), 0) + 1;
    products.push({
      id: newId,
      name,
      price,
      oldPrice,
      discount: oldPrice ? Math.round((1 - price / oldPrice) * 100) : 0,
      rating: 0,
      reviews: 0,
      image,
      description,
      category,
    });
  }

  document.getElementById("editForm").classList.add("hidden");
  renderCategories();
  renderProducts();
  renderAdminProducts();
  showNotification("✅ Product saved successfully!");
}

function deleteProduct(id) {
  if (!confirm("Are you sure you want to delete this product?")) return;

  products = products.filter((p) => p.id !== id);
  cart = cart.filter((c) => c.id !== id);

  saveCart();
  updateCartBadge();
  renderCategories();
  renderProducts();
  renderAdminProducts();
  showNotification("🗑️ Product deleted!");
}

function setupEventListeners() {
  document
    .getElementById("searchInput")
    .addEventListener("input", renderProducts);

  document
    .getElementById("categoriesContent")
    .addEventListener("click", (e) => {
      if (e.target.classList.contains("category-btn")) {
        selectedCategory = e.target.dataset.category;
        renderCategories();
        renderProducts();
      }
    });

  document.getElementById("cartBtn").addEventListener("click", () => {
    renderCart();
    document.getElementById("cartModal").classList.add("active");
  });

  document.getElementById("closeCartModal").addEventListener("click", () => {
    document.getElementById("cartModal").classList.remove("active");
  });

  document.getElementById("closeProductModal").addEventListener("click", () => {
    document.getElementById("productModal").classList.remove("active");
  });

  document.getElementById("modalAddToCart").addEventListener("click", () => {
    if (selectedProduct) {
      addToCart(selectedProduct.id);
      document.getElementById("productModal").classList.remove("active");
    }
  });

  document.getElementById("adminToggle").addEventListener("click", () => {
    adminLogin();
  });

  document
    .getElementById("addProductBtn")
    .addEventListener("click", addNewProduct);
  document
    .getElementById("saveProductBtn")
    .addEventListener("click", saveProduct);
  document.getElementById("cancelEditBtn").addEventListener("click", () => {
    document.getElementById("editForm").classList.add("hidden");
  });

  document
    .getElementById("orderWhatsAppBtn")
    .addEventListener("click", orderOnWhatsApp);

  document.querySelectorAll(".modal").forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("active");
      }
    });
  });

  const logoutBtn = document.getElementById("adminLogoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", adminLogout);
  }
}

init();
