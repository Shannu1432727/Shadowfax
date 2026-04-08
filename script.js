const products = [
  // Clothing
  { id: 1, name: "T-Shirt", price: 499, description: "Cotton casual t-shirt", category: "clothing", rating: 4, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop" },
  { id: 2, name: "Jeans", price: 1299, description: "Slim fit blue jeans", category: "clothing", rating: 4, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=300&fit=crop" },
  { id: 3, name: "Hoodie", price: 999, description: "Warm winter hoodie", category: "clothing", rating: 5, image: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400&h=300&fit=crop" },
  { id: 4, name: "Formal Shirt", price: 799, description: "Formal white shirt", category: "clothing", rating: 4, image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=300&fit=crop" },
  { id: 5, name: "Jacket", price: 1999, description: "Leather jacket stylish", category: "clothing", rating: 5, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop" },
  { id: 6, name: "Dress", price: 1499, description: "Party wear dress", category: "clothing", rating: 4, image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=300&fit=crop" },
  { id: 7, name: "Blazer", price: 2499, description: "Formal blazer", category: "clothing", rating: 4, image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400&h=300&fit=crop" },
  { id: 8, name: "Kurta", price: 699, description: "Traditional wear", category: "clothing", rating: 4, image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&h=300&fit=crop" },
  { id: 9, name: "Sweater", price: 999, description: "Winter sweater", category: "clothing", rating: 3, image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=300&fit=crop" },
  { id: 10, name: "Track Pants", price: 799, description: "Sports wear", category: "clothing", rating: 4, image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&h=300&fit=crop" },

  // Electronics
  { id: 11, name: "Headphones", price: 1499, description: "Wireless headphones", category: "electronics", rating: 5, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop" },
  { id: 12, name: "Smart Watch", price: 2499, description: "Fitness smart watch", category: "electronics", rating: 4, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop" },
  { id: 13, name: "Mobile Phone", price: 14999, description: "Android smartphone", category: "electronics", rating: 5, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop" },
  { id: 14, name: "Laptop", price: 49999, description: "High performance laptop", category: "electronics", rating: 5, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop" },
  { id: 15, name: "Bluetooth Speaker", price: 999, description: "Portable speaker", category: "electronics", rating: 4, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop" },
  { id: 16, name: "Tablet", price: 19999, description: "Android tablet", category: "electronics", rating: 4, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop" },
  { id: 17, name: "Camera", price: 29999, description: "DSLR camera", category: "electronics", rating: 5, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=300&fit=crop" },
  { id: 18, name: "Earbuds", price: 1299, description: "Bluetooth earbuds", category: "electronics", rating: 4, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=300&fit=crop" },
  { id: 19, name: "Monitor", price: 8999, description: "HD display monitor", category: "electronics", rating: 4, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop" },
  { id: 20, name: "Gaming Console", price: 39999, description: "Video gaming console", category: "electronics", rating: 5, image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=300&fit=crop" },

  // Footwear
  { id: 21, name: "Running Shoes", price: 1999, description: "Comfortable running shoes", category: "footwear", rating: 5, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop" },
  { id: 22, name: "Sandals", price: 799, description: "Comfort sandals", category: "footwear", rating: 3, image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400&h=300&fit=crop" },
  { id: 23, name: "Sneakers", price: 2499, description: "Casual sneakers", category: "footwear", rating: 5, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop" },
  { id: 24, name: "Formal Shoes", price: 2999, description: "Leather formal shoes", category: "footwear", rating: 4, image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=400&h=300&fit=crop" },
  { id: 25, name: "Boots", price: 3499, description: "Ankle boots", category: "footwear", rating: 4, image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400&h=300&fit=crop" },

  // Accessories
  { id: 26, name: "Backpack", price: 1299, description: "Travel backpack", category: "accessories", rating: 4, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop" },
  { id: 27, name: "Sunglasses", price: 899, description: "UV protection sunglasses", category: "accessories", rating: 4, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop" },
  { id: 28, name: "Watch", price: 1999, description: "Analog watch", category: "accessories", rating: 5, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=300&fit=crop" },
  { id: 29, name: "Cap", price: 299, description: "Stylish cap", category: "accessories", rating: 3, image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=300&fit=crop" },
  { id: 30, name: "Belt", price: 499, description: "Leather belt", category: "accessories", rating: 4, image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=400&h=300&fit=crop" },

  // Appliances
  { id: 31, name: "Smart TV", price: 34999, description: "LED Smart TV 43 inch", category: "appliances", rating: 5, image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop" },
  { id: 32, name: "Mixer Grinder", price: 2999, description: "Kitchen appliance", category: "appliances", rating: 4, image: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=300&fit=crop" },
  { id: 33, name: "Air Conditioner", price: 29999, description: "1.5 ton split AC", category: "appliances", rating: 5, image: "https://images.unsplash.com/photo-1631567091196-a8e3e5e5e5e5?w=400&h=300&fit=crop" },
  { id: 34, name: "Refrigerator", price: 24999, description: "Double door fridge", category: "appliances", rating: 4, image: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=400&h=300&fit=crop" },
  { id: 35, name: "Washing Machine", price: 19999, description: "Front load washer", category: "appliances", rating: 4, image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=400&h=300&fit=crop" },

  // Laptops
  { id: 36, name: "Dell Inspiron 15", price: 54999, description: "Intel Core i5 12th Gen, 8GB RAM, 512GB SSD, 15.6 inch FHD display, Windows 11, ideal for students and professionals.", category: "laptops", rating: 4, image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&h=300&fit=crop" },
  { id: 37, name: "HP Pavilion x360", price: 67999, description: "2-in-1 convertible laptop, Intel Core i7, 16GB RAM, 512GB SSD, touch screen, backlit keyboard, perfect for creative work.", category: "laptops", rating: 5, image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=400&h=300&fit=crop" },
  { id: 38, name: "Lenovo IdeaPad Slim", price: 42999, description: "AMD Ryzen 5, 8GB RAM, 256GB SSD, 14 inch FHD display, ultra-slim design, long battery life up to 10 hours.", category: "laptops", rating: 4, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop" },
  { id: 39, name: "Apple MacBook Air M2", price: 114999, description: "Apple M2 chip, 8GB unified memory, 256GB SSD, 13.6 inch Liquid Retina display, fanless design, 18-hour battery life.", category: "laptops", rating: 5, image: "https://images.unsplash.com/photo-1611186871525-9c4f9b874e3e?w=400&h=300&fit=crop" },
  { id: 40, name: "ASUS ROG Gaming Laptop", price: 89999, description: "Intel Core i7, NVIDIA RTX 3060, 16GB RAM, 1TB SSD, 144Hz display, RGB keyboard, designed for hardcore gaming.", category: "laptops", rating: 5, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=300&fit=crop" },

  // Chappals & Sandals
  { id: 46, name: "Bata Hawai Chappal", price: 299, description: "Lightweight and durable Hawai chappal with anti-skid sole. Ideal for daily home and outdoor use. Available in multiple colors.", category: "chappals", rating: 4,
    image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400&h=300&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400&h=300&fit=crop"],
    specs: { "Type": "Hawai Chappal", "Material": "EVA Foam", "Sole": "Anti-Skid Rubber", "Closure": "Slip-On", "Sizes Available": "UK 6 to UK 11", "Colors": "Black, Brown, Blue", "Warranty": "3 Months" }
  },
  { id: 47, name: "Paragon Slippers", price: 199, description: "Comfortable everyday slippers with soft cushioned footbed. Perfect for home use. Lightweight and easy to wear.", category: "chappals", rating: 4,
    image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400&h=300&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop"],
    specs: { "Type": "Indoor Slipper", "Material": "PVC", "Sole": "Rubber", "Closure": "Slip-On", "Sizes Available": "UK 5 to UK 10", "Colors": "Black, White, Red", "Warranty": "3 Months" }
  },
  { id: 48, name: "Relaxo Flite Chappal", price: 349, description: "Stylish and comfortable Flite chappal with cushioned insole. Suitable for casual outings and daily wear.", category: "chappals", rating: 4,
    image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400&h=300&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400&h=300&fit=crop"],
    specs: { "Type": "Casual Chappal", "Material": "EVA + Fabric", "Sole": "TPR Anti-Skid", "Closure": "Slip-On", "Sizes Available": "UK 6 to UK 11", "Colors": "Navy, Grey, Black", "Warranty": "6 Months" }
  },
  { id: 49, name: "Adidas Adilette Slides", price: 999, description: "Premium Adidas Adilette slides with contoured footbed and iconic 3-stripe design. Perfect for pool, gym and casual wear.", category: "chappals", rating: 5,
    image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400&h=300&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400&h=300&fit=crop"],
    specs: { "Type": "Sports Slide", "Material": "Synthetic Upper", "Sole": "Cloudfoam", "Closure": "Slip-On", "Sizes Available": "UK 6 to UK 12", "Colors": "Black/White, Blue/White", "Warranty": "6 Months" }
  },
  { id: 50, name: "Crocs Classic Clog", price: 2499, description: "Iconic Crocs Classic Clog with Croslite foam cushion. Lightweight, odour-resistant and easy to clean. Great for beach and casual use.", category: "chappals", rating: 5,
    image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400&h=300&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400&h=300&fit=crop"],
    specs: { "Type": "Clog", "Material": "Croslite Foam", "Sole": "Non-Marking", "Closure": "Slip-On", "Sizes Available": "UK 4 to UK 13", "Colors": "10+ Colors", "Warranty": "90 Days" }
  },

  // Mobiles
  { id: 51, name: "iPhone 15", price: 79999, description: "Apple iPhone 15 with 6.1-inch Super Retina XDR display, A16 Bionic chip, 48MP main camera, Dynamic Island, USB-C charging and all-day battery life.", category: "mobiles", rating: 5,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=300&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop"],
    specs: { "Display": "6.1 inch Super Retina XDR OLED", "Processor": "Apple A16 Bionic", "RAM": "6 GB", "Storage": "128 GB / 256 GB / 512 GB", "Rear Camera": "48 MP + 12 MP", "Front Camera": "12 MP TrueDepth", "Battery": "3877 mAh", "OS": "iOS 17", "5G": "Yes", "Charging": "USB-C 20W Fast Charge" }
  },
  { id: 52, name: "iPhone 14", price: 59999, description: "Apple iPhone 14 with 6.1-inch Super Retina XDR display, A15 Bionic chip, 12MP dual camera system, Crash Detection and Emergency SOS via satellite.", category: "mobiles", rating: 5,
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400&h=300&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop"],
    specs: { "Display": "6.1 inch Super Retina XDR OLED", "Processor": "Apple A15 Bionic", "RAM": "6 GB", "Storage": "128 GB / 256 GB / 512 GB", "Rear Camera": "12 MP + 12 MP", "Front Camera": "12 MP TrueDepth", "Battery": "3279 mAh", "OS": "iOS 16", "5G": "Yes", "Charging": "Lightning 20W" }
  },
  { id: 53, name: "Vivo V29 5G", price: 35999, description: "Vivo V29 5G with 6.78-inch AMOLED display, Snapdragon 778G, 50MP OIS camera with Aura Light, 80W FlashCharge and sleek design.", category: "mobiles", rating: 4,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400&h=300&fit=crop"],
    specs: { "Display": "6.78 inch AMOLED 120Hz", "Processor": "Snapdragon 778G", "RAM": "8 GB / 12 GB", "Storage": "128 GB / 256 GB", "Rear Camera": "50 MP OIS + 8 MP + 2 MP", "Front Camera": "50 MP", "Battery": "4600 mAh", "OS": "Android 13 (Funtouch 13)", "5G": "Yes", "Charging": "80W FlashCharge" }
  },
  { id: 54, name: "Realme 12 Pro+ 5G", price: 29999, description: "Realme 12 Pro+ 5G with 6.7-inch curved AMOLED, Snapdragon 7s Gen 2, 50MP periscope telephoto camera with 3x optical zoom and 67W SUPERVOOC charging.", category: "mobiles", rating: 4,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400&h=300&fit=crop"],
    specs: { "Display": "6.7 inch Curved AMOLED 120Hz", "Processor": "Snapdragon 7s Gen 2", "RAM": "8 GB / 12 GB", "Storage": "128 GB / 256 GB", "Rear Camera": "50 MP + 50 MP Periscope + 8 MP", "Front Camera": "32 MP", "Battery": "5000 mAh", "OS": "Android 14 (Realme UI 5.0)", "5G": "Yes", "Charging": "67W SUPERVOOC" }
  },
  { id: 55, name: "Redmi Note 13 Pro 5G", price: 24999, description: "Redmi Note 13 Pro 5G with 6.67-inch AMOLED 120Hz display, Snapdragon 7s Gen 2, 200MP OIS camera and 67W turbo charging.", category: "mobiles", rating: 4,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=300&fit=crop"],
    specs: { "Display": "6.67 inch AMOLED 120Hz", "Processor": "Snapdragon 7s Gen 2", "RAM": "8 GB / 12 GB", "Storage": "128 GB / 256 GB", "Rear Camera": "200 MP OIS + 8 MP + 2 MP", "Front Camera": "16 MP", "Battery": "5100 mAh", "OS": "Android 13 (MIUI 14)", "5G": "Yes", "Charging": "67W Turbo Charge" }
  },
  { id: 56, name: "OPPO Reno 11 5G", price: 32999, description: "OPPO Reno 11 5G with 6.7-inch AMOLED 120Hz display, MediaTek Dimensity 7050, 50MP triple camera with portrait capabilities and 67W SUPERVOOC charging.", category: "mobiles", rating: 4,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=300&fit=crop"],
    specs: { "Display": "6.7 inch AMOLED 120Hz", "Processor": "MediaTek Dimensity 7050", "RAM": "8 GB / 12 GB", "Storage": "128 GB / 256 GB", "Rear Camera": "50 MP + 32 MP + 8 MP", "Front Camera": "32 MP", "Battery": "4800 mAh", "OS": "Android 14 (ColorOS 14)", "5G": "Yes", "Charging": "67W SUPERVOOC" }
  },
  { id: 57, name: "Motorola Edge 40", price: 22999, description: "Motorola Edge 40 with 6.55-inch pOLED 144Hz curved display, Dimensity 8020, 50MP OIS camera, IP68 water resistance and 68W TurboPower charging.", category: "mobiles", rating: 4,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400&h=300&fit=crop"],
    specs: { "Display": "6.55 inch pOLED 144Hz Curved", "Processor": "MediaTek Dimensity 8020", "RAM": "8 GB", "Storage": "256 GB", "Rear Camera": "50 MP OIS + 13 MP", "Front Camera": "32 MP", "Battery": "4400 mAh", "OS": "Android 13", "5G": "Yes", "Charging": "68W TurboPower", "Water Resistance": "IP68" }
  },
  { id: 58, name: "Nokia 3310 Keypad", price: 1999, description: "Classic Nokia 3310 keypad phone with 2.4-inch color display, FM radio, MP3 player, 1200 mAh battery with up to 25 days standby and iconic Snake game.", category: "mobiles", rating: 4,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=300&fit=crop"],
    specs: { "Display": "2.4 inch Color LCD", "Type": "Keypad Phone", "RAM": "16 MB", "Storage": "16 MB + MicroSD", "Camera": "2 MP", "Battery": "1200 mAh (25 days standby)", "OS": "Series 30+", "SIM": "Dual SIM", "FM Radio": "Yes", "Snake Game": "Yes" }
  },
  { id: 59, name: "Jio Phone Prima 4G", price: 2499, description: "Jio Phone Prima 4G keypad phone with 2.4-inch display, 4G VoLTE, WhatsApp, YouTube, JioTV, 2000 mAh battery and dual SIM support.", category: "mobiles", rating: 3,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400&h=300&fit=crop"],
    specs: { "Display": "2.4 inch QVGA", "Type": "4G Keypad Phone", "RAM": "512 MB", "Storage": "4 GB + MicroSD", "Camera": "2 MP Rear + 0.3 MP Front", "Battery": "2000 mAh", "OS": "KaiOS", "SIM": "Dual SIM 4G VoLTE", "Apps": "WhatsApp, YouTube, JioTV", "Torch": "Yes" }
  },
  { id: 60, name: "Samsung Galaxy M34 5G", price: 18999, description: "Samsung Galaxy M34 5G with 6.5-inch Super AMOLED 120Hz display, Exynos 1280, 50MP triple camera, 6000 mAh massive battery and 25W fast charging.", category: "mobiles", rating: 4,
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400&h=300&fit=crop",
    gallery: ["https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop","https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=300&fit=crop"],
    specs: { "Display": "6.5 inch Super AMOLED 120Hz", "Processor": "Exynos 1280", "RAM": "6 GB / 8 GB", "Storage": "128 GB", "Rear Camera": "50 MP + 8 MP + 2 MP", "Front Camera": "13 MP", "Battery": "6000 mAh", "OS": "Android 13 (One UI 5.1)", "5G": "Yes", "Charging": "25W Fast Charge" }
  },

  // Air Conditioners
  { id: 41, name: "Daikin 1.5 Ton Split AC", price: 38999, description: "5-star rated inverter split AC with R-32 refrigerant, PM 2.5 filter and auto-clean function. Saves up to 60% energy compared to non-inverter ACs. Ideal for medium rooms up to 180 sq ft.", category: "airconditioners", rating: 5,
    image: "images/Daikin.jpg",
    gallery: ["images/Daikin.jpg", "images/LG.jpg", "images/Samsung.jpg", "images/BlueStar.jpg"],
    specs: { "Capacity": "1.5 Ton", "Star Rating": "5 Star", "Type": "Inverter Split", "Condenser Coil": "Copper", "Refrigerant": "R-32", "Power Requirement": "AC 220–240 V, 50 Hz", "Power Consumption": "1127 W", "Dimensions (Indoor)": "998 x 299 x 215 mm", "Noise Level": "38 dB", "Warranty": "1 Year Comprehensive + 5 Year Compressor" }
  },
  { id: 42, name: "Voltas 1 Ton Window AC", price: 27999, description: "1 ton window AC with 3-star BEE rating, auto-restart after power cut, sleep mode and dust filter. Suitable for small rooms up to 100 sq ft. Easy installation and low maintenance.", category: "airconditioners", rating: 4,
    image: "images/Voltas.jpg",
    gallery: ["images/Voltas.jpg", "images/Daikin.jpg", "images/Samsung.jpg", "images/BlueStar.jpg"],
    specs: { "Capacity": "1 Ton", "Star Rating": "3 Star", "Type": "Window AC", "Condenser Coil": "Copper", "Refrigerant": "R-22", "Power Requirement": "AC 220–240 V, 50 Hz", "Power Consumption": "1090 W", "Dimensions": "635 x 420 x 505 mm", "Noise Level": "45 dB", "Warranty": "1 Year Comprehensive + 5 Year Compressor" }
  },
  { id: 43, name: "LG Dual Inverter AC", price: 44999, description: "1.5 ton dual inverter compressor with 5-star rating. Wi-Fi enabled with voice control via ThinQ app, 4-way swing. Cools 40% faster and saves more energy than conventional ACs.", category: "airconditioners", rating: 5,
    image: "images/LG.jpg",
    gallery: ["images/LG.jpg", "images/Daikin.jpg", "images/Voltas.jpg", "images/Samsung.jpg"],
    specs: { "Capacity": "1.5 Ton", "Star Rating": "5 Star", "Type": "Inverter Split", "Condenser Coil": "Copper", "Refrigerant": "R-32", "Power Requirement": "AC 220–240 V, 50 Hz", "Power Consumption": "1665 W", "Dimensions (Indoor)": "885 x 298 x 229 mm", "Noise Level": "36 dB", "Warranty": "1 Year Comprehensive + 10 Year Compressor" }
  },
  { id: 44, name: "Samsung WindFree AC", price: 52999, description: "2 ton WindFree inverter AC with 5-star rating. Triangle design disperses air through 23,000 micro holes for wind-free comfort. AI auto cooling and SmartThings app control.", category: "airconditioners", rating: 5,
    image: "images/Samsung.jpg",
    gallery: ["images/Samsung.jpg", "images/LG.jpg", "images/Daikin.jpg", "images/Voltas.jpg"],
    specs: { "Capacity": "2 Ton", "Star Rating": "5 Star", "Type": "Inverter Split", "Condenser Coil": "Copper", "Refrigerant": "R-32", "Power Requirement": "AC 220–240 V, 50 Hz", "Power Consumption": "2210 W", "Dimensions (Indoor)": "1055 x 299 x 228 mm", "Noise Level": "34 dB", "Warranty": "1 Year Comprehensive + 10 Year Compressor" }
  },
  { id: 45, name: "Blue Star 1.5 Ton AC", price: 33999, description: "1.5 ton 3-star inverter split AC with self-diagnosis, auto-restart after power cut, turbo cool and dehumidifier mode. Suitable for rooms up to 150 sq ft.", category: "airconditioners", rating: 4,
    image: "images/BlueStar.jpg",
    gallery: ["images/BlueStar.jpg", "images/Samsung.jpg", "images/LG.jpg", "images/Voltas.jpg"],
    specs: { "Capacity": "1.5 Ton", "Star Rating": "3 Star", "Type": "Inverter Split", "Condenser Coil": "Copper", "Refrigerant": "R-410A", "Power Requirement": "AC 220–240 V, 50 Hz", "Power Consumption": "1560 W", "Dimensions (Indoor)": "885 x 298 x 229 mm", "Noise Level": "40 dB", "Warranty": "1 Year Comprehensive + 5 Year Compressor" }
  },
];

let cart = [];
let currentCategory = 'all';

// ===== RENDER PRODUCTS =====
function renderProducts(list) {
  const container = document.getElementById('products');
  const noResults = document.getElementById('noResults');
  container.innerHTML = '';

  if (list.length === 0) {
    noResults.style.display = 'block';
    return;
  }
  noResults.style.display = 'none';

  list.forEach(p => {
    const stars = '★'.repeat(p.rating) + '☆'.repeat(5 - p.rating);
    const discounted = Math.round(p.price * 0.5);
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-img-wrap">
        <img src="${p.image}" alt="${p.name}" onclick="window.location='product.html?id=${p.id}'" style="cursor:pointer" onerror="this.src='https://via.placeholder.com/400x300?text=${p.name}'">
        <span class="discount-badge">50% OFF</span>
      </div>
      <div class="card-body">
        <h3 style="cursor:pointer" onclick="window.location='product.html?id=${p.id}'">${p.name}</h3>
        <p>${p.description}</p>
        <div class="stars">${stars}</div>
        <div class="card-price">
          <span class="price-now">₹${discounted.toLocaleString('en-IN')}</span>
          <span class="price-mrp">₹${p.price.toLocaleString('en-IN')}</span>
        </div>
        <button class="add-btn" onclick="addToCart(${p.id})">🛒 Add to Cart</button>
      </div>
    `;
    container.appendChild(card);
  });
}

// ===== FILTER BY SEARCH =====
function filterProducts() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const base = currentCategory === 'all' ? products : products.filter(p => p.category === currentCategory);
  const filtered = base.filter(p => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query));
  renderProducts(filtered);
}

// ===== FILTER BY CATEGORY =====
function filterCategory(cat, btn) {
  currentCategory = cat;
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('searchInput').value = '';
  const filtered = cat === 'all' ? products : products.filter(p => p.category === cat);
  renderProducts(filtered);
}

// ===== PRODUCT MODAL =====
let modalProductId = null;
let modalQtyVal = 1;

const featureMap = {
  clothing:       ['🧵 Premium Fabric', '🎨 Multiple Colors', '🔄 Easy Returns', '📦 Free Delivery'],
  electronics:    ['⚡ Fast Performance', '🔋 Long Battery', '📦 1 Year Warranty', '🔧 Free Service'],
  footwear:       ['👟 Comfortable Fit', '💧 Water Resistant', '🔄 Easy Returns', '📦 Free Delivery'],
  accessories:    ['✨ Premium Quality', '🎁 Gift Wrapping', '🔄 Easy Returns', '📦 Free Delivery'],
  appliances:     ['⚡ Energy Efficient', '🔧 Installation Free', '📦 1 Year Warranty', '🛠️ Free Service'],
  laptops:        ['💻 High Performance', '🔋 Long Battery Life', '📦 1 Year Warranty', '🚀 Free Setup'],
  airconditioners:['❄️ Fast Cooling', '⚡ Energy Saving', '🔧 Free Installation', '📦 1 Year Warranty'],
  chappals:       ['👡 Comfortable Fit', '💧 Water Resistant', '🔄 Easy Returns', '📦 Free Delivery'],
  mobiles:        ['📱 Latest Processor', '📸 Pro Camera', '🔋 Long Battery', '📦 1 Year Warranty'],
};

function openModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  modalProductId = id;
  modalQtyVal = 1;

  const discounted = Math.round(p.price * 0.5);
  const emi3  = Math.round(discounted / 3);
  const emi6  = Math.round(discounted / 6);
  const emi12 = Math.round(discounted / 12);

  // Main image
  const mainImg = document.getElementById('modalImg');
  mainImg.src = p.image;
  mainImg.alt = p.name;

  // Gallery thumbnails
  const galleryImgs = p.gallery || [p.image, p.image, p.image, p.image];
  document.getElementById('modalThumbs').innerHTML = galleryImgs.map((img, i) =>
    `<img src="${img}" class="thumb${i === 0 ? ' active' : ''}" onclick="switchModalImg(this,'${img}')" onerror="this.src='https://via.placeholder.com/80?text=img'">`
  ).join('');

  document.getElementById('modalName').textContent = p.name;
  document.getElementById('modalPrice').innerHTML =
    `<span class="modal-price-now">&#8377;${discounted.toLocaleString('en-IN')}</span>
     <span class="modal-price-mrp">&#8377;${p.price.toLocaleString('en-IN')}</span>
     <span class="modal-price-off">50% OFF</span>`;
  document.getElementById('modalDesc').textContent = p.description;
  document.getElementById('modalCategory').textContent = '\uD83C\uDFF7\uFE0F ' + p.category;
  document.getElementById('modalStars').textContent = '\u2605'.repeat(p.rating) + '\u2606'.repeat(5 - p.rating);
  document.getElementById('modalQty').textContent = 1;

  const features = featureMap[p.category] || [];
  document.getElementById('modalFeatures').innerHTML = features.map(f => `<span>${f}</span>`).join('');

  // Specs table
  const specsEl = document.getElementById('modalSpecs');
  if (p.specs) {
    specsEl.style.display = 'block';
    specsEl.innerHTML = `
      <div class="specs-title">&#128221; Specifications</div>
      <table class="specs-table">
        ${Object.entries(p.specs).map(([k, v]) => `
          <tr><td class="spec-key">${k}</td><td class="spec-val">${v}</td></tr>
        `).join('')}
      </table>`;
  } else {
    specsEl.style.display = 'none';
  }

  // EMI section
  const emiEl = document.getElementById('modalEmi');
  if (discounted >= 5000) {
    emiEl.style.display = 'block';
    emiEl.innerHTML = `
      <div class="emi-title">&#128179; EMI Options Available</div>
      <div class="emi-cards">
        <div class="emi-card bajaj">
          <div class="emi-bank-name">Bajaj Finserv</div>
          <div class="emi-plans">
            <span>3M &mdash; &#8377;${emi3.toLocaleString('en-IN')}/mo</span>
            <span>6M &mdash; &#8377;${emi6.toLocaleString('en-IN')}/mo</span>
            <span>12M &mdash; &#8377;${emi12.toLocaleString('en-IN')}/mo</span>
          </div>
        </div>
        <div class="emi-card icici">
          <div class="emi-bank-name">ICICI Bank</div>
          <div class="emi-plans">
            <span>3M &mdash; &#8377;${Math.round(emi3*1.01).toLocaleString('en-IN')}/mo</span>
            <span>6M &mdash; &#8377;${Math.round(emi6*1.01).toLocaleString('en-IN')}/mo</span>
            <span>12M &mdash; &#8377;${Math.round(emi12*1.015).toLocaleString('en-IN')}/mo</span>
          </div>
        </div>
        <div class="emi-card hdfc">
          <div class="emi-bank-name">HDFC Bank</div>
          <div class="emi-plans">
            <span>3M &mdash; &#8377;${Math.round(emi3*1.01).toLocaleString('en-IN')}/mo</span>
            <span>6M &mdash; &#8377;${Math.round(emi6*1.012).toLocaleString('en-IN')}/mo</span>
            <span>12M &mdash; &#8377;${Math.round(emi12*1.014).toLocaleString('en-IN')}/mo</span>
          </div>
        </div>
      </div>`;
  } else {
    emiEl.style.display = 'none';
  }

  document.getElementById('modalCartBtn').onclick = () => { addToCartQty(id, modalQtyVal); closeModal(); };
  document.getElementById('modalOverlay').classList.add('open');
  document.getElementById('productModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function switchModalImg(thumb, src) {
  document.getElementById('modalImg').src = src;
  document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.getElementById('productModal').classList.remove('open');
  document.body.style.overflow = '';
}

function changeModalQty(delta) {
  modalQtyVal = Math.max(1, modalQtyVal + delta);
  document.getElementById('modalQty').textContent = modalQtyVal;
}

// ===== SALES TRACKING =====
let salesCount = {};
try {
  const saved = sessionStorage.getItem('shopzone_sales');
  if (saved) salesCount = JSON.parse(saved);
} catch(e) {}

function saveSales() { sessionStorage.setItem('shopzone_sales', JSON.stringify(salesCount)); }

function trackSale(id) {
  salesCount[id] = (salesCount[id] || 0) + 1;
  saveSales();
  renderTopSales();
}

function getTopSales() {
  // Merge cart-based sales with base popularity (rating * 10 + price-based seed)
  return products
    .map(p => ({
      ...p,
      sold: (salesCount[p.id] || 0) + p.rating * 8 + Math.floor((p.id * 7) % 40)
    }))
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 15);
}

function renderTopSales() {
  const track = document.getElementById('topsalesTrack');
  if (!track) return;
  const top = getTopSales();
  const discountedPrice = p => Math.round(p.price * 0.5);
  const html = top.map((p, i) => `
    <div class="ts-item" onclick="window.location='product.html?id=${p.id}'">
      <img src="${p.image}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/34?text=P'">
      <div class="ts-item-info">
        <span class="ts-name">${p.name}</span>
        <div class="ts-meta">
          <span class="ts-rank">#${i + 1}</span>
          <span class="ts-price">₹${discountedPrice(p).toLocaleString('en-IN')}</span>
          <span class="ts-sold">${p.sold}+ sold</span>
        </div>
      </div>
    </div>
  `).join('');
  // Duplicate for seamless infinite scroll
  track.innerHTML = html + html;
}

// ===== CART SAVE =====
function saveCart() { sessionStorage.setItem('shopzone_cart', JSON.stringify(cart)); }

function addToCartQty(id, qty) {
  const product = products.find(p => p.id === id);
  const discounted = Math.round(product.price * 0.5);
  const existing = cart.find(c => c.id === id);
  if (existing) { existing.qty += qty; } else { cart.push({ ...product, price: discounted, qty }); }
  trackSale(id);
  updateCart(); saveCart(); openCart();
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const discounted = Math.round(product.price * 0.5);
  const existing = cart.find(c => c.id === id);
  if (existing) { existing.qty++; } else { cart.push({ ...product, price: discounted, qty: 1 }); }
  trackSale(id);
  updateCart(); saveCart(); openCart();
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
  updateCart(); saveCart();
}

function updateCart() {
  const cartItems = document.getElementById('cartItems');
  const cartCount = document.getElementById('cartCount');
  const cartTotal = document.getElementById('cartTotal');
  const cartFooter = document.getElementById('cartFooter');
  const emptyCart = document.getElementById('emptyCart');

  const totalQty = cart.reduce((sum, c) => sum + c.qty, 0);
  const totalPrice = cart.reduce((sum, c) => sum + c.price * c.qty, 0);

  cartCount.textContent = totalQty;
  // pop animation on badge
  cartCount.classList.remove('pop');
  void cartCount.offsetWidth;
  cartCount.classList.add('pop');
  cartTotal.textContent = '₹' + totalPrice.toLocaleString('en-IN');

  if (cart.length === 0) {
    cartItems.innerHTML = '';
    emptyCart.style.display = 'block';
    cartFooter.style.display = 'none';
    return;
  }

  emptyCart.style.display = 'none';
  cartFooter.style.display = 'block';

  cartItems.innerHTML = cart.map(c => `
    <div class="cart-item">
      <img src="${c.image}" alt="${c.name}" onerror="this.src='https://via.placeholder.com/60?text=${c.name}'">
      <div class="cart-item-info">
        <h4>${c.name}</h4>
        <p>₹${(c.price * c.qty).toLocaleString('en-IN')}</p>
      </div>
      <div class="cart-item-controls">
        <button onclick="changeQty(${c.id}, -1)">−</button>
        <span>${c.qty}</span>
        <button onclick="changeQty(${c.id}, 1)">+</button>
      </div>
    </div>
  `).join('');
}

function openCart() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
}

function toggleCart() {
  document.getElementById('cartSidebar').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
}

function toggleProfile() {
  document.getElementById('profileDropdown').classList.toggle('open');
}

// Close profile dropdown when clicking outside
document.addEventListener('click', (e) => {
  const wrapper = document.querySelector('.profile-wrapper');
  if (!wrapper.contains(e.target)) {
    document.getElementById('profileDropdown').classList.remove('open');
  }
});

// Initial render
renderProducts(products);
renderTopSales();

// Sync cart with sessionStorage on load
(function() {
  const saved = sessionStorage.getItem('shopzone_cart');
  if (saved) { try { cart = JSON.parse(saved); updateCart(); } catch(e) {} }
})();
