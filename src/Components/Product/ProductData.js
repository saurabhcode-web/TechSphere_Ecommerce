
const ProductData = [
  {
    id: 1,
    name: "MacBook Air M3",
    brand: "Apple",
    category: "Laptops",
    price: 89999,
    originalPrice: 99999,
    currency: "INR",
    discount: 10,

    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800",
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800"
    ],

    description:
      "Apple MacBook Air M3 delivers powerful performance with a lightweight design. Perfect for development, productivity and everyday tasks.",

    rating: 4.8,
    reviewCount: 245,
    stock: 12,
    warranty: "1 Year",

    specifications: {
      processor: "Apple M3 Chip",
      ram: "8GB",
      storage: "256GB SSD",
      display: "13.6-inch Liquid Retina",
      graphics: "Integrated Apple GPU",
      operatingSystem: "macOS",
      battery: "Up to 18 Hours",
      weight: "1.24 kg",
      color: "Midnight"
    },

    features: [
      "Powerful Apple M3 Chip",
      "Lightweight and portable design",
      "High-resolution Retina display",
      "Long battery life"
    ],

    delivery: {
      estimatedDays: "3-5 Days",
      delivaryFee: 0,
      returnPolicy: "7 Days Return"
    },

    tags: ["Laptop", "Apple", "MacBook", "M3"]
  },

  {
    id: 2,
    name: "iPhone 15",
    brand: "Apple",
    category: "Mobiles",
    price: 59999,
    originalPrice: 69999,
    currency: "INR",
    discount: 14,

    images: [
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800",
      "https://images.unsplash.com/photo-1592286927505-1def25115558?w=800"
    ],

    description:
      "Apple iPhone 15 features a powerful camera system, smooth performance and a vibrant display for everyday use.",

    rating: 4.7,
    reviewCount: 320,
    stock: 8,
    warranty: "1 Year",

    specifications: {
      processor: "A16 Bionic",
      ram: "6GB",
      storage: "128GB",
      display: "6.1-inch Super Retina XDR",
      camera: "48MP Main Camera",
      frontCamera: "12MP",
      battery: "All-day Battery",
      operatingSystem: "iOS",
      connectivity: "5G",
      color: "Black"
    },

    features: [
      "48MP advanced camera",
      "Dynamic Island",
      "5G connectivity",
      "Super Retina XDR display"
    ],

    delivery: {
      estimatedDays: "2-4 Days",
      delivaryFee: 0,
      returnPolicy: "7 Days Return"
    },

    tags: ["iPhone", "Apple", "Smartphone", "5G"]
  },

  {
    id: 3,
    name: "Sony WH-1000XM5",
    brand: "Sony",
    category: "Headphones",
    price: 24999,
    originalPrice: 29999,
    currency: "INR",
    discount: 17,

    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800"
    ],

    description:
      "Sony WH-1000XM5 wireless headphones offer immersive sound, noise cancellation and comfortable listening.",

    rating: 4.9,
    reviewCount: 185,
    stock: 15,
    warranty: "1 Year",

    specifications: {
      type: "Over-Ear Wireless",
      connectivity: "Bluetooth 5.2",
      battery: "Up to 30 Hours",
      charging: "USB Type-C",
      noiseCancellation: "Active Noise Cancellation",
      microphone: "Built-in Microphone",
      frequencyResponse: "4Hz - 40,000Hz",
      weight: "250g",
      color: "Black"
    },

    features: [
      "Advanced noise cancellation",
      "Premium sound quality",
      "30-hour battery life",
      "Comfortable lightweight design"
    ],

    delivery: {
      estimatedDays: "2-5 Days",
      delivaryFee: 0,
      returnPolicy: "7 Days Return"
    },

    tags: ["Sony", "Headphones", "Wireless", "Audio"]
  },

  {
    id: 4,
    name: "Logitech MX Keys",
    brand: "Logitech",
    category: "Keyboards",
    price: 8999,
    originalPrice: 10999,
    currency: "INR",
    discount: 18,

    images: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800",
      "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800",
      "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800"
    ],

    description:
      "Logitech MX Keys is a premium wireless keyboard designed for comfortable typing and productivity.",

    rating: 4.6,
    reviewCount: 140,
    stock: 20,
    warranty: "1 Year",

    specifications: {
      type: "Wireless Keyboard",
      connectivity: "Bluetooth and USB Receiver",
      battery: "Rechargeable Battery",
      charging: "USB Type-C",
      layout: "Full Size",
      compatibility: "Windows, macOS, Linux",
      backlight: "Smart Backlighting",
      color: "Graphite"
    },

    features: [
      "Comfortable key design",
      "Smart backlighting",
      "Multi-device connectivity",
      "Rechargeable battery"
    ],

    delivery: {
      estimatedDays: "3-5 Days",
      delivaryFee: 0,
      returnPolicy: "7 Days Return"
    },

    tags: ["Logitech", "Keyboard", "Wireless", "Office"]
  },

  {
    id: 5,
    name: "Samsung Galaxy Watch 6",
    brand: "Samsung",
    category: "Smartwatches",
    price: 15999,
    originalPrice: 19999,
    currency: "INR",
    discount: 20,

    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
      "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800",
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800"
    ],

    description:
      "Samsung Galaxy Watch 6 combines a modern design with smart connectivity and useful everyday features.",

    rating: 4.5,
    reviewCount: 210,
    stock: 10,
    warranty: "1 Year",

    specifications: {
      display: "1.5-inch Super AMOLED",
      connectivity: "Bluetooth",
      operatingSystem: "Wear OS",
      compatibility: "Android",
      battery: "Up to 40 Hours",
      waterResistance: "5ATM",
      sensors: "Heart Rate and Motion Sensors",
      material: "Aluminium",
      color: "Graphite"
    },

    features: [
      "Bright AMOLED display",
      "Smart notifications",
      "Fitness tracking features",
      "Modern lightweight design"
    ],

    delivery: {
      estimatedDays: "2-4 Days",
      delivaryFee: 0,
      returnPolicy: "7 Days Return"
    },

    tags: ["Samsung", "Smartwatch", "Wearable", "Fitness"]
  },
  {
    id: 6,
    name: "Samsung Galaxy S24",
    brand: "Samsung",
    category: "Mobiles",
    price: 64999,
    originalPrice: 74999,
    currency: "INR",
    discount: 13,
  
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800",
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800",
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800"
    ],
  
    description:
      "Samsung Galaxy S24 offers a premium smartphone experience with a powerful processor, advanced camera system and stunning display.",
  
    rating: 4.7,
    reviewCount: 320,
    stock: 15,
    warranty: "1 Year",
  
    specifications: {
      display: "6.2-inch Dynamic AMOLED 2X",
      processor: "Exynos 2400",
      connectivity: "5G",
      operatingSystem: "Android 14",
      camera: "50MP Triple Camera",
      battery: "4000mAh",
      charging: "25W Fast Charging",
      storage: "256GB",
      color: "Onyx Black"
    },
  
    features: [
      "Premium AMOLED display",
      "Advanced camera system",
      "5G connectivity",
      "Fast performance",
      "AI-powered features"
    ],
  
    delivery: {
      estimatedDays: "2-4 Days",
      delivaryFee: 0,
      returnPolicy: "7 Days Return"
    },
  
    tags: ["Samsung", "Mobile", "5G", "Smartphone"]
  }
];

export default ProductData;


