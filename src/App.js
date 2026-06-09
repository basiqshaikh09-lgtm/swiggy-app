import React, { useState, useEffect, useRef } from 'react';

const BLUE = '#4f46e5';
const BLUE_DARK = '#3730a3';
const BLUE_LIGHT = '#ede9fe';

// ─── REAL BHATKAL RESTAURANTS ───────────────────────────────────────────
const restaurants = [
  { id: 1, name: "Hotel Kwality", cuisine: "Bhatkali Biryani, Seafood", rating: 4.7, time: "20-30 mins", offer: "20% OFF", liveOffer: "🔥 Biryani Day Special!", deliveryFee: "Free", category: "Biryani", startingPrice: 130, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80", tags: ["Bestseller","Popular"] },
  { id: 2, name: "Al Jazeera Family Restaurant", cuisine: "Arabian, Mandi, Kebabs", rating: 4.6, time: "25-35 mins", offer: "Free Delivery", liveOffer: "🌟 Mandi Combo ₹399", deliveryFee: "Free", category: "Arabian", startingPrice: 180, image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=400&q=80", tags: ["Trending"] },
  { id: 3, name: "Yummy's Restaurant", cuisine: "Biryani, Kabab, Juices", rating: 4.5, time: "15-25 mins", offer: "₹50 OFF", liveOffer: "💥 Kabab + Juice ₹149", deliveryFee: "₹20", category: "Biryani", startingPrice: 120, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=80", tags: ["Budget Friendly"] },
  { id: 4, name: "The Olive Restaurant", cuisine: "Multi-Cuisine, Soups, Grills", rating: 4.4, time: "30-40 mins", offer: "30% OFF", liveOffer: "🍲 Soup + Main ₹250", deliveryFee: "Free", category: "Multi-Cuisine", startingPrice: 150, image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80", tags: ["New"] },
  { id: 5, name: "Alibaba Cafe & Restaurant", cuisine: "Bhatkali Biryani, Shawarma", rating: 4.8, time: "20-30 mins", offer: "Buy 1 Get 1", liveOffer: "🥙 Shawarma Fest!", deliveryFee: "Free", category: "Biryani", startingPrice: 100, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80", tags: ["Bestseller","Must Try"] },
  { id: 6, name: "Royal Athitya", cuisine: "Pure Veg, South Indian, Thali", rating: 4.3, time: "15-25 mins", offer: "15% OFF", liveOffer: "🌿 Thali ₹99 Today!", deliveryFee: "₹15", category: "South Indian", startingPrice: 70, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80", tags: ["Pure Veg"] },
  { id: 7, name: "Zaatar Restaurant", cuisine: "Mughlai, Mandi, Arabian", rating: 4.6, time: "30-40 mins", offer: "₹100 OFF", liveOffer: "👑 Mutton Mandi Special", deliveryFee: "Free", category: "Arabian", startingPrice: 200, image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=400&q=80", tags: ["Premium","Trending"] },
  { id: 8, name: "Juicy Joy", cuisine: "Juices, Shakes, Snacks, Pizza", rating: 4.2, time: "10-20 mins", offer: "10% OFF", liveOffer: "🍹 2 Shakes ₹99", deliveryFee: "₹10", category: "Juice & Cafe", startingPrice: 40, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&q=80", tags: ["Quick Bites"] },
  { id: 9, name: "Cool Cafe", cuisine: "Ice Cream, Shakes, Fast Food", rating: 4.1, time: "10-15 mins", offer: "Free Delivery", liveOffer: "🍦 Sundae ₹59 Only!", deliveryFee: "Free", category: "Juice & Cafe", startingPrice: 40, image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80", tags: ["Quick Bites"] },
  { id: 10, name: "Hotel Kamakshi Deluxe", cuisine: "South Indian, Tiffin, Meals", rating: 4.0, time: "15-25 mins", offer: "20% OFF", liveOffer: "🍽️ Full Meals ₹80", deliveryFee: "₹10", category: "South Indian", startingPrice: 60, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80", tags: ["Budget Friendly"] },
  { id: 11, name: "Bhatkal Lunch Home", cuisine: "Seafood, Fish Curry, Rice", rating: 4.5, time: "25-35 mins", offer: "₹75 OFF", liveOffer: "🐟 Fresh Fish Today!", deliveryFee: "Free", category: "Seafood", startingPrice: 120, image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=400&q=80", tags: ["Popular","Local Favourite"] },
  { id: 12, name: "Sea Queen Restaurant", cuisine: "Seafood, Coastal, Fish Fry", rating: 4.4, time: "20-30 mins", offer: "25% OFF", liveOffer: "🦐 Prawn Special ₹199", deliveryFee: "Free", category: "Seafood", startingPrice: 130, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80", tags: ["Seafood Special"] },
  { id: 13, name: "Madina Bakery & Sweets", cuisine: "Bakery, Halwa, Sweets, Buns", rating: 4.3, time: "10-15 mins", offer: "Free Delivery", liveOffer: "🍞 Banana Bun ₹10!", deliveryFee: "Free", category: "Bakery", startingPrice: 10, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80", tags: ["Local Favourite"] },
  { id: 14, name: "Noor Mahal Restaurant", cuisine: "Biryani, Kebabs, Mughlai", rating: 4.5, time: "25-35 mins", offer: "₹80 OFF", liveOffer: "🍗 Chicken Biryani ₹150", deliveryFee: "Free", category: "Biryani", startingPrice: 140, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80", tags: ["Trending"] },
  { id: 15, name: "Shayyo Biryani House", cuisine: "Vermicelli Biryani, Nawayathi", rating: 4.9, time: "30-40 mins", offer: "Must Try!", liveOffer: "✨ Original Shayyo ₹160", deliveryFee: "Free", category: "Biryani", startingPrice: 160, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80", tags: ["Exclusive","Must Try"] },
  { id: 16, name: "Al Noor Fast Food", cuisine: "Shawarma, Burgers, Fries", rating: 4.1, time: "10-20 mins", offer: "Buy 2 Get 1", liveOffer: "🍔 Burger Combo ₹120", deliveryFee: "₹15", category: "Fast Food", startingPrice: 80, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80", tags: ["Quick Bites"] },
  { id: 17, name: "Bismillah Hotel", cuisine: "Mutton, Chicken, Rice Plates", rating: 4.3, time: "20-30 mins", offer: "18% OFF", liveOffer: "🍛 Mutton Plate ₹180", deliveryFee: "₹20", category: "North Indian", startingPrice: 100, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80", tags: ["Popular"] },
  { id: 18, name: "Bhatkali Sweet House", cuisine: "Halwa, Sweets, Mithai", rating: 4.2, time: "10-15 mins", offer: "Free Delivery", liveOffer: "🍬 Godi Halwa Fresh!", deliveryFee: "Free", category: "Bakery", startingPrice: 30, image: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=400&q=80", tags: ["Local Favourite"] },
  { id: 19, name: "Coastal Spice Kitchen", cuisine: "Konkani, Coastal, Seafood", rating: 4.4, time: "25-35 mins", offer: "₹60 OFF", liveOffer: "🌊 Coastal Thali ₹170", deliveryFee: "Free", category: "Seafood", startingPrice: 140, image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80", tags: ["New","Trending"] },
  { id: 20, name: "Highway Dhaba", cuisine: "North Indian, Dal, Roti", rating: 3.9, time: "15-25 mins", offer: "10% OFF", liveOffer: "🥘 Dal Makhani ₹90", deliveryFee: "₹20", category: "North Indian", startingPrice: 70, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80", tags: ["Budget Friendly"] },
];

// ─── MENUS PER RESTAURANT ─────────────────────────────────────────────────
const menuMap = {
  1: [ // Hotel Kwality
    { id: 1, name: "Bhatkali Mutton Biryani", price: 180, description: "Slow-cooked mutton in saffron rice with fried onions — the original Kwality special", isVeg: false, isBestseller: true, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&q=80" },
    { id: 2, name: "Bhatkali Chicken Biryani", price: 150, description: "Aromatic basmati with Nawayathi spices and whole garam masala", isVeg: false, isBestseller: true, image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=200&q=80" },
    { id: 3, name: "Prawn Biryani", price: 200, description: "Fresh tiger prawns layered with saffron basmati", isVeg: false, isBestseller: false, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&q=80" },
    { id: 4, name: "Veg Biryani", price: 130, description: "Fragrant basmati with mixed vegetables and whole spices", isVeg: true, isBestseller: false, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200&q=80" },
    { id: 5, name: "Ghee Rice + Chicken 65", price: 160, description: "Famous highway combo — ghee rice with crispy chicken 65", isVeg: false, isBestseller: true, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200&q=80" },
    { id: 6, name: "Fish Curry Rice", price: 140, description: "Coastal fish curry served with steamed rice", isVeg: false, isBestseller: false, image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=200&q=80" },
  ],
  5: [ // Alibaba
    { id: 1, name: "Bhatkali Biryani (Special)", price: 160, description: "The authentic Alibaba biryani — onion-tomato gravy layered with basmati", isVeg: false, isBestseller: true, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200&q=80" },
    { id: 2, name: "Chicken Shawarma", price: 80, description: "Grilled chicken wrapped in soft pita with garlic sauce", isVeg: false, isBestseller: true, image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=200&q=80" },
    { id: 3, name: "Mutton Shawarma", price: 100, description: "Juicy mutton shawarma with pickled veggies", isVeg: false, isBestseller: false, image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=200&q=80" },
    { id: 4, name: "Shayyo Biryani", price: 150, description: "Iconic vermicelli biryani — uniquely Bhatkali with delicate spices", isVeg: false, isBestseller: true, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&q=80" },
    { id: 5, name: "Kerala Parotta + Butter Chicken", price: 130, description: "Flaky Kerala parotta with creamy butter chicken", isVeg: false, isBestseller: true, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200&q=80" },
    { id: 6, name: "Al Farhan Chicken", price: 180, description: "Arabian-style whole roasted chicken", isVeg: false, isBestseller: false, image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=200&q=80" },
  ],
  15: [ // Shayyo Biryani House
    { id: 1, name: "Shayyo (Vermicelli) Biryani", price: 160, description: "Bhatkal's most unique biryani made with vermicelli instead of rice", isVeg: false, isBestseller: true, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&q=80" },
    { id: 2, name: "Godi Halwa", price: 60, description: "Traditional wheat halwa — a Bhatkali festival sweet", isVeg: true, isBestseller: true, image: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=200&q=80" },
    { id: 3, name: "Salted Roti", price: 20, description: "Traditional Bhatkali salted flat bread from the bazaar", isVeg: true, isBestseller: false, image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=200&q=80" },
    { id: 4, name: "Coconut Pudding", price: 70, description: "Creamy coconut milk pudding — a Bhatkal dessert classic", isVeg: true, isBestseller: true, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200&q=80" },
    { id: 5, name: "Rice Pancakes (Turmeric Leaf)", price: 80, description: "Steamed rice pancakes in turmeric leaves — Nawayathi specialty", isVeg: true, isBestseller: false, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=200&q=80" },
  ],
  default: [
    { id: 1, name: "Bhatkali Biryani", price: 150, description: "Aromatic Bhatkali-style biryani with whole spices", isVeg: false, isBestseller: true, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&q=80" },
    { id: 2, name: "Fish Curry + Rice", price: 140, description: "Fresh coastal fish in tangy coconut curry with steamed rice", isVeg: false, isBestseller: true, image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=200&q=80" },
    { id: 3, name: "Prawn Masala", price: 220, description: "Tiger prawns in rich Bhatkali masala gravy", isVeg: false, isBestseller: false, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&q=80" },
    { id: 4, name: "Banana Bun", price: 10, description: "Bhatkal's iconic sweet banana bun — a local treasure", isVeg: true, isBestseller: true, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200&q=80" },
    { id: 5, name: "Chicken Tandoori", price: 200, description: "Grilled chicken with mint chutney", isVeg: false, isBestseller: false, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200&q=80" },
    { id: 6, name: "Veg Thali", price: 90, description: "Complete meal with rice, dal, sabzi, roti and pickle", isVeg: true, isBestseller: false, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200&q=80" },
    { id: 7, name: "Sugarcane Juice", price: 40, description: "Fresh-pressed sugarcane juice with ginger and lemon", isVeg: true, isBestseller: false, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=200&q=80" },
    { id: 8, name: "Mutton Kebab (4 pcs)", price: 180, description: "Juicy minced mutton kebabs with mint chutney", isVeg: false, isBestseller: true, image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=200&q=80" },
  ],
};

// ─── 100 SPEEDO MART ITEMS ─────────────────────────────────────────────────
const groceryItems = [
  // Fish & Meat (15)
  { id: 101, name: "Fresh Pomfret (500g)", price: 180, description: "Locally caught from Bhatkal coast", category: "Fish & Meat", image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=200&q=80" },
  { id: 102, name: "Tiger Prawns (500g)", price: 250, description: "Fresh jumbo prawns from Bhatkal sea", category: "Fish & Meat", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&q=80" },
  { id: 103, name: "Rohu Fish (1kg)", price: 160, description: "Fresh river fish cleaned & cut", category: "Fish & Meat", image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=200&q=80" },
  { id: 104, name: "Surmai/King Fish (500g)", price: 280, description: "Premium seer fish from the coast", category: "Fish & Meat", image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=200&q=80" },
  { id: 105, name: "Squid/Calamari (500g)", price: 200, description: "Fresh squid rings cleaned", category: "Fish & Meat", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&q=80" },
  { id: 106, name: "Chicken (1kg)", price: 200, description: "Farm fresh broiler chicken", category: "Fish & Meat", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200&q=80" },
  { id: 107, name: "Mutton (500g)", price: 380, description: "Fresh local goat mutton", category: "Fish & Meat", image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=200&q=80" },
  { id: 108, name: "Crab (500g)", price: 300, description: "Fresh coastal crabs", category: "Fish & Meat", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&q=80" },
  { id: 109, name: "Mackerel/Bangda (500g)", price: 120, description: "Fresh bangda fish for fry", category: "Fish & Meat", image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=200&q=80" },
  { id: 110, name: "Hilsa Fish (500g)", price: 220, description: "Tender hilsa from coastal waters", category: "Fish & Meat", image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=200&q=80" },
  { id: 111, name: "Dried Fish (250g)", price: 90, description: "Sun-dried Bhatkal style fish", category: "Fish & Meat", image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=200&q=80" },
  { id: 112, name: "Chicken Liver (500g)", price: 100, description: "Fresh chicken liver cleaned", category: "Fish & Meat", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200&q=80" },
  { id: 113, name: "Bombay Duck (500g)", price: 130, description: "Fresh Bombil fish for fry", category: "Fish & Meat", image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=200&q=80" },
  { id: 114, name: "Lobster (1 pc)", price: 450, description: "Fresh whole lobster from sea", category: "Fish & Meat", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&q=80" },
  { id: 115, name: "Clams/Tisrya (500g)", price: 80, description: "Fresh clams cleaned", category: "Fish & Meat", image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=200&q=80" },

  // Fruits & Veg (15)
  { id: 201, name: "Fresh Coconut", price: 25, description: "Tender coconut from Bhatkal farms", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1581375074612-d1fd0e661aeb?w=200&q=80" },
  { id: 202, name: "Banana (dozen)", price: 40, description: "Local Bhatkal nendran bananas", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=200&q=80" },
  { id: 203, name: "Tomatoes (1kg)", price: 30, description: "Farm fresh ripe tomatoes", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1546470427-227c9e60c98e?w=200&q=80" },
  { id: 204, name: "Onions (1kg)", price: 35, description: "Fresh red onions", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=200&q=80" },
  { id: 205, name: "Potatoes (1kg)", price: 28, description: "Fresh potatoes from farm", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?w=200&q=80" },
  { id: 206, name: "Spinach (bunch)", price: 20, description: "Fresh green spinach leaves", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=200&q=80" },
  { id: 207, name: "Brinjal/Eggplant (500g)", price: 25, description: "Fresh purple brinjal", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=200&q=80" },
  { id: 208, name: "Drumstick (2 pcs)", price: 20, description: "Fresh moringa drumsticks", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=200&q=80" },
  { id: 209, name: "Green Chillies (100g)", price: 15, description: "Spicy fresh green chillies", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=200&q=80" },
  { id: 210, name: "Curry Leaves (bunch)", price: 10, description: "Fresh aromatic curry leaves", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=200&q=80" },
  { id: 211, name: "Bitter Gourd (500g)", price: 30, description: "Fresh karela from local farms", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=200&q=80" },
  { id: 212, name: "Raw Mango (2 pcs)", price: 30, description: "Sour raw mangoes for pickle", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1546470427-227c9e60c98e?w=200&q=80" },
  { id: 213, name: "Jackfruit (slice)", price: 40, description: "Fresh ripe jackfruit slices", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=200&q=80" },
  { id: 214, name: "Garlic (100g)", price: 25, description: "Fresh local garlic pods", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?w=200&q=80" },
  { id: 215, name: "Ginger (100g)", price: 20, description: "Fresh aromatic ginger root", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=200&q=80" },

  // Grocery & Staples (15)
  { id: 301, name: "Coconut Oil (1L)", price: 160, description: "Pure cold-pressed coconut oil", category: "Grocery", image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200&q=80" },
  { id: 302, name: "Sona Masoori Rice (5kg)", price: 280, description: "Premium quality rice", category: "Grocery", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&q=80" },
  { id: 303, name: "Whole Wheat Atta (5kg)", price: 220, description: "Fresh ground wheat flour", category: "Grocery", image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=200&q=80" },
  { id: 304, name: "Sugar (1kg)", price: 45, description: "Pure white refined sugar", category: "Grocery", image: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=200&q=80" },
  { id: 305, name: "Toor Dal (1kg)", price: 130, description: "Premium split pigeon peas", category: "Grocery", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&q=80" },
  { id: 306, name: "Chana Dal (1kg)", price: 110, description: "Split Bengal gram dal", category: "Grocery", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&q=80" },
  { id: 307, name: "Mustard Seeds (100g)", price: 20, description: "Black mustard seeds for tempering", category: "Grocery", image: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=200&q=80" },
  { id: 308, name: "Turmeric Powder (100g)", price: 35, description: "Pure haldi powder", category: "Grocery", image: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=200&q=80" },
  { id: 309, name: "Red Chilli Powder (100g)", price: 40, description: "Spicy red chilli powder", category: "Grocery", image: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=200&q=80" },
  { id: 310, name: "Sunflower Oil (1L)", price: 130, description: "Refined sunflower cooking oil", category: "Grocery", image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200&q=80" },
  { id: 311, name: "Salt (1kg)", price: 20, description: "Iodized table salt", category: "Grocery", image: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=200&q=80" },
  { id: 312, name: "Urad Dal (500g)", price: 70, description: "Black gram for idli & dosa", category: "Grocery", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&q=80" },
  { id: 313, name: "Coriander Powder (100g)", price: 30, description: "Fresh ground coriander", category: "Grocery", image: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=200&q=80" },
  { id: 314, name: "Garam Masala (50g)", price: 45, description: "Whole spice blend", category: "Grocery", image: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=200&q=80" },
  { id: 315, name: "Tamarind (200g)", price: 30, description: "Sour tamarind block", category: "Grocery", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=200&q=80" },

  // Dairy (10)
  { id: 401, name: "Full Cream Milk (1L)", price: 55, description: "Fresh pasteurized milk daily", category: "Dairy", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200&q=80" },
  { id: 402, name: "Farm Eggs (12 pcs)", price: 90, description: "Fresh country eggs", category: "Dairy", image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=200&q=80" },
  { id: 403, name: "Fresh Curd (500g)", price: 40, description: "Thick homestyle curd", category: "Dairy", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200&q=80" },
  { id: 404, name: "Amul Butter (100g)", price: 55, description: "Creamy salted butter", category: "Dairy", image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=200&q=80" },
  { id: 405, name: "Paneer (200g)", price: 80, description: "Fresh soft cottage cheese", category: "Dairy", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200&q=80" },
  { id: 406, name: "Coconut Milk (200ml)", price: 45, description: "Pure fresh coconut milk", category: "Dairy", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200&q=80" },
  { id: 407, name: "Ghee (250g)", price: 180, description: "Pure desi cow ghee", category: "Dairy", image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=200&q=80" },
  { id: 408, name: "Lassi (500ml)", price: 40, description: "Fresh sweet/salted lassi", category: "Dairy", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200&q=80" },
  { id: 409, name: "Cheese Slices (10 pcs)", price: 70, description: "Processed cheese slices", category: "Dairy", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200&q=80" },
  { id: 410, name: "Buttermilk (500ml)", price: 25, description: "Fresh spiced buttermilk", category: "Dairy", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200&q=80" },

  // Bakery (10)
  { id: 501, name: "Banana Bun (6 pcs)", price: 60, description: "Bhatkal's iconic sweet banana buns", category: "Bakery", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200&q=80" },
  { id: 502, name: "Bread Loaf", price: 40, description: "Fresh soft white bread", category: "Bakery", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200&q=80" },
  { id: 503, name: "Godi Halwa (200g)", price: 80, description: "Traditional Bhatkali wheat halwa", category: "Bakery", image: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=200&q=80" },
  { id: 504, name: "Soft Buns (6 pcs)", price: 30, description: "Fresh soft dinner buns", category: "Bakery", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&q=80" },
  { id: 505, name: "Rusk (200g)", price: 35, description: "Crispy tea rusk biscuits", category: "Bakery", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&q=80" },
  { id: 506, name: "Coconut Pudding", price: 60, description: "Traditional Bhatkali coconut dessert", category: "Bakery", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200&q=80" },
  { id: 507, name: "Cake Slice", price: 50, description: "Fresh bakery cake slice", category: "Bakery", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&q=80" },
  { id: 508, name: "Pav (6 pcs)", price: 25, description: "Soft Mumbai-style pav buns", category: "Bakery", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200&q=80" },
  { id: 509, name: "Khara Biscuit (200g)", price: 30, description: "Spicy crispy biscuits", category: "Bakery", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&q=80" },
  { id: 510, name: "Nan Khatai (200g)", price: 45, description: "Traditional shortbread cookies", category: "Bakery", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&q=80" },

  // Snacks (10)
  { id: 601, name: "Lays Chips (pack)", price: 20, description: "Classic salted potato chips", category: "Snacks", image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=200&q=80" },
  { id: 602, name: "Biscuits (200g)", price: 25, description: "Glucose biscuits pack", category: "Snacks", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&q=80" },
  { id: 603, name: "Mixture (200g)", price: 40, description: "Spicy south Indian mixture snack", category: "Snacks", image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=200&q=80" },
  { id: 604, name: "Murukku (200g)", price: 45, description: "Crispy rice flour murukku", category: "Snacks", image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=200&q=80" },
  { id: 605, name: "Peanuts (200g)", price: 30, description: "Roasted salted peanuts", category: "Snacks", image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=200&q=80" },
  { id: 606, name: "Popcorn (pack)", price: 30, description: "Buttery microwave popcorn", category: "Snacks", image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=200&q=80" },
  { id: 607, name: "Kurkure (pack)", price: 20, description: "Spicy masala puffed snack", category: "Snacks", image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=200&q=80" },
  { id: 608, name: "Chakli (200g)", price: 50, description: "Crispy rice flour chakli", category: "Snacks", image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=200&q=80" },
  { id: 609, name: "Choco Pie (6 pcs)", price: 60, description: "Soft marshmallow choco pies", category: "Snacks", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&q=80" },
  { id: 610, name: "Namkeen Mix (200g)", price: 35, description: "Crispy savory namkeen mix", category: "Snacks", image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=200&q=80" },

  // Drinks (10)
  { id: 701, name: "Coca Cola (2L)", price: 60, description: "Chilled cola bottle", category: "Drinks", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=200&q=80" },
  { id: 702, name: "Sprite (750ml)", price: 40, description: "Chilled lemon lime drink", category: "Drinks", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=200&q=80" },
  { id: 703, name: "Water (5L)", price: 35, description: "Packaged drinking water", category: "Drinks", image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=200&q=80" },
  { id: 704, name: "Tropicana Juice (1L)", price: 90, description: "Mixed fruit juice tetrapack", category: "Drinks", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=200&q=80" },
  { id: 705, name: "Rooh Afza (750ml)", price: 180, description: "Rose sherbet syrup", category: "Drinks", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=200&q=80" },
  { id: 706, name: "Coconut Water (1 pc)", price: 30, description: "Fresh tender coconut water", category: "Drinks", image: "https://images.unsplash.com/photo-1581375074612-d1fd0e661aeb?w=200&q=80" },
  { id: 707, name: "Mango Juice (200ml)", price: 25, description: "Thick alphonso mango juice", category: "Drinks", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=200&q=80" },
  { id: 708, name: "Green Tea (25 bags)", price: 80, description: "Organic green tea bags", category: "Drinks", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200&q=80" },
  { id: 709, name: "Nescafe (50g)", price: 120, description: "Instant coffee powder", category: "Drinks", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200&q=80" },
  { id: 710, name: "Red Bull (250ml)", price: 110, description: "Energy drink can", category: "Drinks", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=200&q=80" },

  // Household (10)
  { id: 801, name: "Surf Excel (1kg)", price: 130, description: "Laundry detergent powder", category: "Household", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80" },
  { id: 802, name: "Vim Dishwash (500g)", price: 60, description: "Dish cleaning bar/liquid", category: "Household", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80" },
  { id: 803, name: "Dettol Soap (3 pcs)", price: 90, description: "Antiseptic bathing soap", category: "Household", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80" },
  { id: 804, name: "Toothpaste (150g)", price: 55, description: "Colgate/Pepsodent paste", category: "Household", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80" },
  { id: 805, name: "Shampoo (200ml)", price: 120, description: "Hair care shampoo", category: "Household", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80" },
  { id: 806, name: "Mosquito Coil (10 pcs)", price: 40, description: "Night protection coils", category: "Household", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80" },
  { id: 807, name: "Phenyl (500ml)", price: 45, description: "Floor cleaning liquid", category: "Household", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80" },
  { id: 808, name: "Tissue Paper (200 sheets)", price: 50, description: "Soft facial tissue box", category: "Household", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80" },
  { id: 809, name: "Match Box (10 pcs)", price: 20, description: "Safety match boxes", category: "Household", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80" },
  { id: 810, name: "Agarbatti (100 sticks)", price: 30, description: "Fragrant incense sticks", category: "Household", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80" },

  // Personal Care (5)
  { id: 901, name: "Sunscreen SPF50 (50g)", price: 180, description: "Beach sunscreen lotion", category: "Personal Care", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80" },
  { id: 902, name: "Face Wash (100ml)", price: 90, description: "Gentle daily face wash", category: "Personal Care", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80" },
  { id: 903, name: "Hand Sanitizer (100ml)", price: 60, description: "70% alcohol hand sanitizer", category: "Personal Care", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80" },
  { id: 904, name: "Coconut Hair Oil (200ml)", price: 80, description: "Pure coconut hair oil", category: "Personal Care", image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200&q=80" },
  { id: 905, name: "Deodorant (150ml)", price: 150, description: "Long-lasting body spray", category: "Personal Care", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80" },
];

const foodCategories = ["All", "Biryani", "Seafood", "Arabian", "South Indian", "Juice & Cafe", "Bakery", "Fast Food", "North Indian", "Multi-Cuisine"];
const groceryCategories = ["All", "Fish & Meat", "Fruits & Veg", "Grocery", "Dairy", "Bakery", "Snacks", "Drinks", "Household", "Personal Care"];

const categoryImages = {
  "Biryani": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=120&q=80",
  "Seafood": "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=120&q=80",
  "Arabian": "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=120&q=80",
  "South Indian": "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=120&q=80",
  "Juice & Cafe": "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=120&q=80",
  "Bakery": "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=120&q=80",
  "Fast Food": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=120&q=80",
  "North Indian": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=120&q=80",
  "Multi-Cuisine": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=120&q=80",
  "Fish & Meat": "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=120&q=80",
  "Fruits & Veg": "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=120&q=80",
  "Grocery": "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=120&q=80",
  "Dairy": "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=120&q=80",
  "Drinks": "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=120&q=80",
  "Snacks": "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=120&q=80",
  "Household": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=120&q=80",
  "Personal Care": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=120&q=80",
};

const deliveryPartner = { name: "Mohammed Riyaz", phone: "+91 98765 43210", rating: 4.8, trips: 1243, vehicle: "Honda Activa • KA-15 AB 1234", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" };

const chatResponses = { "hello": "Hi! 👋 Welcome to Speedo Help Centre!", "hi": "Hi there! 👋 How can I help?", "order": "Your order is being prepared 🛵 and will be picked up shortly!", "delivery": "Deliveries in Bhatkal take 20-45 minutes.", "cancel": "You can cancel within 2 minutes of placing the order.", "refund": "Refunds are processed in 5-7 business days 💰", "payment": "We accept UPI, Cards, Net Banking and Cash on Delivery.", "help": "I can help with: orders, cancellations, refunds, payments, delivery.", "discount": "Spin the 🎰 Spin & Win wheel for exclusive discounts!", "offer": "Check the Spin & Win game for exclusive offers!", "partner": "Deliver with Speedo! Contact partner@speedo.in 🛵", "track": "After placing order, use the live tracking page to see your delivery partner!", "contact": "Reach us at help@speedo.in or 1800-SPEEDO. 24/7 support!" };

const SPIN_OFFERS = [
  { label: "20% OFF", value: "SPEEDO20", color: "#4f46e5" },
  { label: "Free Delivery", value: "FREEDEL", color: "#10b981" },
  { label: "₹50 OFF", value: "FLAT50", color: "#f59e0b" },
  { label: "Try Again", value: null, color: "#6b7280" },
  { label: "30% OFF", value: "SPEEDO30", color: "#ef4444" },
  { label: "₹100 OFF", value: "FLAT100", color: "#8b5cf6" },
  { label: "Try Again", value: null, color: "#9ca3af" },
  { label: "15% OFF", value: "SPEEDO15", color: "#ec4899" },
];

const offerPosters = [
  { title: "🐟 Fresh Catch Daily!", sub: "Order seafood before 2 PM for guaranteed freshness", bg: "linear-gradient(135deg,#0ea5e9,#0284c7)", code: "FRESH20" },
  { title: "🍛 Bhatkali Biryani Fest!", sub: "Authentic Shayyo & Mutton Biryani — Order now!", bg: "linear-gradient(135deg,#f59e0b,#d97706)", code: "BIRYANI25" },
  { title: "🌙 Late Night Special", sub: "Orders after 9 PM get FREE delivery!", bg: "linear-gradient(135deg,#8b5cf6,#6d28d9)", code: "FREEDEL" },
];

export default function App() {
  const [page, setPage] = useState('splash');
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [cart, setCart] = useState([]);
  const [cartType, setCartType] = useState('food');
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [vegOnly, setVegOnly] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [groceryCategory, setGroceryCategory] = useState('All');
  const [showChat, setShowChat] = useState(false);
  const [chatMessages, setChatMessages] = useState([{ from: 'bot', text: "👋 Hi! I'm Speedo Assistant. How can I help?" }]);
  const [chatInput, setChatInput] = useState('');
  const [trackStep, setTrackStep] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [spinAngle, setSpinAngle] = useState(0);
  const [wonOffer, setWonOffer] = useState(null);
  const [showSpin, setShowSpin] = useState(false);
  const [coupon, setCoupon] = useState('');
  const [sortBy, setSortBy] = useState('rating');
  const [filterOpen, setFilterOpen] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [maxTime, setMaxTime] = useState(60);
  const [freeDeliveryOnly, setFreeDeliveryOnly] = useState(false);
  const [splashDone, setSplashDone] = useState(false);
  const [grocerySearch, setGrocerySearch] = useState('');
  const chatEndRef = useRef(null);

  // SPLASH SCREEN TIMER
  useEffect(() => {
    if (page === 'splash') {
      const t = setTimeout(() => { setSplashDone(true); setTimeout(() => setPage('home'), 600); }, 2800);
      return () => clearTimeout(t);
    }
  }, [page]);

  useEffect(() => {
    if (orderPlaced) {
      const interval = setInterval(() => setTrackStep(s => s < 4 ? s + 1 : 4), 4000);
      return () => clearInterval(interval);
    }
  }, [orderPlaced]);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [chatMessages]);

  const addToCart = (item) => setCart(prev => { const e = prev.find(c => c.id === item.id); return e ? prev.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c) : [...prev, { ...item, qty: 1 }]; });
  const removeFromCart = (item) => setCart(prev => { const e = prev.find(c => c.id === item.id); return e.qty === 1 ? prev.filter(c => c.id !== item.id) : prev.map(c => c.id === item.id ? { ...c, qty: c.qty - 1 } : c); });
  const getQty = (id) => cart.find(c => c.id === id)?.qty || 0;

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const deliveryFee = cartTotal > 0 ? (coupon === 'FREEDEL' ? 0 : 30) : 0;
  const discount = coupon === 'SPEEDO20' ? Math.round(cartTotal * 0.2) : coupon === 'SPEEDO30' ? Math.round(cartTotal * 0.3) : coupon === 'SPEEDO15' ? Math.round(cartTotal * 0.15) : coupon === 'FLAT50' ? 50 : coupon === 'FLAT100' ? 100 : coupon === 'FRESH20' ? Math.round(cartTotal * 0.2) : coupon === 'BIRYANI25' ? Math.round(cartTotal * 0.25) : 0;
  const taxes = Math.round(cartTotal * 0.05);
  const finalTotal = Math.max(0, cartTotal - discount) + deliveryFee + taxes;

  const sendChat = () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput.toLowerCase().trim();
    const newMsgs = [...chatMessages, { from: 'user', text: chatInput }];
    const key = Object.keys(chatResponses).find(k => userMsg.includes(k));
    setChatMessages([...newMsgs, { from: 'bot', text: key ? chatResponses[key] : "Try asking about orders, delivery, refunds, or discounts! 😊" }]);
    setChatInput('');
  };

  const spinWheel = () => {
    if (spinning) return;
    setSpinning(true); setWonOffer(null);
    const idx = Math.floor(Math.random() * SPIN_OFFERS.length);
    setSpinAngle(prev => prev + 360 * 5 + idx * (360 / SPIN_OFFERS.length));
    setTimeout(() => { setSpinning(false); setWonOffer(SPIN_OFFERS[idx]); if (SPIN_OFFERS[idx].value) setCoupon(SPIN_OFFERS[idx].value); }, 4000);
  };

  // Filtering + Sorting
  let filteredRestaurants = restaurants.filter(r => {
    const ms = r.name.toLowerCase().includes(search.toLowerCase()) || r.cuisine.toLowerCase().includes(search.toLowerCase());
    const mc = activeCategory === 'All' || r.category === activeCategory;
    const mr = r.rating >= minRating;
    const mt = parseInt(r.time) <= maxTime;
    const fd = !freeDeliveryOnly || r.deliveryFee === 'Free';
    const mv = !vegOnly;
    return ms && mc && mr && mt && fd && mv;
  });
  if (sortBy === 'rating') filteredRestaurants = [...filteredRestaurants].sort((a, b) => b.rating - a.rating);
  if (sortBy === 'time') filteredRestaurants = [...filteredRestaurants].sort((a, b) => parseInt(a.time) - parseInt(b.time));
  if (sortBy === 'price') filteredRestaurants = [...filteredRestaurants].sort((a, b) => a.startingPrice - b.startingPrice);

  const filteredGrocery = groceryItems.filter(g => (groceryCategory === 'All' || g.category === groceryCategory) && (g.name.toLowerCase().includes(grocerySearch.toLowerCase()) || g.description.toLowerCase().includes(grocerySearch.toLowerCase())));

  const currentMenu = menuMap[selectedRestaurant?.id] || menuMap.default;

  const s = {
    app: { fontFamily: "'Segoe UI', Arial, sans-serif", minHeight: '100vh', background: '#f8f8ff', margin: 0 },
    nav: { background: 'rgba(255,255,255,0.97)', padding: '0 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'absolute', top: 0, left: 0, right: 0, zIndex: 100, height: '66px' },
    stickyNav: { background: '#fff', padding: '0 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 8px rgba(79,70,229,0.1)', position: 'sticky', top: 0, zIndex: 100, height: '60px' },
    logo: { color: BLUE, fontSize: '22px', fontWeight: '900', cursor: 'pointer' },
    navRight: { display: 'flex', alignItems: 'center', gap: '16px' },
    cartBtn: { background: BLUE, color: '#fff', border: 'none', padding: '9px 18px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700', fontSize: '13px' },
    outlineBtn: { background: '#fff', color: BLUE, border: `2px solid ${BLUE}`, padding: '9px 18px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700', fontSize: '13px' },
    hero: { background: `linear-gradient(135deg, ${BLUE} 0%, ${BLUE_DARK} 100%)`, padding: '0 32px', minHeight: '460px', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', overflow: 'hidden' },
    section: { padding: '24px 32px', maxWidth: '1200px', margin: '0 auto' },
    sectionTitle: { fontSize: '19px', fontWeight: '800', color: '#1e1b4b', marginBottom: '14px' },
    categoryRow: { display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '8px', marginBottom: '16px' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '18px' },
    card: { background: '#fff', borderRadius: '16px', overflow: 'hidden', cursor: 'pointer', boxShadow: '0 2px 8px rgba(79,70,229,0.08)', transition: 'transform 0.2s, box-shadow 0.2s' },
    ratingBadge: { background: '#48c774', color: '#fff', padding: '3px 7px', borderRadius: '6px', fontSize: '11px', fontWeight: '700', display: 'inline-flex', alignItems: 'center', gap: '2px' },
    menuCard: { background: '#fff', borderRadius: '14px', padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 1px 6px rgba(79,70,229,0.07)', marginBottom: '10px' },
    groceryCard: { background: '#fff', borderRadius: '14px', padding: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: '0 1px 6px rgba(79,70,229,0.07)', textAlign: 'center' },
    addBtn: { background: '#fff', color: BLUE, border: `2px solid ${BLUE}`, padding: '6px 14px', borderRadius: '8px', cursor: 'pointer', fontWeight: '800', fontSize: '13px' },
    qtyBox: { display: 'flex', alignItems: 'center', gap: '8px', border: `2px solid ${BLUE}`, borderRadius: '8px', padding: '3px 8px' },
    qtyBtn: { background: 'none', color: BLUE, border: 'none', cursor: 'pointer', fontWeight: '900', fontSize: '17px', lineHeight: 1 },
    cartBar: { position: 'fixed', bottom: '20px', left: '50%', transform: 'translateX(-50%)', background: BLUE, color: '#fff', padding: '13px 24px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '88%', maxWidth: '460px', boxShadow: '0 8px 24px rgba(79,70,229,0.4)', cursor: 'pointer', zIndex: 99 },
    placeBtn: { background: BLUE, color: '#fff', border: 'none', width: '100%', padding: '13px', borderRadius: '12px', fontSize: '14px', fontWeight: '700', cursor: 'pointer', marginTop: '14px' },
    billRow: { display: 'flex', justifyContent: 'space-between', padding: '6px 0', color: '#3d4152', fontSize: '13px' },
  };

  // ── SPLASH SCREEN ──────────────────────────────────────────────────────────
  if (page === 'splash') return (
    <div style={{ position: 'fixed', inset: 0, background: `linear-gradient(135deg, ${BLUE}, ${BLUE_DARK})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 9999, transition: 'opacity 0.6s', opacity: splashDone ? 0 : 1 }}>
      <div style={{ fontSize: '80px', animation: 'bounce 0.8s infinite alternate' }}>⚡</div>
      <h1 style={{ color: '#fff', fontSize: '48px', fontWeight: '900', margin: '12px 0 4px', letterSpacing: '-2px' }}>Speedo</h1>
      <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '16px' }}>Bhatkal's #1 Food Delivery App</p>
      <div style={{ marginTop: '40px', display: 'flex', gap: '8px' }}>
        {[0,1,2].map(i => <div key={i} style={{ width: '8px', height: '8px', borderRadius: '50%', background: i === 0 ? '#fff' : 'rgba(255,255,255,0.4)', animation: `pulse${i} 1.2s ${i*0.2}s infinite` }} />)}
      </div>
      <style>{`@keyframes bounce{from{transform:translateY(0)}to{transform:translateY(-20px)}} @keyframes pulse0{0%,100%{opacity:1}50%{opacity:0.3}} @keyframes pulse1{0%,100%{opacity:0.3}50%{opacity:1}} @keyframes pulse2{0%,100%{opacity:0.3}50%{opacity:0.6}}`}</style>
    </div>
  );

  // ── SPIN MODAL ─────────────────────────────────────────────────────────────
  const SpinModal = () => {
    const seg = 360 / SPIN_OFFERS.length;
    return (
      <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ background: '#fff', borderRadius: '24px', padding: '28px', maxWidth: '380px', width: '92%', textAlign: 'center' }}>
          <h2 style={{ color: BLUE, margin: '0 0 4px' }}>🎰 Spin & Win!</h2>
          <p style={{ color: '#6b7280', fontSize: '13px', marginBottom: '20px' }}>Spin to win exclusive Speedo discounts!</p>
          <div style={{ position: 'relative', width: '240px', height: '240px', margin: '0 auto 16px' }}>
            <svg width="240" height="240" style={{ transform: `rotate(${spinAngle}deg)`, transition: spinning ? 'transform 4s cubic-bezier(0.17,0.67,0.12,0.99)' : 'none', borderRadius: '50%', boxShadow: '0 4px 24px rgba(79,70,229,0.3)' }}>
              {SPIN_OFFERS.map((offer, i) => {
                const sa = (i * seg - 90) * (Math.PI / 180), ea = ((i + 1) * seg - 90) * (Math.PI / 180);
                const x1 = 120 + 120 * Math.cos(sa), y1 = 120 + 120 * Math.sin(sa);
                const x2 = 120 + 120 * Math.cos(ea), y2 = 120 + 120 * Math.sin(ea);
                const mx = 120 + 78 * Math.cos((sa + ea) / 2), my = 120 + 78 * Math.sin((sa + ea) / 2);
                return <g key={i}><path d={`M120,120 L${x1},${y1} A120,120 0 0,1 ${x2},${y2} Z`} fill={offer.color} stroke="#fff" strokeWidth="2" /><text x={mx} y={my} textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold" transform={`rotate(${i * seg + seg / 2}, ${mx}, ${my})`}>{offer.label}</text></g>;
              })}
              <circle cx="120" cy="120" r="18" fill="#fff" stroke={BLUE} strokeWidth="3" />
            </svg>
            <div style={{ position: 'absolute', top: '-10px', left: '50%', transform: 'translateX(-50%)', fontSize: '22px' }}>▼</div>
          </div>
          {wonOffer && <div style={{ background: wonOffer.value ? BLUE_LIGHT : '#f3f4f6', borderRadius: '12px', padding: '10px', marginBottom: '12px' }}>{wonOffer.value ? <><p style={{ color: BLUE, fontWeight: '800', margin: 0 }}>🎉 {wonOffer.label} Won!</p><p style={{ color: '#6b7280', fontSize: '12px', margin: '3px 0 0' }}>Coupon <b>{wonOffer.value}</b> applied!</p></> : <p style={{ color: '#6b7280', margin: 0, fontSize: '13px' }}>Better luck next time! 😊</p>}</div>}
          <button onClick={spinWheel} disabled={spinning} style={{ ...s.placeBtn, marginTop: 0, opacity: spinning ? 0.6 : 1 }}>{spinning ? '🌀 Spinning...' : '🎰 Spin!'}</button>
          <button onClick={() => setShowSpin(false)} style={{ background: 'none', border: 'none', color: '#6b7280', cursor: 'pointer', marginTop: '10px', fontSize: '13px' }}>Close</button>
        </div>
      </div>
    );
  };

  // ── CHATBOT ────────────────────────────────────────────────────────────────
  const Chatbot = () => (
    <div style={{ position: 'fixed', bottom: '84px', right: '20px', width: '300px', background: '#fff', borderRadius: '20px', boxShadow: '0 8px 32px rgba(79,70,229,0.2)', zIndex: 998, overflow: 'hidden' }}>
      <div style={{ background: BLUE, padding: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div><p style={{ color: '#fff', fontWeight: '800', margin: 0, fontSize: '14px' }}>⚡ Speedo Help</p><p style={{ color: 'rgba(255,255,255,0.8)', margin: 0, fontSize: '11px' }}>🟢 Online</p></div>
        <button onClick={() => setShowChat(false)} style={{ background: 'none', border: 'none', color: '#fff', fontSize: '18px', cursor: 'pointer' }}>×</button>
      </div>
      <div style={{ height: '220px', overflowY: 'auto', padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {chatMessages.map((msg, i) => <div key={i} style={{ display: 'flex', justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start' }}><div style={{ background: msg.from === 'user' ? BLUE : '#f3f4f6', color: msg.from === 'user' ? '#fff' : '#1e1b4b', padding: '8px 12px', borderRadius: msg.from === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px', maxWidth: '80%', fontSize: '12px', lineHeight: 1.4 }}>{msg.text}</div></div>)}
        <div ref={chatEndRef} />
      </div>
      <div style={{ padding: '6px 10px', borderTop: '1px solid #f0f0f0', display: 'flex', flexWrap: 'wrap', gap: '5px', background: '#fafafa' }}>
        {["order", "delivery", "refund", "discount"].map(q => <button key={q} onClick={() => { const m = [...chatMessages, { from: 'user', text: q }]; const k = Object.keys(chatResponses).find(k => q.includes(k)); setChatMessages([...m, { from: 'bot', text: k ? chatResponses[k] : "Try asking about orders!" }]); }} style={{ background: BLUE_LIGHT, color: BLUE, border: 'none', borderRadius: '20px', padding: '3px 9px', fontSize: '11px', cursor: 'pointer', fontWeight: '600' }}>{q}</button>)}
      </div>
      <div style={{ padding: '10px', borderTop: '1px solid #f0f0f0', display: 'flex', gap: '6px' }}>
        <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendChat()} placeholder="Type a message..." style={{ flex: 1, border: '1px solid #e0e0f0', borderRadius: '20px', padding: '7px 12px', outline: 'none', fontSize: '12px' }} />
        <button onClick={sendChat} style={{ background: BLUE, color: '#fff', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', fontSize: '14px' }}>→</button>
      </div>
    </div>
  );

  const ChatFloatBtn = () => <button onClick={() => setShowChat(!showChat)} style={{ position: 'fixed', bottom: '20px', right: '20px', background: BLUE, color: '#fff', border: 'none', borderRadius: '50%', width: '52px', height: '52px', fontSize: '22px', cursor: 'pointer', boxShadow: '0 4px 16px rgba(79,70,229,0.4)', zIndex: 997 }}>💬</button>;

  // ── ORDER TRACKING ─────────────────────────────────────────────────────────
  const trackSteps = [
    { icon: '✅', label: 'Order Confirmed', desc: 'Restaurant accepted your order' },
    { icon: '👨‍🍳', label: 'Being Prepared', desc: 'Chef is cooking your food' },
    { icon: '🛵', label: 'Out for Delivery', desc: `${deliveryPartner.name} is on the way` },
    { icon: '📍', label: 'Almost There', desc: '2 mins from your location' },
    { icon: '🎉', label: 'Delivered!', desc: 'Enjoy your meal!' },
  ];

  if (orderPlaced) return (
    <div style={s.app}>
      <div style={s.stickyNav}><span style={s.logo} onClick={() => { setPage('home'); setOrderPlaced(false); setCart([]); setTrackStep(0); }}>⚡ Speedo</span></div>
      <div style={{ maxWidth: '640px', margin: '0 auto', padding: '28px 20px' }}>
        <h2 style={{ color: '#1e1b4b', fontWeight: '900' }}>🛵 Live Order Tracking</h2>
        <div style={{ background: 'linear-gradient(135deg,#e0e7ff,#ede9fe)', borderRadius: '18px', height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', marginBottom: '16px' }}>
          <div style={{ position: 'absolute', inset: 0, opacity: 0.12, backgroundImage: 'repeating-linear-gradient(0deg,#4f46e5 0px,transparent 1px,transparent 36px),repeating-linear-gradient(90deg,#4f46e5 0px,transparent 1px,transparent 36px)' }} />
          <div style={{ textAlign: 'center', zIndex: 1 }}>
            <div style={{ fontSize: '44px' }}>🗺️</div>
            <p style={{ color: BLUE, fontWeight: '700', margin: '6px 0 0', fontSize: '14px' }}>📍 Bhatkal, Karnataka</p>
            <p style={{ color: '#6b7280', fontSize: '12px', margin: '3px 0 0' }}>{trackStep < 2 ? 'Locating partner...' : trackStep < 4 ? `🛵 ${deliveryPartner.name} is heading to you` : '✅ Delivered!'}</p>
            <div style={{ background: '#fff', borderRadius: '10px', padding: '6px 14px', marginTop: '8px', display: 'inline-block', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>
              <span style={{ color: BLUE, fontWeight: '700', fontSize: '12px' }}>{['⏱ 35 mins', '⏱ 28 mins', '⏱ 18 mins', '⏱ 2 mins', '✅ Delivered!'][trackStep]}</span>
            </div>
          </div>
        </div>
        <div style={{ background: '#fff', borderRadius: '14px', padding: '14px', boxShadow: '0 2px 8px rgba(79,70,229,0.08)', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <img src={deliveryPartner.photo} alt="" style={{ width: '54px', height: '54px', borderRadius: '50%', objectFit: 'cover' }} />
          <div style={{ flex: 1 }}>
            <p style={{ margin: 0, fontWeight: '800', color: '#1e1b4b', fontSize: '15px' }}>{deliveryPartner.name}</p>
            <p style={{ margin: '2px 0', color: '#6b7280', fontSize: '12px' }}>🛵 {deliveryPartner.vehicle}</p>
            <p style={{ margin: '2px 0', color: '#6b7280', fontSize: '12px' }}>⭐ {deliveryPartner.rating} · {deliveryPartner.trips} trips</p>
          </div>
          <div style={{ display: 'flex', gap: '6px' }}>
            <div style={{ background: '#10b981', color: '#fff', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', cursor: 'pointer' }}>📞</div>
            <div style={{ background: BLUE, color: '#fff', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', cursor: 'pointer' }} onClick={() => setShowChat(true)}>💬</div>
          </div>
        </div>
        <div style={{ background: '#fff', borderRadius: '14px', padding: '16px', boxShadow: '0 2px 8px rgba(79,70,229,0.08)', marginBottom: '14px' }}>
          {trackSteps.map((step, i) => <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', opacity: i <= trackStep ? 1 : 0.3, marginBottom: i < 4 ? '12px' : 0 }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: i <= trackStep ? BLUE : '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: 0 }}>{step.icon}</div>
            <div style={{ flex: 1, paddingTop: '7px' }}><p style={{ margin: 0, fontWeight: '700', color: '#1e1b4b', fontSize: '13px' }}>{step.label}</p><p style={{ margin: '2px 0 0', color: '#6b7280', fontSize: '11px' }}>{step.desc}</p></div>
            {i === trackStep && <div style={{ background: BLUE_LIGHT, color: BLUE, fontSize: '10px', fontWeight: '700', padding: '3px 8px', borderRadius: '20px', whiteSpace: 'nowrap', marginTop: '8px' }}>In Progress</div>}
          </div>)}
        </div>
        <div style={{ background: '#fff', borderRadius: '14px', padding: '14px', boxShadow: '0 2px 8px rgba(79,70,229,0.08)' }}>
          <p style={{ margin: '0 0 8px', fontWeight: '700', color: '#1e1b4b', fontSize: '14px' }}>Bill Summary</p>
          <div style={s.billRow}><span>Items</span><span>₹{cartTotal}</span></div>
          {discount > 0 && <div style={{ ...s.billRow, color: '#10b981' }}><span>Discount ({coupon})</span><span>-₹{discount}</span></div>}
          <div style={s.billRow}><span>Delivery</span><span>₹{deliveryFee}</span></div>
          <div style={s.billRow}><span>GST</span><span>₹{taxes}</span></div>
          <hr style={{ border: 'none', borderTop: '1px solid #f4f4f4', margin: '6px 0' }} />
          <div style={{ ...s.billRow, fontWeight: '800', fontSize: '14px' }}><span>Total Paid</span><span style={{ color: BLUE }}>₹{finalTotal}</span></div>
        </div>
        <button style={s.placeBtn} onClick={() => { setPage('home'); setOrderPlaced(false); setCart([]); setTrackStep(0); setCoupon(''); }}>Back to Home</button>
      </div>
      {showChat && <Chatbot />}<ChatFloatBtn />
    </div>
  );

  // ── CART PAGE ──────────────────────────────────────────────────────────────
  if (page === 'cart') return (
    <div style={s.app}>
      <div style={s.stickyNav}><span style={s.logo} onClick={() => setPage('home')}>⚡ Speedo</span><button style={s.cartBtn} onClick={() => setPage(cartType === 'grocery' ? 'mart' : 'home')}>← Back</button></div>
      <div style={{ ...s.section, maxWidth: '640px' }}>
        <h2 style={s.sectionTitle}>Your Cart 🛒</h2>
        {cart.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '50px 20px' }}><div style={{ fontSize: '72px' }}>🛒</div><h3 style={{ color: '#1e1b4b' }}>Cart is empty</h3><button style={{ ...s.placeBtn, maxWidth: '200px', margin: '14px auto 0', display: 'block' }} onClick={() => setPage('home')}>Browse Now</button></div>
        ) : (
          <>
            <div style={{ background: '#fff', borderRadius: '14px', padding: '14px', boxShadow: '0 2px 8px rgba(79,70,229,0.08)' }}>
              {cart.map(item => (
                <div key={item.id} style={{ display: 'flex', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f4f4f4', gap: '10px' }}>
                  <img src={item.image} alt={item.name} style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '8px' }} />
                  <div style={{ flex: 1 }}><div style={{ fontWeight: '600', color: '#1e1b4b', fontSize: '13px' }}>{item.name}</div><div style={{ color: BLUE, fontWeight: '700', marginTop: '2px', fontSize: '12px' }}>₹{item.price}</div></div>
                  <div style={s.qtyBox}><button style={s.qtyBtn} onClick={() => removeFromCart(item)}>−</button><span style={{ fontWeight: '700', color: '#1e1b4b', minWidth: '14px', textAlign: 'center', fontSize: '13px' }}>{item.qty}</span><button style={s.qtyBtn} onClick={() => addToCart(item)}>+</button></div>
                  <div style={{ fontWeight: '700', color: '#1e1b4b', minWidth: '55px', textAlign: 'right', fontSize: '13px' }}>₹{item.price * item.qty}</div>
                </div>
              ))}
            </div>
            <div style={{ background: '#fff', borderRadius: '14px', padding: '14px', marginTop: '10px', boxShadow: '0 2px 8px rgba(79,70,229,0.08)' }}>
              <p style={{ margin: '0 0 8px', fontWeight: '700', color: '#1e1b4b', fontSize: '13px' }}>🎟️ Coupon Code</p>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input value={coupon} onChange={e => setCoupon(e.target.value.toUpperCase())} placeholder="Enter code (e.g. SPEEDO20)" style={{ flex: 1, border: `1.5px solid ${BLUE}`, borderRadius: '8px', padding: '8px 12px', outline: 'none', fontSize: '13px' }} />
                <button style={s.cartBtn} onClick={() => alert(coupon ? `✅ Coupon applied!` : 'Enter a code')}>Apply</button>
              </div>
              {coupon && <p style={{ color: '#10b981', fontWeight: '600', margin: '6px 0 0', fontSize: '12px' }}>✅ {coupon} applied!</p>}
              <p style={{ color: '#6b7280', fontSize: '11px', margin: '6px 0 0' }}>💡 Spin & Win on home page for free coupons!</p>
            </div>
            <div style={{ background: '#fff', borderRadius: '14px', padding: '14px', marginTop: '10px', boxShadow: '0 2px 8px rgba(79,70,229,0.08)' }}>
              <p style={{ margin: '0 0 8px', fontWeight: '700', color: '#1e1b4b', fontSize: '14px' }}>Bill Details</p>
              <div style={s.billRow}><span>Item Total</span><span>₹{cartTotal}</span></div>
              {discount > 0 && <div style={{ ...s.billRow, color: '#10b981' }}><span>Discount</span><span>-₹{discount}</span></div>}
              <div style={s.billRow}><span>Delivery</span><span>₹{deliveryFee}</span></div>
              <div style={s.billRow}><span>GST</span><span>₹{taxes}</span></div>
              <hr style={{ border: 'none', borderTop: '1px solid #f4f4f4', margin: '6px 0' }} />
              <div style={{ ...s.billRow, fontWeight: '800', fontSize: '14px' }}><span>To Pay</span><span style={{ color: BLUE }}>₹{finalTotal}</span></div>
            </div>
            <button style={s.placeBtn} onClick={() => setOrderPlaced(true)}>Place Order →</button>
          </>
        )}
      </div>
      {showChat && <Chatbot />}<ChatFloatBtn />
    </div>
  );

  // ── SPEEDO MART ────────────────────────────────────────────────────────────
  if (page === 'mart') return (
    <div style={s.app}>
      <div style={s.stickyNav}>
        <span style={s.logo} onClick={() => setPage('home')}>⚡ Speedo</span>
        <div style={s.navRight}>
          <span style={{ color: '#6b7280', fontSize: '12px' }}>📍 Bhatkal</span>
          <button style={s.cartBtn} onClick={() => { setCartType('grocery'); setPage('cart'); }}>🛒 {cartCount > 0 ? `${cartCount} items` : 'Cart'}</button>
        </div>
      </div>
      <div style={{ background: `linear-gradient(135deg,${BLUE},${BLUE_DARK})`, padding: '24px 32px' }}>
        <h2 style={{ color: '#fff', margin: 0, fontSize: '24px', fontWeight: '900' }}>🛒 Speedo Mart</h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '4px', fontSize: '13px' }}>100+ items · Delivered in 20-30 mins · Bhatkal</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#fff', borderRadius: '10px', padding: '10px 14px', marginTop: '14px', maxWidth: '400px' }}>
          <span>🔍</span>
          <input style={{ border: 'none', outline: 'none', fontSize: '13px', width: '100%' }} placeholder="Search groceries..." value={grocerySearch} onChange={e => setGrocerySearch(e.target.value)} />
        </div>
      </div>
      {/* Category images */}
      <div style={{ padding: '16px 32px 0' }}>
        <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '8px' }}>
          {groceryCategories.map(cat => (
            <div key={cat} onClick={() => setGroceryCategory(cat)} style={{ cursor: 'pointer', textAlign: 'center', flexShrink: 0 }}>
              {cat !== 'All' ? (
                <div style={{ width: '70px', height: '70px', borderRadius: '14px', overflow: 'hidden', border: groceryCategory === cat ? `3px solid ${BLUE}` : '3px solid transparent', transition: 'border 0.2s' }}>
                  <img src={categoryImages[cat]} alt={cat} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ) : (
                <div style={{ width: '70px', height: '70px', borderRadius: '14px', background: groceryCategory === 'All' ? BLUE : BLUE_LIGHT, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', border: groceryCategory === 'All' ? `3px solid ${BLUE}` : '3px solid transparent' }}>🛒</div>
              )}
              <p style={{ fontSize: '10px', fontWeight: '600', color: groceryCategory === cat ? BLUE : '#6b7280', margin: '4px 0 0', maxWidth: '70px' }}>{cat}</p>
            </div>
          ))}
        </div>
      </div>
      <div style={s.section}>
        <p style={{ ...s.sectionTitle, fontSize: '16px' }}>{groceryCategory === 'All' ? 'All Items' : groceryCategory} <span style={{ color: '#6b7280', fontWeight: '500', fontSize: '13px' }}>({filteredGrocery.length} items)</span></p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '12px' }}>
          {filteredGrocery.map(item => (
            <div key={item.id} style={s.groceryCard}>
              <img src={item.image} alt={item.name} style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '10px', marginBottom: '6px' }} />
              <div style={{ fontWeight: '700', fontSize: '12px', color: '#1e1b4b', lineHeight: 1.3 }}>{item.name}</div>
              <div style={{ color: '#6b7280', fontSize: '10px', margin: '3px 0' }}>{item.description}</div>
              <div style={{ color: BLUE, fontWeight: '800', fontSize: '13px', margin: '4px 0' }}>₹{item.price}</div>
              {getQty(item.id) === 0 ? <button style={{ ...s.addBtn, padding: '4px 12px', fontSize: '11px' }} onClick={() => addToCart(item)}>ADD +</button> : <div style={s.qtyBox}><button style={s.qtyBtn} onClick={() => removeFromCart(item)}>−</button><span style={{ fontWeight: '700', color: '#1e1b4b', fontSize: '12px' }}>{getQty(item.id)}</span><button style={s.qtyBtn} onClick={() => addToCart(item)}>+</button></div>}
            </div>
          ))}
        </div>
      </div>
      {cartCount > 0 && <div style={s.cartBar} onClick={() => { setCartType('grocery'); setPage('cart'); }}><div><span style={{ fontWeight: '700' }}>{cartCount} item{cartCount > 1 ? 's' : ''}</span> · ₹{cartTotal}</div><div style={{ fontWeight: '700' }}>View Cart →</div></div>}
      {showChat && <Chatbot />}<ChatFloatBtn />
    </div>
  );

  // ── MENU PAGE ──────────────────────────────────────────────────────────────
  if (page === 'menu') return (
    <div style={s.app}>
      <div style={s.stickyNav}>
        <span style={s.logo} onClick={() => setPage('home')}>⚡ Speedo</span>
        <div style={s.navRight}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer', fontWeight: '600', color: '#3d4152', fontSize: '13px' }}>🟢 Veg <input type="checkbox" checked={vegOnly} onChange={e => setVegOnly(e.target.checked)} style={{ accentColor: '#48c774' }} /></label>
          <button style={s.cartBtn} onClick={() => { setCartType('food'); setPage('cart'); }}>🛒 {cartCount > 0 ? `${cartCount}` : 'Cart'}</button>
        </div>
      </div>
      <div style={{ position: 'relative', height: '190px', overflow: 'hidden' }}>
        <img src={selectedRestaurant?.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(0,0,0,0.78),transparent)' }} />
        <div style={{ position: 'absolute', bottom: '16px', left: '32px', color: '#fff' }}>
          <div style={{ display: 'flex', gap: '6px', marginBottom: '4px' }}>{selectedRestaurant?.tags?.map(t => <span key={t} style={{ background: 'rgba(255,255,255,0.2)', fontSize: '10px', padding: '2px 7px', borderRadius: '20px', fontWeight: '600' }}>{t}</span>)}</div>
          <h2 style={{ margin: 0, fontSize: '22px', fontWeight: '800' }}>{selectedRestaurant?.name}</h2>
          <p style={{ margin: '3px 0', opacity: 0.9, fontSize: '12px' }}>{selectedRestaurant?.cuisine} · 📍 Bhatkal</p>
          <div style={{ display: 'flex', gap: '10px', marginTop: '4px', alignItems: 'center' }}>
            <span style={s.ratingBadge}>⭐ {selectedRestaurant?.rating}</span>
            <span style={{ fontSize: '12px' }}>🕐 {selectedRestaurant?.time}</span>
            <span style={{ fontSize: '12px' }}>🛵 {selectedRestaurant?.deliveryFee}</span>
            <span style={{ fontSize: '12px' }}>💰 From ₹{selectedRestaurant?.startingPrice}</span>
          </div>
        </div>
        {selectedRestaurant?.liveOffer && <div style={{ position: 'absolute', top: '14px', right: '14px', background: '#ef4444', color: '#fff', padding: '5px 10px', borderRadius: '8px', fontSize: '11px', fontWeight: '700', animation: 'pulse 2s infinite' }}>{selectedRestaurant.liveOffer}</div>}
      </div>
      <div style={s.section}>
        {currentMenu.filter(i => !vegOnly || i.isVeg).map(item => (
          <div key={item.id} style={s.menuCard}>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '4px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: item.isVeg ? '#48c774' : '#e74c3c', display: 'inline-block', marginRight: '5px' }} />
                {item.isBestseller && <span style={{ background: BLUE_LIGHT, color: BLUE, fontSize: '10px', fontWeight: '700', padding: '2px 7px', borderRadius: '4px' }}>⭐ Bestseller</span>}
              </div>
              <div style={{ fontWeight: '700', fontSize: '14px', color: '#1e1b4b' }}>{item.name}</div>
              <div style={{ color: BLUE, fontWeight: '700', margin: '3px 0', fontSize: '13px' }}>₹{item.price}</div>
              <div style={{ color: '#6b7280', fontSize: '11px', marginBottom: '8px' }}>{item.description}</div>
              {getQty(item.id) === 0 ? <button style={s.addBtn} onClick={() => addToCart(item)}>ADD +</button> : <div style={{ ...s.qtyBox, display: 'inline-flex' }}><button style={s.qtyBtn} onClick={() => removeFromCart(item)}>−</button><span style={{ fontWeight: '700', color: '#1e1b4b', fontSize: '13px' }}>{getQty(item.id)}</span><button style={s.qtyBtn} onClick={() => addToCart(item)}>+</button></div>}
            </div>
            <img src={item.image} alt={item.name} style={{ width: '86px', height: '86px', objectFit: 'cover', borderRadius: '10px', marginLeft: '14px' }} />
          </div>
        ))}
      </div>
      {cartCount > 0 && <div style={s.cartBar} onClick={() => { setCartType('food'); setPage('cart'); }}><div><span style={{ fontWeight: '700' }}>{cartCount} item{cartCount > 1 ? 's' : ''}</span> · ₹{cartTotal}</div><div style={{ fontWeight: '700' }}>View Cart →</div></div>}
      {showChat && <Chatbot />}<ChatFloatBtn />
    </div>
  );

  // ── HOME PAGE ──────────────────────────────────────────────────────────────
  return (
    <div style={s.app}>
      {showSpin && <SpinModal />}

      {/* FILTER PANEL */}
      {filterOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 888 }} onClick={() => setFilterOpen(false)}>
          <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '300px', background: '#fff', padding: '24px', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
            <h3 style={{ color: '#1e1b4b', margin: '0 0 20px' }}>🎛️ Filters & Sort</h3>
            <p style={{ fontWeight: '700', color: '#1e1b4b', fontSize: '13px', marginBottom: '10px' }}>Sort By</p>
            {[['rating', '⭐ Rating'], ['time', '🕐 Delivery Time'], ['price', '💰 Price (Low to High)']].map(([v, l]) => <label key={v} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', cursor: 'pointer', fontSize: '13px', color: '#3d4152' }}><input type="radio" checked={sortBy === v} onChange={() => setSortBy(v)} style={{ accentColor: BLUE }} />{l}</label>)}
            <hr style={{ border: 'none', borderTop: '1px solid #f0f0f0', margin: '16px 0' }} />
            <p style={{ fontWeight: '700', color: '#1e1b4b', fontSize: '13px', marginBottom: '10px' }}>Min Rating: ⭐ {minRating}+</p>
            <input type="range" min="0" max="4.5" step="0.5" value={minRating} onChange={e => setMinRating(parseFloat(e.target.value))} style={{ width: '100%', accentColor: BLUE }} />
            <hr style={{ border: 'none', borderTop: '1px solid #f0f0f0', margin: '16px 0' }} />
            <p style={{ fontWeight: '700', color: '#1e1b4b', fontSize: '13px', marginBottom: '10px' }}>Max Delivery Time: {maxTime} mins</p>
            <input type="range" min="10" max="60" step="5" value={maxTime} onChange={e => setMaxTime(parseInt(e.target.value))} style={{ width: '100%', accentColor: BLUE }} />
            <hr style={{ border: 'none', borderTop: '1px solid #f0f0f0', margin: '16px 0' }} />
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px', color: '#3d4152' }}><input type="checkbox" checked={freeDeliveryOnly} onChange={e => setFreeDeliveryOnly(e.target.checked)} style={{ accentColor: BLUE }} />Free Delivery Only 🛵</label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '13px', color: '#3d4152', marginTop: '10px' }}><input type="checkbox" checked={vegOnly} onChange={e => setVegOnly(e.target.checked)} style={{ accentColor: '#48c774' }} />Veg Only 🟢</label>
            <button onClick={() => { setSortBy('rating'); setMinRating(0); setMaxTime(60); setFreeDeliveryOnly(false); setVegOnly(false); }} style={{ ...s.placeBtn, background: '#f3f4f6', color: '#3d4152', marginTop: '16px' }}>Reset Filters</button>
            <button onClick={() => setFilterOpen(false)} style={{ ...s.placeBtn, marginTop: '8px' }}>Apply →</button>
          </div>
        </div>
      )}

      <nav style={s.nav}>
        <span style={s.logo}>⚡ Speedo</span>
        <div style={s.navRight}>
          <span style={{ color: '#1e1b4b', fontWeight: '600', fontSize: '13px', cursor: 'pointer' }} onClick={() => setShowSpin(true)}>🎰 Spin & Win</span>
          <span style={{ color: '#1e1b4b', fontWeight: '600', fontSize: '13px', cursor: 'pointer' }}>Partner with us</span>
          <button style={s.outlineBtn}>Get App ↗</button>
          <button style={s.cartBtn} onClick={() => setPage('cart')}>{cartCount > 0 ? `🛒 (${cartCount})` : 'Sign In'}</button>
        </div>
      </nav>

      {/* HERO */}
      <div style={s.hero}>
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '130px', display: 'flex', alignItems: 'center', fontSize: '60px', opacity: 0.1, paddingLeft: '8px', flexWrap: 'wrap', gap: '6px' }}>🐟🍛🥥🍌🦐🍞</div>
        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '130px', display: 'flex', alignItems: 'center', fontSize: '60px', opacity: 0.1, flexWrap: 'wrap', gap: '6px', justifyContent: 'flex-end' }}>🥤🍚🧅🥚🍅🥭</div>
        <div style={{ textAlign: 'center', padding: '76px 0 36px', position: 'relative', zIndex: 2 }}>
          <h1 style={{ fontSize: '36px', fontWeight: '900', color: '#fff', margin: 0, lineHeight: 1.2 }}>Order food & groceries.<br />Discover Bhatkal's best.<br />Speedo it! ⚡</h1>
          <p style={{ color: 'rgba(255,255,255,0.85)', marginTop: '8px', fontSize: '14px' }}>Delivering across Bhatkal — fast, fresh, and local 🌊</p>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '20px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#fff', borderRadius: '10px', padding: '12px 16px', fontSize: '13px', color: '#3d4152', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>📍 <span style={{ color: '#6b7280' }}>Bhatkal, Karnataka</span> ▼</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#fff', borderRadius: '10px', padding: '12px 16px', fontSize: '13px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)', minWidth: '260px' }}>🔍<input style={{ border: 'none', outline: 'none', fontSize: '13px', width: '100%', marginLeft: '4px' }} placeholder="Search restaurants or food..." value={search} onChange={e => setSearch(e.target.value)} /></div>
          </div>
        </div>
      </div>

      {/* SERVICE CARDS */}
      <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', padding: '0 32px 36px', background: `linear-gradient(135deg,${BLUE},${BLUE_DARK})`, flexWrap: 'wrap' }}>
        {[
          { title: 'FOOD DELIVERY', sub: 'FROM BHATKAL RESTAURANTS', offer: 'UPTO 60% OFF', emoji: '🍛', action: () => window.scrollTo({ top: 680, behavior: 'smooth' }) },
          { title: 'SPEEDO MART', sub: 'INSTANT GROCERY DELIVERY', offer: 'UPTO 40% OFF', emoji: '🛒', action: () => { setCart([]); setPage('mart'); } },
        ].map((c, i) => (
          <div key={i} onClick={c.action} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'} style={{ background: '#fff', borderRadius: '18px', padding: '22px 20px', flex: 1, minWidth: '230px', maxWidth: '340px', cursor: 'pointer', position: 'relative', overflow: 'hidden', boxShadow: '0 8px 28px rgba(0,0,0,0.14)', transition: 'transform 0.2s' }}>
            <p style={{ fontSize: '18px', fontWeight: '900', color: '#1e1b4b', margin: 0 }}>{c.title}</p>
            <p style={{ fontSize: '10px', color: '#6b7280', fontWeight: '600', margin: '3px 0 8px', letterSpacing: '0.4px' }}>{c.sub}</p>
            <span style={{ color: BLUE, fontWeight: '800', fontSize: '11px', background: BLUE_LIGHT, padding: '3px 9px', borderRadius: '6px' }}>{c.offer}</span>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: BLUE, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '12px', fontSize: '14px' }}>→</div>
            <div style={{ position: 'absolute', bottom: '10px', right: '10px', fontSize: '60px', opacity: 0.85 }}>{c.emoji}</div>
          </div>
        ))}
      </div>

      {/* SPIN BANNER */}
      <div style={{ background: 'linear-gradient(135deg,#f59e0b,#ef4444)', margin: '24px 32px', borderRadius: '18px', padding: '18px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', flexWrap: 'wrap', gap: '12px' }} onClick={() => setShowSpin(true)}>
        <div><p style={{ color: '#fff', fontWeight: '900', fontSize: '18px', margin: 0 }}>🎰 Spin & Win Offers!</p><p style={{ color: 'rgba(255,255,255,0.9)', margin: '3px 0 0', fontSize: '12px' }}>Win upto 30% OFF, ₹100 OFF & Free Delivery!</p></div>
        <button style={{ background: '#fff', color: '#ef4444', border: 'none', borderRadius: '10px', padding: '9px 18px', fontWeight: '800', cursor: 'pointer', fontSize: '13px' }}>Spin Now! →</button>
      </div>

      {/* FOOD CATEGORIES WITH IMAGES */}
      <div style={s.section}>
        <p style={s.sectionTitle}>What's on your mind?</p>
        <div style={{ display: 'flex', gap: '14px', overflowX: 'auto', paddingBottom: '10px' }}>
          {foodCategories.map(cat => (
            <div key={cat} onClick={() => setActiveCategory(cat)} style={{ cursor: 'pointer', textAlign: 'center', flexShrink: 0 }}>
              {cat !== 'All' ? (
                <div style={{ width: '74px', height: '74px', borderRadius: '16px', overflow: 'hidden', border: activeCategory === cat ? `3px solid ${BLUE}` : '3px solid transparent', transition: 'border 0.2s', boxShadow: activeCategory === cat ? `0 4px 12px rgba(79,70,229,0.3)` : '0 2px 6px rgba(0,0,0,0.08)' }}>
                  <img src={categoryImages[cat]} alt={cat} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ) : (
                <div style={{ width: '74px', height: '74px', borderRadius: '16px', background: activeCategory === 'All' ? BLUE : BLUE_LIGHT, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', border: activeCategory === 'All' ? `3px solid ${BLUE_DARK}` : '3px solid transparent' }}>🍽️</div>
              )}
              <p style={{ fontSize: '10px', fontWeight: '700', color: activeCategory === cat ? BLUE : '#6b7280', margin: '5px 0 0', maxWidth: '74px' }}>{cat}</p>
            </div>
          ))}
        </div>
      </div>

      {/* OFFER POSTERS */}
      <div style={{ padding: '0 32px 24px' }}>
        <div style={{ display: 'flex', gap: '14px', overflowX: 'auto', paddingBottom: '6px' }}>
          {offerPosters.map((p, i) => (
            <div key={i} onClick={() => { setCoupon(p.code); alert(`🎉 Offer "${p.title}" applied! Code: ${p.code}`); }} style={{ background: p.bg, borderRadius: '16px', padding: '18px 20px', minWidth: '240px', cursor: 'pointer', flexShrink: 0, transition: 'transform 0.2s' }} onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'} onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
              <p style={{ color: '#fff', fontWeight: '900', fontSize: '15px', margin: '0 0 4px' }}>{p.title}</p>
              <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: '12px', margin: '0 0 10px' }}>{p.sub}</p>
              <span style={{ background: 'rgba(255,255,255,0.25)', color: '#fff', fontSize: '11px', fontWeight: '700', padding: '3px 10px', borderRadius: '20px' }}>Use: {p.code}</span>
            </div>
          ))}
        </div>
      </div>

      {/* RESTAURANTS WITH FILTER */}
      <div style={s.section}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
          <p style={{ ...s.sectionTitle, marginBottom: 0 }}>Restaurants in Bhatkal <span style={{ color: '#6b7280', fontWeight: '500', fontSize: '13px' }}>({filteredRestaurants.length})</span></p>
          <div style={{ display: 'flex', gap: '8px' }}>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ border: `1.5px solid ${BLUE}`, borderRadius: '8px', padding: '7px 12px', fontSize: '12px', color: BLUE, fontWeight: '600', outline: 'none', cursor: 'pointer' }}>
              <option value="rating">⭐ Top Rated</option>
              <option value="time">🕐 Fastest</option>
              <option value="price">💰 Price</option>
            </select>
            <button onClick={() => setFilterOpen(true)} style={{ background: filterOpen || minRating > 0 || maxTime < 60 || freeDeliveryOnly || vegOnly ? BLUE : '#fff', color: filterOpen || minRating > 0 || maxTime < 60 || freeDeliveryOnly || vegOnly ? '#fff' : BLUE, border: `1.5px solid ${BLUE}`, borderRadius: '8px', padding: '7px 14px', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}>🎛️ Filter</button>
          </div>
        </div>
        <div style={s.grid}>
          {filteredRestaurants.map(r => (
            <div key={r.id} style={s.card} onClick={() => { setCart([]); setSelectedRestaurant(r); setPage('menu'); }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(79,70,229,0.15)'; }} onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(79,70,229,0.08)'; }}>
              <div style={{ position: 'relative' }}>
                <img src={r.image} alt={r.name} style={{ width: '100%', height: '144px', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', bottom: '8px', left: '8px', background: '#fff', color: BLUE, padding: '3px 8px', borderRadius: '5px', fontSize: '10px', fontWeight: '700', boxShadow: '0 2px 6px rgba(79,70,229,0.15)' }}>🏷️ {r.offer}</div>
                {r.liveOffer && <div style={{ position: 'absolute', top: '8px', right: '8px', background: '#ef4444', color: '#fff', padding: '3px 7px', borderRadius: '5px', fontSize: '9px', fontWeight: '700' }}>🔴 LIVE</div>}
              </div>
              <div style={{ padding: '11px 13px' }}>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '4px', flexWrap: 'wrap' }}>{r.tags?.map(t => <span key={t} style={{ background: BLUE_LIGHT, color: BLUE, fontSize: '9px', padding: '1px 6px', borderRadius: '10px', fontWeight: '600' }}>{t}</span>)}</div>
                <div style={{ fontWeight: '800', fontSize: '14px', color: '#1e1b4b' }}>{r.name}</div>
                <div style={{ color: '#6b7280', fontSize: '11px', margin: '2px 0' }}>{r.cuisine}</div>
                <div style={{ color: '#ef4444', fontSize: '11px', fontWeight: '600', margin: '2px 0' }}>{r.liveOffer}</div>
                <hr style={{ border: 'none', borderTop: '1px dashed #e0e0f0', margin: '7px 0' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px' }}>
                  <span style={s.ratingBadge}>⭐ {r.rating}</span>
                  <span style={{ color: '#6b7280' }}>🕐 {r.time}</span>
                  <span style={{ color: '#6b7280' }}>🛵 {r.deliveryFee}</span>
                  <span style={{ color: BLUE, fontWeight: '700' }}>₹{r.startingPrice}+</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <footer style={{ background: '#f3f4f6', marginTop: '36px', padding: '36px 32px', borderTop: '1px solid #e5e7eb' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(160px,1fr))', gap: '28px' }}>
          <div><p style={{ color: BLUE, fontWeight: '900', fontSize: '20px', margin: '0 0 5px' }}>⚡ Speedo</p><p style={{ color: '#6b7280', fontSize: '11px', margin: 0 }}>© 2025 Speedo Technologies<br />Bhatkal, Karnataka</p><div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>{['📘','📸','🐦','▶️'].map((icon,i)=><div key={i} style={{ width:'28px',height:'28px',background:BLUE_LIGHT,borderRadius:'7px',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',fontSize:'12px'}}>{icon}</div>)}</div></div>
          <div><p style={{ fontWeight:'800',color:'#1e1b4b',marginBottom:'10px',fontSize:'13px'}}>Company</p>{['About Us','Careers','Team','Speedo One','Blog'].map(l=><p key={l} style={{color:'#6b7280',fontSize:'12px',margin:'5px 0',cursor:'pointer'}}>{l}</p>)}</div>
          <div><p style={{ fontWeight:'800',color:'#1e1b4b',marginBottom:'10px',fontSize:'13px'}}>Contact</p>{['Help & Support','Partner With Us','Ride With Us','Advertise'].map(l=><p key={l} style={{color:'#6b7280',fontSize:'12px',margin:'5px 0',cursor:'pointer'}}>{l}</p>)}</div>
          <div><p style={{ fontWeight:'800',color:'#1e1b4b',marginBottom:'10px',fontSize:'13px'}}>Legal</p>{['Terms & Conditions','Privacy Policy','Refund Policy','Cookie Policy'].map(l=><p key={l} style={{color:'#6b7280',fontSize:'12px',margin:'5px 0',cursor:'pointer'}}>{l}</p>)}</div>
          <div><p style={{ fontWeight:'800',color:'#1e1b4b',marginBottom:'10px',fontSize:'13px'}}>Serve in</p>{['Bhatkal','Kumta','Honavar','Sirsi','Karwar','Ankola'].map(l=><p key={l} style={{color:'#6b7280',fontSize:'12px',margin:'5px 0',cursor:'pointer'}}>{l}</p>)}</div>
        </div>
        <div style={{ borderTop:'1px solid #e5e7eb',marginTop:'28px',paddingTop:'20px',display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:'12px',maxWidth:'1100px',margin:'28px auto 0'}}>
          <p style={{color:'#6b7280',fontSize:'12px',margin:0}}>For better experience, download the Speedo app!</p>
          <div style={{display:'flex',gap:'10px'}}>
            <div style={{background:'#000',color:'#fff',padding:'8px 16px',borderRadius:'8px',cursor:'pointer',fontSize:'12px',fontWeight:'600'}}>🍎 App Store</div>
            <div style={{background:'#000',color:'#fff',padding:'8px 16px',borderRadius:'8px',cursor:'pointer',fontSize:'12px',fontWeight:'600'}}>▶️ Google Play</div>
          </div>
        </div>
      </footer>

      {showChat && <Chatbot />}<ChatFloatBtn />
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.6}}`}</style>
    </div>
  );
}