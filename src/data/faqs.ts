export interface FAQItem {
  question: string;
  answer: string;
}

export const siteFAQs: Record<string, FAQItem[]> = {
  homepage: [
    {
      question: "Where is Saravana Store located in Jaggampeta?",
      answer:
        "Saravana Store (Saravan Mobiles & Electronics) is situated on Main Road, near the HP Petrol Bunk, Satyaveni Peta, Jaggampeta, Andhra Pradesh 533435.",
    },
    {
      question: "What products are available at Saravana Store Jaggampeta?",
      answer:
        "We offer 5G smartphones, solid teakwood and wooden furniture, washing machines, refrigerators, split inverter air conditioners, 4K Smart LED TVs, kitchen appliances, BLDC fans, water heaters, sound systems, voltage stabilizers, lighting, and power inverters.",
    },
    {
      question: "Can I enquire about product availability and price through WhatsApp?",
      answer:
        "Yes! Every product in our online catalogue has a direct WhatsApp enquiry button. You can contact our store team instantly to verify stock, colors, storage options, and the best available showroom price.",
    },
    {
      question: "Does Saravana Store sell original smartphones with manufacturer warranty?",
      answer:
        "Yes, all smartphones from Apple, Samsung, OnePlus, Vivo, Oppo, Realme, Xiaomi, and Google sold at our showroom are 100% genuine with official brand warranties valid across authorized service centers.",
    },
    {
      question: "What are the store opening hours?",
      answer:
        "Our showroom is open every day from Monday to Sunday, 9:30 AM to 9:30 PM.",
    },
    {
      question: "Do you serve customers from Peddapuram and nearby mandals?",
      answer:
        "Yes, customers from Jaggampeta, Peddapuram, Kirlampudi, Gandepalli, Gokavaram, and the wider Kakinada district regularly visit our showroom for mobile, furniture, and home appliance purchases.",
    },
  ],

  mobiles: [
    {
      question: "Which mobile phone brands are available at Saravana Store in Jaggampeta?",
      answer:
        "We stock major mobile brands including Apple (iPhone), Samsung Galaxy, OnePlus, Vivo, Oppo, Realme, Xiaomi (Redmi/Poco), and Google Pixel.",
    },
    {
      question: "Can I enquire about 5G smartphones and storage variants before visiting?",
      answer:
        "Yes, you can message us directly on WhatsApp to check availability for 128GB, 256GB, and 512GB variants as well as specific color editions.",
    },
    {
      question: "Is official manufacturer warranty provided on all phones?",
      answer:
        "Yes, every mobile phone is brand new, sealed, and covered under official manufacturer warranty.",
    },
    {
      question: "Are mobile accessories available at the store?",
      answer:
        "Yes, we provide original fast chargers, cables, tempered glass protectors, back covers, power banks, and Bluetooth earphones.",
    },
  ],

  furniture: [
    {
      question: "What types of furniture are available at Saravana Store Jaggampeta?",
      answer:
        "Our collection includes solid teakwood cots, diwan cots, luxury sofa sets, wooden wardrobes, dressing tables, dining tables, and comfortable bedroom furnishings.",
    },
    {
      question: "Can customers check furniture dimensions and wood quality?",
      answer:
        "Yes. You can visit our showroom to inspect the solid wood construction and finish, or enquire on WhatsApp for exact cot dimensions and mattress specifications.",
    },
    {
      question: "Are teakwood beds and cots durable for long-term use?",
      answer:
        "Yes, our teak cots and solid wood furniture are crafted with high durability and premium polishing designed to last for decades in Andhra climate conditions.",
    },
  ],

  "washing-machines": [
    {
      question: "What types of washing machines are available at Saravana Store?",
      answer:
        "We offer fully automatic front-load washing machines, fully automatic top-load machines, and semi-automatic twin-tub machines from leading brands.",
    },
    {
      question: "Which brands of washing machines do you carry?",
      answer:
        "We stock popular models from LG, Samsung, Whirlpool, IFB, Bosch, and Godrej.",
    },
    {
      question: "How can I compare washing machine prices and capacities?",
      answer:
        "You can explore models on our website ranging from 6.5 kg to 10 kg and click 'Enquire on WhatsApp' for current showroom pricing and offers.",
    },
  ],

  refrigerators: [
    {
      question: "What types of refrigerators are available in the Jaggampeta showroom?",
      answer:
        "We feature single-door direct-cool refrigerators, double-door frost-free refrigerators, and energy-saving digital inverter models.",
    },
    {
      question: "Which refrigerator brands are available?",
      answer:
        "We carry energy-efficient refrigerators from Samsung, LG, Whirlpool, Haier, and Godrej.",
    },
    {
      question: "Are 3-star, 4-star, and 5-star energy-rated refrigerators available?",
      answer:
        "Yes, we stock models with multiple BEE star ratings to help you choose the best electricity-saving option for your family.",
    },
  ],

  "air-conditioners": [
    {
      question: "Are split inverter ACs available at Saravana Store?",
      answer:
        "Yes, we stock 1.0 Ton, 1.5 Ton, and 2.0 Ton split inverter air conditioners with 3-star and 5-star energy ratings.",
    },
    {
      question: "Which AC brands do you provide?",
      answer:
        "We offer air conditioners from Voltas, Daikin, LG, Blue Star, Panasonic, and Lloyd.",
    },
    {
      question: "Can I enquire about copper condenser and warranty details?",
      answer:
        "Yes, all our AC models feature 100% copper condenser coils with official compressor warranty. Enquire via WhatsApp for exact model specifications.",
    },
  ],

  "led-tvs": [
    {
      question: "What screen sizes of Smart LED TVs are available?",
      answer:
        "We display 32-inch HD, 43-inch 4K UHD, 50-inch, 55-inch, and 65-inch 4K Google TVs and Smart LED TVs.",
    },
    {
      question: "Which TV brands are featured at the store?",
      answer:
        "We carry Smart TVs from Sony, Samsung, LG, TCL, Mi/Xiaomi, and OnePlus.",
    },
    {
      question: "Do your smart TVs support Netflix, YouTube, and OTT apps?",
      answer:
        "Yes, our Google TVs and Android-powered smart TVs support all popular streaming platforms with built-in Wi-Fi and Bluetooth connectivity.",
    },
  ],

  "small-home-appliances": [
    {
      question: "What kitchen appliances are available at Saravana Store?",
      answer:
        "We offer high-wattage mixer grinders, wet grinders, induction cooktops, gas stoves, electric rice cookers, and sandwich makers.",
    },
    {
      question: "Which kitchen appliance brands do you stock?",
      answer:
        "We carry trusted brands including Preethi, Prestige, Butterfly, Philips, and Bajaj.",
    },
  ],

  fans: [
    {
      question: "Do you have energy-saving BLDC ceiling fans in stock?",
      answer:
        "Yes, we have energy-saving BLDC ceiling fans with remote controls, as well as high-speed regular ceiling fans, pedestal fans, and table fans from Crompton, Havells, Atomberg, and Usha.",
    },
  ],

  "water-heaters": [
    {
      question: "What water heaters and geysers are available?",
      answer:
        "We offer instant water heaters (3L) and storage geysers (10L, 15L, 25L) with 5-star energy ratings and glass-lined corrosion-resistant tanks from AO Smith, Racold, Crompton, and Bajaj.",
    },
  ],

  "audio-systems": [
    {
      question: "What audio and sound systems can I buy in Jaggampeta?",
      answer:
        "We stock Dolby Audio soundbars, wireless party tower speakers with mic support, and multi-channel home theaters from Sony, JBL, and boAt.",
    },
  ],

  "voltage-stabilizers": [
    {
      question: "Are voltage stabilizers available for ACs, refrigerators, and TVs?",
      answer:
        "Yes, we provide automatic digital voltage stabilizers from V-Guard designed for ACs up to 1.5T/2T, double-door refrigerators, and main-line power fluctuations.",
    },
  ],

  "electrical-appliances": [
    {
      question: "What electrical home appliances are available?",
      answer:
        "We offer dry irons, steam irons, immersion rods, room heaters, and essential home electrical appliances.",
    },
  ],

  lighting: [
    {
      question: "What lighting products are available?",
      answer:
        "We provide LED panel lights, batten tubes, ceiling downlights, smart bulbs, and emergency rechargeable lights from Philips, Havells, and Syska.",
    },
  ],

  "inverter-battery": [
    {
      question: "Are home inverters and tubular batteries available at Saravana Store?",
      answer:
        "Yes, we assist customers with pure sine wave home UPS inverters and heavy-duty tubular batteries for power backup during power cuts. Contact us on WhatsApp for recommended inverter capacities.",
    },
  ],
};
