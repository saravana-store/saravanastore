export const storeConfig = {
  name: "Saravana Store",
  description:
    "Explore our collection of mobiles, furniture and home appliances.",

  contact: {
    phone: "+91 91331 17272",
    email: "saravanmobiles@gmail.com",
    address: "Saravan Mobiles & Store, Main Road, Tamil Nadu, India",
    workingHours: "Open Monday - Sunday: 9:30 AM - 9:30 PM",
  },

  whatsapp: {
    // Country code + number, digits only. Example: 919876543210
    number: "919133117272",
    defaultMessage:
      "Hello! I visited your website and would like to know more about your products.",
  },

  
  locations: [
    {
      id: "mobile-store",
      name: "Saravan Mobiles Flagship",
      description: "Latest 5G smartphones, tablets & genuine accessories",
      address: "Shop #12, Commercial Complex, Main Road, Tamil Nadu",
      phone: "+91 91331 17272",
      timing: "Open Daily: 9:30 AM - 9:30 PM",
      mapsUrl: "https://maps.google.com/?q=Saravana+Store+Mobiles",
    },
    {
      id: "furniture-store",
      name: "Saravan Furniture & Living",
      description: "Solid teak cots, diwan beds, sofas & home wardrobes",
      address: "Saravan Plaza, Furniture Avenue, Tamil Nadu",
      phone: "+91 91331 17272",
      timing: "Open Daily: 9:30 AM - 9:30 PM",
      mapsUrl: "https://maps.google.com/?q=Saravana+Store+Furniture",
    },
    {
      id: "electronics-store",
      name: "Saravan Electronics & Appliances",
      description: "Smart TVs, Inverter ACs, Washing Machines & Fridges",
      address: "Electronic Hub, Opp. Town Hall, Tamil Nadu",
      phone: "+91 91331 17272",
      timing: "Open Daily: 9:30 AM - 9:30 PM",
      mapsUrl: "https://maps.google.com/?q=Saravana+Store+Appliances",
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
    url: "",
  },
} as const;