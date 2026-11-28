export const storeConfig = {
  name: "Saravana Store",
  legalName: "Saravan Mobiles & Store",
  alternateName: "Saravan Mobiles",
  description:
    "Explore 5G smartphones, solid wood furniture, washing machines, refrigerators, air conditioners, and home electronics at Saravana Store in Jaggampeta, Andhra Pradesh.",

  contact: {
    phone: "+91 91331 17272",
    displayPhone: "+91 91331 17272",
    email: "saravanmobiles@gmail.com",
    address: "Main Road, Near HP Petrol Bunk, Satyaveni Peta, Jaggampeta, Andhra Pradesh 533435, India",
    streetAddress: "Main Road, Near HP Petrol Bunk, Satyaveni Peta",
    addressLocality: "Jaggampeta",
    addressRegion: "Andhra Pradesh",
    postalCode: "533435",
    addressCountry: "IN",
    workingHours: "Open Monday - Sunday: 9:30 AM - 9:30 PM",
    openingHoursSpecification: [
      {
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:30",
        closes: "21:30",
      },
    ],
    geo: {
      latitude: "17.1738",
      longitude: "82.0543",
    },
  },

  whatsapp: {
    // Country code + number, digits only. Example: 919876543210
    number: "919133117272",
    defaultMessage:
      "Hello! I visited your website and would like to enquire about products at your Jaggampeta showroom.",
  },

  locations: [
    {
      id: "jaggampeta-main-showroom",
      name: "Saravana Store (Saravan Mobiles & Electronics)",
      description:
        "5G Smartphones, Teak Wood Furniture, Smart TVs & Major Home Appliances Showroom in Jaggampeta",
      address:
        "Main Road, Near HP Petrol Bunk, Satyaveni Peta, Jaggampeta, Andhra Pradesh 533435",
      phone: "+91 91331 17272",
      timing: "Open Daily: 9:30 AM - 9:30 PM",
      mapsUrl:
        "https://maps.google.com/?q=Saravan+Mobiles+Near+HP+Petrol+Bunk+Jaggampeta+Andhra+Pradesh+533435",
    },
  ],

  currency: {
    code: "INR",
    symbol: "₹",
    locale: "en-IN",
  },

  socialLinks: {
    instagram: "",
    whatsappChannel: "",
    facebook: "",
    youtube: "",
  },

  website: {
    name: "Saravana Store",
    url: "https://saravanmoblies.in",
  },
} as const;
