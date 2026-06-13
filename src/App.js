import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const BLUE = '#4f46e5';
const BLUE_DARK = '#3730a3';
const BLUE_LIGHT = '#ede9fe';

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

const menuMap = {
  1: [
    { id: 1, name: "Bhatkali Mutton Biryani", price: 180, description: "Slow-cooked mutton in saffron rice with fried onions", isVeg: false, isBestseller: true, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&q=80" },
    { id: 2, name: "Bhatkali Chicken Biryani", price: 150, description: "Aromatic basmati with Nawayathi spices", isVeg: false, isBestseller: true, image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=200&q=80" },
    { id: 3, name: "Prawn Biryani", price: 200, description: "Fresh tiger prawns layered with saffron basmati", isVeg: false, isBestseller: false, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&q=80" },
    { id: 4, name: "Veg Biryani", price: 130, description: "Fragrant basmati with mixed vegetables", isVeg: true, isBestseller: false, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200&q=80" },
    { id: 5, name: "Ghee Rice + Chicken 65", price: 160, description: "Ghee rice with crispy chicken 65", isVeg: false, isBestseller: true, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200&q=80" },
    { id: 6, name: "Fish Curry Rice", price: 140, description: "Coastal fish curry with steamed rice", isVeg: false, isBestseller: false, image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=200&q=80" },
  ],
  5: [
    { id: 1, name: "Bhatkali Biryani (Special)", price: 160, description: "Authentic Alibaba biryani — onion-tomato gravy with basmati", isVeg: false, isBestseller: true, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200&q=80" },
    { id: 2, name: "Chicken Shawarma", price: 80, description: "Grilled chicken in soft pita with garlic sauce", isVeg: false, isBestseller: true, image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=200&q=80" },
    { id: 3, name: "Mutton Shawarma", price: 100, description: "Juicy mutton shawarma with pickled veggies", isVeg: false, isBestseller: false, image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=200&q=80" },
    { id: 4, name: "Shayyo Biryani", price: 150, description: "Iconic vermicelli biryani — uniquely Bhatkali", isVeg: false, isBestseller: true, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&q=80" },
    { id: 5, name: "Kerala Parotta + Butter Chicken", price: 130, description: "Flaky parotta with creamy butter chicken", isVeg: false, isBestseller: true, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200&q=80" },
  ],
  15: [
    { id: 1, name: "Shayyo (Vermicelli) Biryani", price: 160, description: "Bhatkal's most unique biryani with vermicelli", isVeg: false, isBestseller: true, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&q=80" },
    { id: 2, name: "Godi Halwa", price: 60, description: "Traditional wheat halwa — a Bhatkali festival sweet", isVeg: true, isBestseller: true, image: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=200&q=80" },
    { id: 3, name: "Salted Roti", price: 20, description: "Traditional Bhatkali salted flat bread", isVeg: true, isBestseller: false, image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=200&q=80" },
    { id: 4, name: "Coconut Pudding", price: 70, description: "Creamy coconut milk pudding — Bhatkal classic", isVeg: true, isBestseller: true, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200&q=80" },
    { id: 5, name: "Rice Pancakes (Turmeric Leaf)", price: 80, description: "Steamed rice pancakes — Nawayathi specialty", isVeg: true, isBestseller: false, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=200&q=80" },
  ],
  default: [
    { id: 1, name: "Bhatkali Biryani", price: 150, description: "Aromatic Bhatkali-style biryani", isVeg: false, isBestseller: true, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&q=80" },
    { id: 2, name: "Fish Curry + Rice", price: 140, description: "Fresh coastal fish in coconut curry with rice", isVeg: false, isBestseller: true, image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=200&q=80" },
    { id: 3, name: "Prawn Masala", price: 220, description: "Tiger prawns in rich Bhatkali masala", isVeg: false, isBestseller: false, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&q=80" },
    { id: 4, name: "Banana Bun", price: 10, description: "Bhatkal's iconic sweet banana bun", isVeg: true, isBestseller: true, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200&q=80" },
    { id: 5, name: "Chicken Tandoori", price: 200, description: "Grilled chicken with mint chutney", isVeg: false, isBestseller: false, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200&q=80" },
    { id: 6, name: "Veg Thali", price: 90, description: "Complete meal — rice, dal, sabzi, roti, pickle", isVeg: true, isBestseller: false, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200&q=80" },
    { id: 7, name: "Sugarcane Juice", price: 40, description: "Fresh-pressed sugarcane juice", isVeg: true, isBestseller: false, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=200&q=80" },
    { id: 8, name: "Mutton Kebab (4 pcs)", price: 180, description: "Juicy minced mutton kebabs with mint chutney", isVeg: false, isBestseller: true, image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=200&q=80" },
  ],
};

const groceryItems = [
  { id: 101, name: "Fresh Pomfret (500g)", price: 180, description: "Locally caught", category: "Fish & Meat", image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=200&q=80" },
  { id: 102, name: "Tiger Prawns (500g)", price: 250, description: "Fresh jumbo prawns", category: "Fish & Meat", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&q=80" },
  { id: 103, name: "Rohu Fish (1kg)", price: 160, description: "Fresh river fish", category: "Fish & Meat", image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=200&q=80" },
  { id: 104, name: "Surmai (500g)", price: 280, description: "Premium seer fish", category: "Fish & Meat", image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=200&q=80" },
  { id: 105, name: "Chicken (1kg)", price: 200, description: "Farm fresh chicken", category: "Fish & Meat", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200&q=80" },
  { id: 106, name: "Mutton (500g)", price: 380, description: "Fresh local mutton", category: "Fish & Meat", image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=200&q=80" },
  { id: 107, name: "Crab (500g)", price: 300, description: "Fresh coastal crabs", category: "Fish & Meat", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200&q=80" },
  { id: 108, name: "Bangda (500g)", price: 120, description: "Fresh mackerel fish", category: "Fish & Meat", image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=200&q=80" },
  { id: 201, name: "Fresh Coconut", price: 25, description: "Local farm coconut", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1581375074612-d1fd0e661aeb?w=200&q=80" },
  { id: 202, name: "Banana (dozen)", price: 40, description: "Local Bhatkal bananas", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=200&q=80" },
  { id: 203, name: "Tomatoes (1kg)", price: 30, description: "Farm fresh tomatoes", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1546470427-227c9e60c98e?w=200&q=80" },
  { id: 204, name: "Onions (1kg)", price: 35, description: "Fresh red onions", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=200&q=80" },
  { id: 205, name: "Potatoes (1kg)", price: 28, description: "Farm potatoes", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?w=200&q=80" },
  { id: 206, name: "Spinach (bunch)", price: 20, description: "Fresh spinach leaves", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=200&q=80" },
  { id: 207, name: "Green Chillies", price: 15, description: "Spicy fresh chillies", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=200&q=80" },
  { id: 208, name: "Garlic (100g)", price: 25, description: "Fresh garlic pods", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?w=200&q=80" },
  { id: 209, name: "Ginger (100g)", price: 20, description: "Fresh ginger root", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=200&q=80" },
  { id: 210, name: "Raw Mango", price: 30, description: "Sour raw mangoes", category: "Fruits & Veg", image: "https://images.unsplash.com/photo-1546470427-227c9e60c98e?w=200&q=80" },
  { id: 301, name: "Coconut Oil (1L)", price: 160, description: "Pure cold-pressed", category: "Grocery", image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200&q=80" },
  { id: 302, name: "Rice (5kg)", price: 280, description: "Premium Sona Masoori", category: "Grocery", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&q=80" },
  { id: 303, name: "Atta (5kg)", price: 220, description: "Whole wheat flour", category: "Grocery", image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=200&q=80" },
  { id: 304, name: "Sugar (1kg)", price: 45, description: "Pure white sugar", category: "Grocery", image: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=200&q=80" },
  { id: 305, name: "Toor Dal (1kg)", price: 130, description: "Split pigeon peas", category: "Grocery", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&q=80" },
  { id: 306, name: "Turmeric (100g)", price: 35, description: "Pure haldi powder", category: "Grocery", image: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=200&q=80" },
  { id: 307, name: "Red Chilli (100g)", price: 40, description: "Spicy chilli powder", category: "Grocery", image: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=200&q=80" },
  { id: 308, name: "Sunflower Oil (1L)", price: 130, description: "Refined cooking oil", category: "Grocery", image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200&q=80" },
  { id: 401, name: "Full Cream Milk (1L)", price: 55, description: "Fresh daily milk", category: "Dairy", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200&q=80" },
  { id: 402, name: "Farm Eggs (12 pcs)", price: 90, description: "Fresh country eggs", category: "Dairy", image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=200&q=80" },
  { id: 403, name: "Fresh Curd (500g)", price: 40, description: "Thick homestyle curd", category: "Dairy", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200&q=80" },
  { id: 404, name: "Amul Butter (100g)", price: 55, description: "Creamy salted butter", category: "Dairy", image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=200&q=80" },
  { id: 405, name: "Paneer (200g)", price: 80, description: "Fresh cottage cheese", category: "Dairy", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200&q=80" },
  { id: 406, name: "Ghee (250g)", price: 180, description: "Pure desi cow ghee", category: "Dairy", image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=200&q=80" },
  { id: 501, name: "Banana Bun (6 pcs)", price: 60, description: "Bhatkal's iconic buns", category: "Bakery", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200&q=80" },
  { id: 502, name: "Bread Loaf", price: 40, description: "Fresh soft bread", category: "Bakery", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200&q=80" },
  { id: 503, name: "Godi Halwa (200g)", price: 80, description: "Traditional Bhatkali halwa", category: "Bakery", image: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=200&q=80" },
  { id: 504, name: "Soft Buns (6 pcs)", price: 30, description: "Fresh dinner buns", category: "Bakery", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&q=80" },
  { id: 505, name: "Coconut Pudding", price: 60, description: "Bhatkali coconut dessert", category: "Bakery", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200&q=80" },
  { id: 601, name: "Lays Chips", price: 20, description: "Classic potato chips", category: "Snacks", image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=200&q=80" },
  { id: 602, name: "Biscuits (200g)", price: 25, description: "Glucose biscuits", category: "Snacks", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&q=80" },
  { id: 603, name: "Mixture (200g)", price: 40, description: "Spicy south Indian mix", category: "Snacks", image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=200&q=80" },
  { id: 604, name: "Murukku (200g)", price: 45, description: "Crispy rice murukku", category: "Snacks", image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=200&q=80" },
  { id: 605, name: "Peanuts (200g)", price: 30, description: "Roasted salted peanuts", category: "Snacks", image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=200&q=80" },
  { id: 701, name: "Coca Cola (2L)", price: 60, description: "Chilled cola bottle", category: "Drinks", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=200&q=80" },
  { id: 702, name: "Sprite (750ml)", price: 40, description: "Lemon lime drink", category: "Drinks", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=200&q=80" },
  { id: 703, name: "Water (5L)", price: 35, description: "Packaged drinking water", category: "Drinks", image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=200&q=80" },
  { id: 704, name: "Rooh Afza (750ml)", price: 180, description: "Rose sherbet syrup", category: "Drinks", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=200&q=80" },
  { id: 705, name: "Coconut Water", price: 30, description: "Fresh tender coconut", category: "Drinks", image: "https://images.unsplash.com/photo-1581375074612-d1fd0e661aeb?w=200&q=80" },
  { id: 801, name: "Surf Excel (1kg)", price: 130, description: "Laundry detergent", category: "Household", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80" },
  { id: 802, name: "Dettol Soap (3 pcs)", price: 90, description: "Antiseptic soap", category: "Household", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80" },
  { id: 803, name: "Toothpaste (150g)", price: 55, description: "Colgate paste", category: "Household", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80" },
  { id: 804, name: "Shampoo (200ml)", price: 120, description: "Hair care shampoo", category: "Household", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80" },
  { id: 901, name: "Coconut Hair Oil", price: 80, description: "Pure coconut oil", category: "Personal Care", image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200&q=80" },
  { id: 902, name: "Face Wash (100ml)", price: 90, description: "Gentle daily wash", category: "Personal Care", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80" },
  { id: 903, name: "Hand Sanitizer", price: 60, description: "70% alcohol gel", category: "Personal Care", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80" },
];

const foodCategories = ["All","Biryani","Seafood","Arabian","South Indian","Juice & Cafe","Bakery","Fast Food","North Indian","Multi-Cuisine"];
const groceryCategories = ["All","Fish & Meat","Fruits & Veg","Grocery","Dairy","Bakery","Snacks","Drinks","Household","Personal Care"];
const categoryImages = { "Biryani":"https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=120&q=80","Seafood":"https://images.unsplash.com/photo-1534482421-64566f976cfa?w=120&q=80","Arabian":"https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=120&q=80","South Indian":"https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=120&q=80","Juice & Cafe":"https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=120&q=80","Bakery":"https://images.unsplash.com/photo-1509440159596-0249088772ff?w=120&q=80","Fast Food":"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=120&q=80","North Indian":"https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=120&q=80","Multi-Cuisine":"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=120&q=80","Fish & Meat":"https://images.unsplash.com/photo-1534482421-64566f976cfa?w=120&q=80","Fruits & Veg":"https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=120&q=80","Grocery":"https://images.unsplash.com/photo-1586201375761-83865001e31c?w=120&q=80","Dairy":"https://images.unsplash.com/photo-1563636619-e9143da7973b?w=120&q=80","Drinks":"https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=120&q=80","Snacks":"https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=120&q=80","Household":"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=120&q=80","Personal Care":"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=120&q=80" };
const deliveryPartner = { name: "Mohammed Riyaz", phone: "+91 98765 43210", rating: 4.8, trips: 1243, vehicle: "Honda Activa • KA-15 AB 1234", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" };
const chatResponses = { "hello":"Hi! 👋 Welcome to Speedo!","hi":"Hello! How can I help?","order":"Your order is being prepared 🛵","delivery":"Deliveries in Bhatkal: 20-45 mins","cancel":"Cancel within 2 mins of placing order","refund":"Refunds in 5-7 business days 💰","payment":"UPI, Cards, Net Banking, COD accepted","help":"Ask about: orders, delivery, refunds, offers","discount":"Spin 🎰 the wheel on home page for deals!","track":"Live tracking available after order placed!","contact":"Email: help@speedo.in | Call: 1800-SPEEDO" };
const SPIN_OFFERS = [
  { label: "20% OFF", value: "SPEEDO20", color: "#4f46e5" },
  { label: "Free Del", value: "FREEDEL", color: "#10b981" },
  { label: "₹50 OFF", value: "FLAT50", color: "#f59e0b" },
  { label: "Try Again", value: null, color: "#6b7280" },
  { label: "30% OFF", value: "SPEEDO30", color: "#ef4444" },
  { label: "₹100 OFF", value: "FLAT100", color: "#8b5cf6" },
  { label: "Try Again", value: null, color: "#9ca3af" },
  { label: "15% OFF", value: "SPEEDO15", color: "#ec4899" },
];
const offerPosters = [
  { title: "🐟 Fresh Catch Daily!", sub: "Order seafood before 2 PM", bg: "linear-gradient(135deg,#0ea5e9,#0284c7)", code: "FRESH20" },
  { title: "🍛 Bhatkali Biryani Fest!", sub: "Authentic Shayyo & Mutton Biryani!", bg: "linear-gradient(135deg,#f59e0b,#d97706)", code: "BIRYANI25" },
  { title: "🌙 Late Night Special", sub: "Orders after 9 PM get FREE delivery!", bg: "linear-gradient(135deg,#8b5cf6,#6d28d9)", code: "FREEDEL" },
];

export default function App() {
  const [page, setPage] = useState('splash');
  const [activeTab, setActiveTab] = useState('home');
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

  useEffect(() => { if (page === 'splash') { const t = setTimeout(() => { setSplashDone(true); setTimeout(() => setPage('home'), 500); }, 2600); return () => clearTimeout(t); } }, [page]);
  useEffect(() => { if (orderPlaced) { const i = setInterval(() => setTrackStep(s => s < 4 ? s + 1 : 4), 4000); return () => clearInterval(i); } }, [orderPlaced]);
  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [chatMessages]);

  const addToCart = (item) => setCart(prev => { const e = prev.find(c => c.id === item.id); return e ? prev.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c) : [...prev, { ...item, qty: 1 }]; });
  const removeFromCart = (item) => setCart(prev => { const e = prev.find(c => c.id === item.id); return e.qty === 1 ? prev.filter(c => c.id !== item.id) : prev.map(c => c.id === item.id ? { ...c, qty: c.qty - 1 } : c); });
  const getQty = (id) => cart.find(c => c.id === id)?.qty || 0;
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const deliveryFee = cartTotal > 0 ? (coupon === 'FREEDEL' ? 0 : 30) : 0;
  const discount = coupon === 'SPEEDO20' ? Math.round(cartTotal*0.2) : coupon === 'SPEEDO30' ? Math.round(cartTotal*0.3) : coupon === 'SPEEDO15' ? Math.round(cartTotal*0.15) : coupon === 'FLAT50' ? 50 : coupon === 'FLAT100' ? 100 : coupon==='FRESH20'||coupon==='BIRYANI25' ? Math.round(cartTotal*0.2) : 0;
  const taxes = Math.round(cartTotal * 0.05);
  const finalTotal = Math.max(0, cartTotal - discount) + deliveryFee + taxes;

  const sendChat = (msg) => {
    const text = msg || chatInput; if (!text.trim()) return;
    const m = [...chatMessages, { from: 'user', text }];
    const k = Object.keys(chatResponses).find(k => text.toLowerCase().includes(k));
    setChatMessages([...m, { from: 'bot', text: k ? chatResponses[k] : "Try: order, delivery, refund, or discount 😊" }]);
    setChatInput('');
  };

  const spinWheel = () => {
    if (spinning) return; setSpinning(true); setWonOffer(null);
    const idx = Math.floor(Math.random() * SPIN_OFFERS.length);
    setSpinAngle(prev => prev + 360*5 + idx*(360/SPIN_OFFERS.length));
    setTimeout(() => { setSpinning(false); setWonOffer(SPIN_OFFERS[idx]); if (SPIN_OFFERS[idx].value) setCoupon(SPIN_OFFERS[idx].value); }, 4000);
  };

  let filteredRestaurants = restaurants.filter(r => {
    const ms = r.name.toLowerCase().includes(search.toLowerCase()) || r.cuisine.toLowerCase().includes(search.toLowerCase());
    return ms && (activeCategory==='All'||r.category===activeCategory) && r.rating>=minRating && parseInt(r.time)<=maxTime && (!freeDeliveryOnly||r.deliveryFee==='Free') && (!vegOnly);
  });
  if (sortBy==='rating') filteredRestaurants = [...filteredRestaurants].sort((a,b)=>b.rating-a.rating);
  if (sortBy==='time') filteredRestaurants = [...filteredRestaurants].sort((a,b)=>parseInt(a.time)-parseInt(b.time));
  if (sortBy==='price') filteredRestaurants = [...filteredRestaurants].sort((a,b)=>a.startingPrice-b.startingPrice);
  const filteredGrocery = groceryItems.filter(g=>(groceryCategory==='All'||g.category===groceryCategory)&&(g.name.toLowerCase().includes(grocerySearch.toLowerCase())));
  const currentMenu = menuMap[selectedRestaurant?.id] || menuMap.default;

  const navTo = (tab, pg) => { setActiveTab(tab); setPage(pg || tab); };

  // ── BOTTOM NAV ──
  const BottomNav = () => (
    <nav className="bottom-nav">
      <div className="bottom-nav-inner">
        {[
          { tab:'home', icon:'🏠', label:'Home' },
          { tab:'search', icon:'🔍', label:'Search' },
          { tab:'mart', icon:'🛒', label:'Mart' },
          { tab:'cart', icon:'🛍️', label:`Cart${cartCount>0?` (${cartCount})`:``}` },
          { tab:'account', icon:'👤', label:'Account' },
        ].map(item => (
          <button key={item.tab} className={`bnav-item${activeTab===item.tab?' active':''}`} onClick={() => { setActiveTab(item.tab); if(item.tab==='home') setPage('home'); else if(item.tab==='search'){setPage('home'); setTimeout(()=>document.getElementById('main-search')?.focus(),100);} else if(item.tab==='mart'){setCart([]);setPage('mart');} else if(item.tab==='cart') setPage('cart'); else if(item.tab==='account') setPage('account'); }}>
            <span className="bnav-icon">{item.icon}</span>
            <span className="bnav-label">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );

  // ── MOBILE HEADER ──
  const MobileHeader = ({ title, showBack, onBack }) => (
    <div style={{ display:'none', background:'#fff', padding:'0 16px', height:'54px', alignItems:'center', justifyContent:'space-between', boxShadow:'0 1px 6px rgba(79,70,229,0.1)', position:'sticky', top:0, zIndex:100 }} className="mobile-header nav-sticky">
      <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
        {showBack && <button onClick={onBack} style={{ background:'none', border:'none', fontSize:'20px', cursor:'pointer', padding:'4px' }}>←</button>}
        <span style={{ color:BLUE, fontSize:'20px', fontWeight:'900' }}>⚡ {title||'Speedo'}</span>
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
        <span style={{ fontSize:'12px', color:'#6b7280' }}>📍 Bhatkal</span>
        {cartCount>0 && <div style={{ background:BLUE, color:'#fff', borderRadius:'20px', padding:'4px 10px', fontSize:'12px', fontWeight:'700', cursor:'pointer' }} onClick={()=>{setPage('cart');setActiveTab('cart');}}>🛍️ {cartCount}</div>}
      </div>
    </div>
  );

  // ── ACCOUNT PAGE ──
  if (page==='account') return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", minHeight:'100vh', background:'#f8f8ff', paddingBottom:'70px' }}>
      <MobileHeader title="Account" />
      <div className="desktop-nav" style={{ background:'#fff', padding:'0 32px', display:'flex', justifyContent:'space-between', alignItems:'center', boxShadow:'0 2px 8px rgba(79,70,229,0.1)', height:'60px', position:'sticky', top:0, zIndex:100 }}>
        <span style={{ color:BLUE, fontSize:'22px', fontWeight:'900', cursor:'pointer' }} onClick={()=>setPage('home')}>⚡ Speedo</span>
        <button style={{ background:BLUE, color:'#fff', border:'none', padding:'9px 18px', borderRadius:'8px', cursor:'pointer', fontWeight:'700', fontSize:'13px' }} onClick={()=>setPage('home')}>← Home</button>
      </div>
      <div style={{ maxWidth:'500px', margin:'0 auto', padding:'24px 16px' }}>
        <div style={{ background:`linear-gradient(135deg,${BLUE},${BLUE_DARK})`, borderRadius:'20px', padding:'28px', textAlign:'center', marginBottom:'20px' }}>
          <div style={{ width:'72px', height:'72px', borderRadius:'50%', background:'rgba(255,255,255,0.2)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'32px', margin:'0 auto 12px' }}>👤</div>
          <p style={{ color:'#fff', fontWeight:'800', fontSize:'18px', margin:0 }}>Guest User</p>
          <p style={{ color:'rgba(255,255,255,0.8)', fontSize:'13px', margin:'4px 0 16px' }}>📍 Bhatkal, Karnataka</p>
          <button style={{ background:'#fff', color:BLUE, border:'none', borderRadius:'10px', padding:'10px 24px', fontWeight:'700', cursor:'pointer', fontSize:'14px' }}>Sign In / Register</button>
        </div>
        {[
          { icon:'📦', label:'My Orders', desc:'View past orders' },
          { icon:'❤️', label:'Favourites', desc:'Saved restaurants' },
          { icon:'📍', label:'Addresses', desc:'Delivery locations' },
          { icon:'💳', label:'Payments', desc:'Cards & UPI' },
          { icon:'🎰', label:'Spin & Win', desc:'Get discount coupons', action:()=>{ setShowSpin(true); setPage('home'); } },
          { icon:'🎟️', label:'My Coupons', desc:coupon?`Active: ${coupon}`:'No active coupons' },
          { icon:'⚙️', label:'Settings', desc:'Preferences & notifications' },
          { icon:'❓', label:'Help & Support', desc:'Chat with us', action:()=>setShowChat(true) },
        ].map((item,i)=>(
          <div key={i} onClick={item.action} style={{ background:'#fff', borderRadius:'14px', padding:'14px 16px', marginBottom:'10px', display:'flex', alignItems:'center', gap:'14px', boxShadow:'0 1px 6px rgba(79,70,229,0.06)', cursor:'pointer' }}>
            <div style={{ width:'42px', height:'42px', background:BLUE_LIGHT, borderRadius:'12px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'20px', flexShrink:0 }}>{item.icon}</div>
            <div style={{ flex:1 }}><p style={{ margin:0, fontWeight:'700', color:'#1e1b4b', fontSize:'14px' }}>{item.label}</p><p style={{ margin:'2px 0 0', color:'#6b7280', fontSize:'12px' }}>{item.desc}</p></div>
            <span style={{ color:'#9ca3af', fontSize:'18px' }}>›</span>
          </div>
        ))}
      </div>
      <BottomNav />
      {showChat && <Chatbot />}
    </div>
  );

  // ── COMPONENTS ──
  const SpinModal = () => {
    const seg = 360/SPIN_OFFERS.length;
    return (
      <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.75)', zIndex:999, display:'flex', alignItems:'center', justifyContent:'center', padding:'16px' }}>
        <div className="spin-modal-inner" style={{ background:'#fff', borderRadius:'24px', padding:'28px', maxWidth:'360px', width:'100%', textAlign:'center' }}>
          <h2 style={{ color:BLUE, margin:'0 0 4px', fontSize:'20px' }}>🎰 Spin & Win!</h2>
          <p style={{ color:'#6b7280', fontSize:'12px', marginBottom:'20px' }}>Spin to win exclusive Speedo discounts!</p>
          <div className="spin-wheel-size" style={{ position:'relative', width:'240px', height:'240px', margin:'0 auto 16px' }}>
            <svg width="100%" height="100%" viewBox="0 0 240 240" style={{ transform:`rotate(${spinAngle}deg)`, transition:spinning?'transform 4s cubic-bezier(0.17,0.67,0.12,0.99)':'none', borderRadius:'50%', boxShadow:'0 4px 24px rgba(79,70,229,0.3)' }}>
              {SPIN_OFFERS.map((offer,i)=>{ const sa=(i*seg-90)*(Math.PI/180),ea=((i+1)*seg-90)*(Math.PI/180),x1=120+120*Math.cos(sa),y1=120+120*Math.sin(sa),x2=120+120*Math.cos(ea),y2=120+120*Math.sin(ea),mx=120+78*Math.cos((sa+ea)/2),my=120+78*Math.sin((sa+ea)/2); return <g key={i}><path d={`M120,120 L${x1},${y1} A120,120 0 0,1 ${x2},${y2} Z`} fill={offer.color} stroke="#fff" strokeWidth="2"/><text x={mx} y={my} textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold" transform={`rotate(${i*seg+seg/2},${mx},${my})`}>{offer.label}</text></g>; })}
              <circle cx="120" cy="120" r="18" fill="#fff" stroke={BLUE} strokeWidth="3"/>
            </svg>
            <div style={{ position:'absolute', top:'-10px', left:'50%', transform:'translateX(-50%)', fontSize:'22px' }}>▼</div>
          </div>
          {wonOffer && <div style={{ background:wonOffer.value?BLUE_LIGHT:'#f3f4f6', borderRadius:'12px', padding:'10px', marginBottom:'12px' }}>{wonOffer.value?<><p style={{ color:BLUE, fontWeight:'800', margin:0, fontSize:'14px' }}>🎉 {wonOffer.label} Won!</p><p style={{ color:'#6b7280', fontSize:'11px', margin:'3px 0 0' }}>Code <b>{wonOffer.value}</b> applied to cart!</p></>:<p style={{ color:'#6b7280', margin:0, fontSize:'13px' }}>Better luck next time! 😊</p>}</div>}
          <button onClick={spinWheel} disabled={spinning} style={{ background:BLUE, color:'#fff', border:'none', width:'100%', padding:'12px', borderRadius:'12px', fontSize:'14px', fontWeight:'700', cursor:'pointer', opacity:spinning?0.6:1 }}>{spinning?'🌀 Spinning...':'🎰 Spin!'}</button>
          <button onClick={()=>setShowSpin(false)} style={{ background:'none', border:'none', color:'#6b7280', cursor:'pointer', marginTop:'10px', fontSize:'13px' }}>Close</button>
        </div>
      </div>
    );
  };

  const Chatbot = () => (
    <div className="chat-widget" style={{ position:'fixed', bottom:'84px', right:'20px', width:'300px', background:'#fff', borderRadius:'20px', boxShadow:'0 8px 32px rgba(79,70,229,0.2)', zIndex:998, overflow:'hidden' }}>
      <div style={{ background:BLUE, padding:'12px 14px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <div><p style={{ color:'#fff', fontWeight:'800', margin:0, fontSize:'13px' }}>⚡ Speedo Help</p><p style={{ color:'rgba(255,255,255,0.8)', margin:0, fontSize:'10px' }}>🟢 Online · Replies instantly</p></div>
        <button onClick={()=>setShowChat(false)} style={{ background:'none', border:'none', color:'#fff', fontSize:'18px', cursor:'pointer' }}>×</button>
      </div>
      <div style={{ height:'200px', overflowY:'auto', padding:'10px', display:'flex', flexDirection:'column', gap:'7px' }}>
        {chatMessages.map((msg,i)=><div key={i} style={{ display:'flex', justifyContent:msg.from==='user'?'flex-end':'flex-start' }}><div style={{ background:msg.from==='user'?BLUE:'#f3f4f6', color:msg.from==='user'?'#fff':'#1e1b4b', padding:'7px 11px', borderRadius:msg.from==='user'?'14px 14px 4px 14px':'14px 14px 14px 4px', maxWidth:'82%', fontSize:'12px', lineHeight:1.4 }}>{msg.text}</div></div>)}
        <div ref={chatEndRef}/>
      </div>
      <div style={{ padding:'6px 10px', borderTop:'1px solid #f0f0f0', display:'flex', flexWrap:'wrap', gap:'5px', background:'#fafafa' }}>
        {["order","delivery","refund","discount"].map(q=><button key={q} onClick={()=>sendChat(q)} style={{ background:BLUE_LIGHT, color:BLUE, border:'none', borderRadius:'20px', padding:'3px 9px', fontSize:'11px', cursor:'pointer', fontWeight:'600' }}>{q}</button>)}
      </div>
      <div style={{ padding:'10px', borderTop:'1px solid #f0f0f0', display:'flex', gap:'6px' }}>
        <input value={chatInput} onChange={e=>setChatInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&sendChat()} placeholder="Type a message..." style={{ flex:1, border:'1px solid #e0e0f0', borderRadius:'20px', padding:'7px 12px', outline:'none', fontSize:'12px' }}/>
        <button onClick={()=>sendChat()} style={{ background:BLUE, color:'#fff', border:'none', borderRadius:'50%', width:'32px', height:'32px', cursor:'pointer', fontSize:'14px' }}>→</button>
      </div>
    </div>
  );

  const ChatFloatBtn = () => <button className="chat-float-btn" onClick={()=>setShowChat(!showChat)} style={{ position:'fixed', bottom:'20px', right:'20px', background:BLUE, color:'#fff', border:'none', borderRadius:'50%', width:'52px', height:'52px', fontSize:'22px', cursor:'pointer', boxShadow:'0 4px 16px rgba(79,70,229,0.4)', zIndex:997 }}>💬</button>;

  const StickyNav = ({ showBack, onBack }) => (
    <>
      <MobileHeader showBack={showBack} onBack={onBack} />
      <div className="desktop-nav" style={{ background:'#fff', padding:'0 32px', display:'flex', justifyContent:'space-between', alignItems:'center', boxShadow:'0 2px 8px rgba(79,70,229,0.1)', position:'sticky', top:0, zIndex:100, height:'60px' }}>
        <span style={{ color:BLUE, fontSize:'22px', fontWeight:'900', cursor:'pointer' }} onClick={()=>{setPage('home');setActiveTab('home');}}>⚡ Speedo</span>
        <div style={{ display:'flex', alignItems:'center', gap:'16px' }}>
          {showBack && <button onClick={onBack} style={{ background:'none', border:'none', color:BLUE, cursor:'pointer', fontWeight:'600', fontSize:'14px' }}>← Back</button>}
          <button style={{ background:BLUE, color:'#fff', border:'none', padding:'9px 18px', borderRadius:'8px', cursor:'pointer', fontWeight:'700', fontSize:'13px' }} onClick={()=>{setPage('cart');setActiveTab('cart');}}>🛍️ {cartCount>0?`${cartCount} items`:'Cart'}</button>
        </div>
      </div>
    </>
  );

  // ── SPLASH ──
  if (page==='splash') return (
    <div style={{ position:'fixed', inset:0, background:`linear-gradient(135deg,${BLUE},${BLUE_DARK})`, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', zIndex:9999, transition:'opacity 0.5s', opacity:splashDone?0:1 }}>
      <div className="splash-emoji" style={{ fontSize:'72px', animation:'bounce 0.7s infinite alternate' }}>⚡</div>
      <h1 className="splash-title" style={{ color:'#fff', fontSize:'44px', fontWeight:'900', margin:'12px 0 4px', letterSpacing:'-2px' }}>Speedo</h1>
      <p style={{ color:'rgba(255,255,255,0.8)', fontSize:'14px' }}>Bhatkal's #1 Food Delivery App</p>
      <div style={{ marginTop:'36px', display:'flex', gap:'8px' }}>
        {[0,1,2].map(i=><div key={i} style={{ width:'8px', height:'8px', borderRadius:'50%', background:i===0?'#fff':'rgba(255,255,255,0.4)', animation:`pulse${i} 1.2s ${i*0.2}s infinite` }}/>)}
      </div>
      <style>{`@keyframes bounce{from{transform:translateY(0)}to{transform:translateY(-18px)}} @keyframes pulse0{0%,100%{opacity:1}50%{opacity:0.3}} @keyframes pulse1{0%,100%{opacity:0.3}50%{opacity:1}} @keyframes pulse2{0%,100%{opacity:0.3}50%{opacity:0.6}}`}</style>
    </div>
  );

  // ── ORDER TRACKING ──
  const trackSteps = [
    { icon:'✅', label:'Order Confirmed', desc:'Restaurant accepted your order' },
    { icon:'👨‍🍳', label:'Being Prepared', desc:'Chef is cooking your food' },
    { icon:'🛵', label:'Out for Delivery', desc:`${deliveryPartner.name} is on the way` },
    { icon:'📍', label:'Almost There', desc:'2 mins from your location' },
    { icon:'🎉', label:'Delivered!', desc:'Enjoy your meal!' },
  ];
  if (orderPlaced) return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", minHeight:'100vh', background:'#f8f8ff', paddingBottom:'70px' }}>
      <StickyNav showBack onBack={()=>{setPage('home');setOrderPlaced(false);setCart([]);setTrackStep(0);}} />
      <div className="track-section" style={{ maxWidth:'620px', margin:'0 auto', padding:'24px 20px' }}>
        <h2 style={{ color:'#1e1b4b', fontWeight:'900', fontSize:'18px', marginBottom:'16px' }}>🛵 Live Order Tracking</h2>
        <div className="track-map" style={{ background:'linear-gradient(135deg,#e0e7ff,#ede9fe)', borderRadius:'18px', height:'170px', display:'flex', alignItems:'center', justifyContent:'center', position:'relative', overflow:'hidden', marginBottom:'14px' }}>
          <div style={{ position:'absolute', inset:0, opacity:0.1, backgroundImage:'repeating-linear-gradient(0deg,#4f46e5 0px,transparent 1px,transparent 34px),repeating-linear-gradient(90deg,#4f46e5 0px,transparent 1px,transparent 34px)' }}/>
          <div style={{ textAlign:'center', zIndex:1 }}>
            <div style={{ fontSize:'40px' }}>🗺️</div>
            <p style={{ color:BLUE, fontWeight:'700', margin:'5px 0 0', fontSize:'13px' }}>📍 Bhatkal, Karnataka</p>
            <p style={{ color:'#6b7280', fontSize:'11px', margin:'2px 0 0' }}>{trackStep<2?'Locating partner...':trackStep<4?`🛵 ${deliveryPartner.name} heading to you`:'✅ Delivered!'}</p>
            <div style={{ background:'#fff', borderRadius:'10px', padding:'5px 14px', marginTop:'8px', display:'inline-block', boxShadow:'0 2px 6px rgba(0,0,0,0.1)' }}>
              <span style={{ color:BLUE, fontWeight:'700', fontSize:'12px' }}>{['⏱ 35 mins','⏱ 28 mins','⏱ 18 mins','⏱ 2 mins','✅ Delivered!'][trackStep]}</span>
            </div>
          </div>
        </div>
        <div className="partner-card" style={{ background:'#fff', borderRadius:'14px', padding:'14px', boxShadow:'0 2px 8px rgba(79,70,229,0.08)', marginBottom:'12px', display:'flex', alignItems:'center', gap:'12px' }}>
          <img src={deliveryPartner.photo} alt="" style={{ width:'50px', height:'50px', borderRadius:'50%', objectFit:'cover' }}/>
          <div style={{ flex:1 }}>
            <p style={{ margin:0, fontWeight:'800', color:'#1e1b4b', fontSize:'14px' }}>{deliveryPartner.name}</p>
            <p style={{ margin:'1px 0', color:'#6b7280', fontSize:'11px' }}>🛵 {deliveryPartner.vehicle}</p>
            <p style={{ margin:'1px 0', color:'#6b7280', fontSize:'11px' }}>⭐ {deliveryPartner.rating} · {deliveryPartner.trips} trips</p>
          </div>
          <div style={{ display:'flex', gap:'6px' }}>
            <div style={{ background:'#10b981', color:'#fff', borderRadius:'50%', width:'36px', height:'36px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'16px', cursor:'pointer' }}>📞</div>
            <div style={{ background:BLUE, color:'#fff', borderRadius:'50%', width:'36px', height:'36px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'16px', cursor:'pointer' }} onClick={()=>setShowChat(true)}>💬</div>
          </div>
        </div>
        <div style={{ background:'#fff', borderRadius:'14px', padding:'16px', boxShadow:'0 2px 8px rgba(79,70,229,0.08)', marginBottom:'12px' }}>
          {trackSteps.map((step,i)=><div key={i} style={{ display:'flex', gap:'12px', alignItems:'flex-start', opacity:i<=trackStep?1:0.3, marginBottom:i<4?'12px':0 }}>
            <div style={{ width:'34px', height:'34px', borderRadius:'50%', background:i<=trackStep?BLUE:'#f3f4f6', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'14px', flexShrink:0 }}>{step.icon}</div>
            <div style={{ flex:1, paddingTop:'6px' }}><p style={{ margin:0, fontWeight:'700', color:'#1e1b4b', fontSize:'13px' }}>{step.label}</p><p style={{ margin:'2px 0 0', color:'#6b7280', fontSize:'11px' }}>{step.desc}</p></div>
            {i===trackStep&&<div style={{ background:BLUE_LIGHT, color:BLUE, fontSize:'10px', fontWeight:'700', padding:'3px 8px', borderRadius:'20px', whiteSpace:'nowrap', marginTop:'6px' }}>Now</div>}
          </div>)}
        </div>
        <div className="bill-card" style={{ background:'#fff', borderRadius:'14px', padding:'14px', boxShadow:'0 2px 8px rgba(79,70,229,0.08)' }}>
          <p style={{ margin:'0 0 8px', fontWeight:'700', color:'#1e1b4b', fontSize:'14px' }}>Bill Summary</p>
          <div style={{ display:'flex', justifyContent:'space-between', padding:'5px 0', color:'#3d4152', fontSize:'13px' }}><span>Items</span><span>₹{cartTotal}</span></div>
          {discount>0&&<div style={{ display:'flex', justifyContent:'space-between', padding:'5px 0', color:'#10b981', fontSize:'13px' }}><span>Discount</span><span>-₹{discount}</span></div>}
          <div style={{ display:'flex', justifyContent:'space-between', padding:'5px 0', color:'#3d4152', fontSize:'13px' }}><span>Delivery</span><span>₹{deliveryFee}</span></div>
          <div style={{ display:'flex', justifyContent:'space-between', padding:'5px 0', color:'#3d4152', fontSize:'13px' }}><span>GST</span><span>₹{taxes}</span></div>
          <hr style={{ border:'none', borderTop:'1px solid #f4f4f4', margin:'6px 0' }}/>
          <div style={{ display:'flex', justifyContent:'space-between', padding:'5px 0', fontWeight:'800', fontSize:'14px' }}><span>Total Paid</span><span style={{ color:BLUE }}>₹{finalTotal}</span></div>
        </div>
        <button style={{ background:BLUE, color:'#fff', border:'none', width:'100%', padding:'13px', borderRadius:'12px', fontSize:'14px', fontWeight:'700', cursor:'pointer', marginTop:'14px' }} onClick={()=>{setPage('home');setOrderPlaced(false);setCart([]);setTrackStep(0);setCoupon('');setActiveTab('home');}}>Back to Home</button>
      </div>
      <BottomNav/>{showChat&&<Chatbot/>}<ChatFloatBtn/>
    </div>
  );

  // ── CART ──
  if (page==='cart') return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", minHeight:'100vh', background:'#f8f8ff', paddingBottom:'70px' }}>
      <StickyNav showBack onBack={()=>{setPage(cartType==='grocery'?'mart':'home');setActiveTab(cartType==='grocery'?'mart':'home');}}/>
      <div className="cart-section" style={{ maxWidth:'620px', margin:'0 auto', padding:'24px 20px 80px' }}>
        <h2 style={{ color:'#1e1b4b', fontWeight:'900', fontSize:'18px', marginBottom:'16px' }}>Your Cart 🛒</h2>
        {cart.length===0?(
          <div style={{ textAlign:'center', padding:'48px 20px' }}>
            <div style={{ fontSize:'68px' }}>🛒</div>
            <h3 style={{ color:'#1e1b4b', marginTop:'14px', fontSize:'16px' }}>Cart is empty</h3>
            <p style={{ color:'#6b7280', fontSize:'13px' }}>Add items from restaurants or mart</p>
            <button style={{ background:BLUE, color:'#fff', border:'none', padding:'12px 24px', borderRadius:'12px', fontSize:'14px', fontWeight:'700', cursor:'pointer', marginTop:'14px' }} onClick={()=>{setPage('home');setActiveTab('home');}}>Browse Now</button>
          </div>
        ):(
          <>
            <div style={{ background:'#fff', borderRadius:'14px', padding:'14px', boxShadow:'0 2px 8px rgba(79,70,229,0.08)', marginBottom:'12px' }}>
              {cart.map(item=>(
                <div key={item.id} style={{ display:'flex', alignItems:'center', padding:'10px 0', borderBottom:'1px solid #f4f4f4', gap:'10px' }}>
                  <img src={item.image} alt={item.name} style={{ width:'46px', height:'46px', objectFit:'cover', borderRadius:'8px' }}/>
                  <div style={{ flex:1 }}><div style={{ fontWeight:'600', color:'#1e1b4b', fontSize:'13px' }}>{item.name}</div><div style={{ color:BLUE, fontWeight:'700', marginTop:'2px', fontSize:'12px' }}>₹{item.price}</div></div>
                  <div style={{ display:'flex', alignItems:'center', gap:'8px', border:`2px solid ${BLUE}`, borderRadius:'8px', padding:'3px 8px' }}>
                    <button style={{ background:'none', color:BLUE, border:'none', cursor:'pointer', fontWeight:'900', fontSize:'17px', lineHeight:1 }} onClick={()=>removeFromCart(item)}>−</button>
                    <span style={{ fontWeight:'700', color:'#1e1b4b', minWidth:'14px', textAlign:'center', fontSize:'13px' }}>{item.qty}</span>
                    <button style={{ background:'none', color:BLUE, border:'none', cursor:'pointer', fontWeight:'900', fontSize:'17px', lineHeight:1 }} onClick={()=>addToCart(item)}>+</button>
                  </div>
                  <div style={{ fontWeight:'700', color:'#1e1b4b', minWidth:'52px', textAlign:'right', fontSize:'13px' }}>₹{item.price*item.qty}</div>
                </div>
              ))}
            </div>
            <div style={{ background:'#fff', borderRadius:'14px', padding:'14px', marginBottom:'12px', boxShadow:'0 2px 8px rgba(79,70,229,0.08)' }}>
              <p style={{ margin:'0 0 8px', fontWeight:'700', color:'#1e1b4b', fontSize:'13px' }}>🎟️ Coupon Code</p>
              <div style={{ display:'flex', gap:'8px' }}>
                <input value={coupon} onChange={e=>setCoupon(e.target.value.toUpperCase())} placeholder="e.g. SPEEDO20" style={{ flex:1, border:`1.5px solid ${BLUE}`, borderRadius:'8px', padding:'8px 12px', outline:'none', fontSize:'13px' }}/>
                <button style={{ background:BLUE, color:'#fff', border:'none', padding:'8px 14px', borderRadius:'8px', cursor:'pointer', fontWeight:'700', fontSize:'13px' }} onClick={()=>alert(coupon?`✅ Applied!`:'Enter a code')}>Apply</button>
              </div>
              {coupon&&<p style={{ color:'#10b981', fontWeight:'600', margin:'6px 0 0', fontSize:'12px' }}>✅ {coupon} applied!</p>}
              <p style={{ color:'#6b7280', fontSize:'11px', margin:'5px 0 0' }}>💡 Spin & Win on home for free coupons!</p>
            </div>
            <div className="bill-card" style={{ background:'#fff', borderRadius:'14px', padding:'14px', marginBottom:'12px', boxShadow:'0 2px 8px rgba(79,70,229,0.08)' }}>
              <p style={{ margin:'0 0 8px', fontWeight:'700', color:'#1e1b4b', fontSize:'14px' }}>Bill Details</p>
              {[['Item Total',`₹${cartTotal}`],discount>0?[`Discount (${coupon})`,`-₹${discount}`]:null,['Delivery Fee',`₹${deliveryFee}`],['GST',`₹${taxes}`]].filter(Boolean).map(([k,v],i)=><div key={i} style={{ display:'flex', justifyContent:'space-between', padding:'5px 0', color:k.includes('Discount')?'#10b981':'#3d4152', fontSize:'13px' }}><span>{k}</span><span>{v}</span></div>)}
              <hr style={{ border:'none', borderTop:'1px solid #f4f4f4', margin:'7px 0' }}/>
              <div style={{ display:'flex', justifyContent:'space-between', fontWeight:'800', fontSize:'15px' }}><span>To Pay</span><span style={{ color:BLUE }}>₹{finalTotal}</span></div>
            </div>
            <button style={{ background:BLUE, color:'#fff', border:'none', width:'100%', padding:'14px', borderRadius:'12px', fontSize:'15px', fontWeight:'700', cursor:'pointer' }} onClick={()=>setOrderPlaced(true)}>Place Order →</button>
          </>
        )}
      </div>
      <BottomNav/>{showChat&&<Chatbot/>}<ChatFloatBtn/>
    </div>
  );

  // ── SPEEDO MART ──
  if (page==='mart') return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", minHeight:'100vh', background:'#f8f8ff', paddingBottom:'70px' }}>
      <MobileHeader title="Mart" />
      <div className="desktop-nav" style={{ background:`linear-gradient(135deg,${BLUE},${BLUE_DARK})`, padding:'0 32px', display:'flex', justifyContent:'space-between', alignItems:'center', height:'60px', position:'sticky', top:0, zIndex:100 }}>
        <span style={{ color:'#fff', fontSize:'20px', fontWeight:'900', cursor:'pointer' }} onClick={()=>{setPage('home');setActiveTab('home');}}>⚡ Speedo</span>
        <button style={{ background:'rgba(255,255,255,0.2)', color:'#fff', border:'none', padding:'8px 16px', borderRadius:'8px', cursor:'pointer', fontWeight:'700', fontSize:'13px' }} onClick={()=>{setCartType('grocery');setPage('cart');setActiveTab('cart');}}>🛒 {cartCount>0?`${cartCount} items`:'Cart'}</button>
      </div>
      <div style={{ background:`linear-gradient(135deg,${BLUE},${BLUE_DARK})`, padding:'16px 20px 20px' }}>
        <h2 style={{ color:'#fff', margin:'0 0 4px', fontSize:'20px', fontWeight:'900' }}>🛒 Speedo Mart</h2>
        <p style={{ color:'rgba(255,255,255,0.8)', fontSize:'12px', margin:'0 0 12px' }}>50+ items · Delivered in 20-30 mins</p>
        <div style={{ display:'flex', alignItems:'center', gap:'8px', background:'#fff', borderRadius:'10px', padding:'10px 14px' }}>
          <span>🔍</span>
          <input style={{ border:'none', outline:'none', fontSize:'13px', width:'100%' }} placeholder="Search groceries..." value={grocerySearch} onChange={e=>setGrocerySearch(e.target.value)}/>
        </div>
      </div>
      <div style={{ padding:'12px 16px 0', overflowX:'auto' }}>
        <div style={{ display:'flex', gap:'10px', paddingBottom:'8px' }}>
          {groceryCategories.map(cat=>(
            <div key={cat} onClick={()=>setGroceryCategory(cat)} style={{ cursor:'pointer', textAlign:'center', flexShrink:0 }}>
              <div className="cat-img" style={{ width:'62px', height:'62px', borderRadius:'14px', overflow:'hidden', border:groceryCategory===cat?`3px solid ${BLUE}`:'3px solid transparent', background:cat==='All'?(groceryCategory==='All'?BLUE:BLUE_LIGHT):'', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'22px' }}>
                {cat==='All'?'🛒':<img src={categoryImages[cat]} alt={cat} style={{ width:'100%', height:'100%', objectFit:'cover' }}/>}
              </div>
              <p className="cat-label" style={{ fontSize:'9px', fontWeight:'700', color:groceryCategory===cat?BLUE:'#6b7280', margin:'4px 0 0', maxWidth:'62px' }}>{cat}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="section-pad" style={{ padding:'14px 16px' }}>
        <p style={{ fontSize:'14px', fontWeight:'700', color:'#1e1b4b', marginBottom:'12px' }}>{groceryCategory==='All'?'All Items':groceryCategory} <span style={{ color:'#6b7280', fontWeight:'400', fontSize:'12px' }}>({filteredGrocery.length})</span></p>
        <div className="grocery-grid" style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(150px,1fr))', gap:'12px' }}>
          {filteredGrocery.map(item=>(
            <div key={item.id} className="grocery-card" style={{ background:'#fff', borderRadius:'14px', padding:'12px', display:'flex', flexDirection:'column', alignItems:'center', boxShadow:'0 1px 6px rgba(79,70,229,0.07)', textAlign:'center' }}>
              <img className="grocery-img" src={item.image} alt={item.name} style={{ width:'100%', height:'100px', objectFit:'cover', borderRadius:'10px', marginBottom:'6px' }}/>
              <div className="grocery-name" style={{ fontWeight:'700', fontSize:'12px', color:'#1e1b4b', lineHeight:1.3 }}>{item.name}</div>
              <div style={{ color:'#6b7280', fontSize:'10px', margin:'2px 0' }}>{item.description}</div>
              <div className="grocery-price" style={{ color:BLUE, fontWeight:'800', fontSize:'13px', margin:'4px 0' }}>₹{item.price}</div>
              {getQty(item.id)===0?<button style={{ background:'#fff', color:BLUE, border:`2px solid ${BLUE}`, padding:'4px 12px', borderRadius:'8px', cursor:'pointer', fontWeight:'800', fontSize:'11px' }} onClick={()=>addToCart(item)}>ADD +</button>:<div style={{ display:'flex', alignItems:'center', gap:'8px', border:`2px solid ${BLUE}`, borderRadius:'8px', padding:'3px 8px' }}><button style={{ background:'none', color:BLUE, border:'none', cursor:'pointer', fontWeight:'900', fontSize:'16px', lineHeight:1 }} onClick={()=>removeFromCart(item)}>−</button><span style={{ fontWeight:'700', color:'#1e1b4b', fontSize:'12px' }}>{getQty(item.id)}</span><button style={{ background:'none', color:BLUE, border:'none', cursor:'pointer', fontWeight:'900', fontSize:'16px', lineHeight:1 }} onClick={()=>addToCart(item)}>+</button></div>}
            </div>
          ))}
        </div>
      </div>
      {cartCount>0&&<div className="cart-bar" style={{ position:'fixed', bottom:'70px', left:'50%', transform:'translateX(-50%)', background:BLUE, color:'#fff', padding:'12px 22px', borderRadius:'14px', display:'flex', alignItems:'center', justifyContent:'space-between', width:'90%', maxWidth:'440px', boxShadow:'0 8px 20px rgba(79,70,229,0.4)', cursor:'pointer', zIndex:99 }} onClick={()=>{setCartType('grocery');setPage('cart');setActiveTab('cart');}}>
        <div><span style={{ fontWeight:'700', fontSize:'14px' }}>{cartCount} item{cartCount>1?'s':''}</span> · ₹{cartTotal}</div>
        <div style={{ fontWeight:'700', fontSize:'14px' }}>View Cart →</div>
      </div>}
      <BottomNav/>{showChat&&<Chatbot/>}<ChatFloatBtn/>
    </div>
  );

  // ── MENU ──
  if (page==='menu') return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", minHeight:'100vh', background:'#f8f8ff', paddingBottom:'70px' }}>
      <MobileHeader title={selectedRestaurant?.name} showBack onBack={()=>{setPage('home');setActiveTab('home');}}/>
      <div className="desktop-nav" style={{ background:'#fff', padding:'0 32px', display:'flex', justifyContent:'space-between', alignItems:'center', boxShadow:'0 2px 8px rgba(79,70,229,0.1)', position:'sticky', top:0, zIndex:100, height:'60px' }}>
        <span style={{ color:BLUE, fontSize:'20px', fontWeight:'900', cursor:'pointer' }} onClick={()=>{setPage('home');setActiveTab('home');}}>⚡ Speedo</span>
        <div style={{ display:'flex', alignItems:'center', gap:'14px' }}>
          <label style={{ display:'flex', alignItems:'center', gap:'5px', cursor:'pointer', fontWeight:'600', color:'#3d4152', fontSize:'13px' }}>🟢 Veg <input type="checkbox" checked={vegOnly} onChange={e=>setVegOnly(e.target.checked)} style={{ accentColor:'#48c774' }}/></label>
          <button style={{ background:BLUE, color:'#fff', border:'none', padding:'8px 16px', borderRadius:'8px', cursor:'pointer', fontWeight:'700', fontSize:'13px' }} onClick={()=>{setCartType('food');setPage('cart');setActiveTab('cart');}}>🛍️ {cartCount>0?`${cartCount}`:'Cart'}</button>
        </div>
      </div>
      <div className="restaurant-hero" style={{ position:'relative', height:'190px', overflow:'hidden' }}>
        <img src={selectedRestaurant?.image} alt="" style={{ width:'100%', height:'100%', objectFit:'cover' }}/>
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top,rgba(0,0,0,0.8),transparent)' }}/>
        <div style={{ position:'absolute', bottom:'14px', left:'20px', color:'#fff' }}>
          <div style={{ display:'flex', gap:'5px', marginBottom:'4px', flexWrap:'wrap' }}>{selectedRestaurant?.tags?.map(t=><span key={t} style={{ background:'rgba(255,255,255,0.2)', fontSize:'9px', padding:'2px 7px', borderRadius:'20px', fontWeight:'600' }}>{t}</span>)}</div>
          <h2 className="restaurant-hero-title" style={{ margin:0, fontSize:'20px', fontWeight:'800' }}>{selectedRestaurant?.name}</h2>
          <p style={{ margin:'2px 0', opacity:0.9, fontSize:'11px' }}>{selectedRestaurant?.cuisine} · 📍 Bhatkal</p>
          <div style={{ display:'flex', gap:'8px', marginTop:'4px', alignItems:'center', flexWrap:'wrap' }}>
            <span style={{ background:'#48c774', color:'#fff', padding:'2px 7px', borderRadius:'6px', fontSize:'10px', fontWeight:'700' }}>⭐ {selectedRestaurant?.rating}</span>
            <span style={{ fontSize:'11px' }}>🕐 {selectedRestaurant?.time}</span>
            <span style={{ fontSize:'11px' }}>🛵 {selectedRestaurant?.deliveryFee}</span>
            <span style={{ fontSize:'11px' }}>💰 From ₹{selectedRestaurant?.startingPrice}</span>
          </div>
        </div>
        {selectedRestaurant?.liveOffer&&<div style={{ position:'absolute', top:'12px', right:'12px', background:'#ef4444', color:'#fff', padding:'4px 9px', borderRadius:'7px', fontSize:'10px', fontWeight:'700' }}>{selectedRestaurant.liveOffer}</div>}
      </div>
      <div className="section-pad" style={{ padding:'16px 20px' }}>
        {currentMenu.filter(i=>!vegOnly||i.isVeg).map(item=>(
          <div key={item.id} className="menu-card" style={{ background:'#fff', borderRadius:'14px', padding:'14px', display:'flex', justifyContent:'space-between', alignItems:'center', boxShadow:'0 1px 6px rgba(79,70,229,0.07)', marginBottom:'10px' }}>
            <div style={{ flex:1 }}>
              <div style={{ display:'flex', alignItems:'center', marginBottom:'4px' }}>
                <span style={{ width:'10px', height:'10px', borderRadius:'50%', background:item.isVeg?'#48c774':'#e74c3c', display:'inline-block', marginRight:'5px' }}/>
                {item.isBestseller&&<span style={{ background:BLUE_LIGHT, color:BLUE, fontSize:'9px', fontWeight:'700', padding:'2px 6px', borderRadius:'4px' }}>⭐ Bestseller</span>}
              </div>
              <div className="menu-name" style={{ fontWeight:'700', fontSize:'14px', color:'#1e1b4b' }}>{item.name}</div>
              <div className="menu-price" style={{ color:BLUE, fontWeight:'700', margin:'3px 0', fontSize:'13px' }}>₹{item.price}</div>
              <div style={{ color:'#6b7280', fontSize:'11px', marginBottom:'8px' }}>{item.description}</div>
              {getQty(item.id)===0?<button style={{ background:'#fff', color:BLUE, border:`2px solid ${BLUE}`, padding:'6px 14px', borderRadius:'8px', cursor:'pointer', fontWeight:'800', fontSize:'13px' }} onClick={()=>addToCart(item)}>ADD +</button>:<div style={{ display:'inline-flex', alignItems:'center', gap:'8px', border:`2px solid ${BLUE}`, borderRadius:'8px', padding:'3px 8px' }}><button style={{ background:'none', color:BLUE, border:'none', cursor:'pointer', fontWeight:'900', fontSize:'17px', lineHeight:1 }} onClick={()=>removeFromCart(item)}>−</button><span style={{ fontWeight:'700', color:'#1e1b4b', fontSize:'13px' }}>{getQty(item.id)}</span><button style={{ background:'none', color:BLUE, border:'none', cursor:'pointer', fontWeight:'900', fontSize:'17px', lineHeight:1 }} onClick={()=>addToCart(item)}>+</button></div>}
            </div>
            <img className="menu-img" src={item.image} alt={item.name} style={{ width:'86px', height:'86px', objectFit:'cover', borderRadius:'10px', marginLeft:'14px' }}/>
          </div>
        ))}
      </div>
      {cartCount>0&&<div className="cart-bar" style={{ position:'fixed', bottom:'70px', left:'50%', transform:'translateX(-50%)', background:BLUE, color:'#fff', padding:'12px 22px', borderRadius:'14px', display:'flex', alignItems:'center', justifyContent:'space-between', width:'90%', maxWidth:'440px', boxShadow:'0 8px 20px rgba(79,70,229,0.4)', cursor:'pointer', zIndex:99 }} onClick={()=>{setCartType('food');setPage('cart');setActiveTab('cart');}}>
        <div><span style={{ fontWeight:'700', fontSize:'14px' }}>{cartCount} item{cartCount>1?'s':''}</span> · ₹{cartTotal}</div>
        <div style={{ fontWeight:'700', fontSize:'14px' }}>View Cart →</div>
      </div>}
      <BottomNav/>{showChat&&<Chatbot/>}<ChatFloatBtn/>
    </div>
  );

  // ── HOME ──
  return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", minHeight:'100vh', background:'#f8f8ff' }}>
      {showSpin&&<SpinModal/>}
      {filterOpen&&(
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:888 }} onClick={()=>setFilterOpen(false)}>
          <div className="filter-panel" style={{ position:'absolute', right:0, top:0, bottom:0, width:'300px', background:'#fff', padding:'24px', overflowY:'auto' }} onClick={e=>e.stopPropagation()}>
            <h3 style={{ color:'#1e1b4b', margin:'0 0 18px', fontSize:'16px' }}>🎛️ Filter & Sort</h3>
            <p style={{ fontWeight:'700', color:'#1e1b4b', fontSize:'13px', marginBottom:'8px' }}>Sort By</p>
            {[['rating','⭐ Top Rated'],['time','🕐 Fastest'],['price','💰 Price (Low-High)']].map(([v,l])=><label key={v} style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'8px', cursor:'pointer', fontSize:'13px', color:'#3d4152' }}><input type="radio" checked={sortBy===v} onChange={()=>setSortBy(v)} style={{ accentColor:BLUE }}/>{l}</label>)}
            <hr style={{ border:'none', borderTop:'1px solid #f0f0f0', margin:'14px 0' }}/>
            <p style={{ fontWeight:'700', color:'#1e1b4b', fontSize:'13px', marginBottom:'8px' }}>Min Rating: ⭐ {minRating}+</p>
            <input type="range" min="0" max="4.5" step="0.5" value={minRating} onChange={e=>setMinRating(parseFloat(e.target.value))} style={{ width:'100%', accentColor:BLUE }}/>
            <hr style={{ border:'none', borderTop:'1px solid #f0f0f0', margin:'14px 0' }}/>
            <p style={{ fontWeight:'700', color:'#1e1b4b', fontSize:'13px', marginBottom:'8px' }}>Max Time: ⏱ {maxTime} mins</p>
            <input type="range" min="10" max="60" step="5" value={maxTime} onChange={e=>setMaxTime(parseInt(e.target.value))} style={{ width:'100%', accentColor:BLUE }}/>
            <hr style={{ border:'none', borderTop:'1px solid #f0f0f0', margin:'14px 0' }}/>
            <label style={{ display:'flex', alignItems:'center', gap:'8px', cursor:'pointer', fontSize:'13px', color:'#3d4152' }}><input type="checkbox" checked={freeDeliveryOnly} onChange={e=>setFreeDeliveryOnly(e.target.checked)} style={{ accentColor:BLUE }}/>Free Delivery Only 🛵</label>
            <label style={{ display:'flex', alignItems:'center', gap:'8px', cursor:'pointer', fontSize:'13px', color:'#3d4152', marginTop:'10px' }}><input type="checkbox" checked={vegOnly} onChange={e=>setVegOnly(e.target.checked)} style={{ accentColor:'#48c774' }}/>Veg Only 🟢</label>
            <button onClick={()=>{setSortBy('rating');setMinRating(0);setMaxTime(60);setFreeDeliveryOnly(false);setVegOnly(false);}} style={{ background:'#f3f4f6', color:'#3d4152', border:'none', width:'100%', padding:'11px', borderRadius:'10px', fontSize:'13px', fontWeight:'600', cursor:'pointer', marginTop:'16px' }}>Reset</button>
            <button onClick={()=>setFilterOpen(false)} style={{ background:BLUE, color:'#fff', border:'none', width:'100%', padding:'11px', borderRadius:'10px', fontSize:'13px', fontWeight:'700', cursor:'pointer', marginTop:'8px' }}>Apply →</button>
          </div>
        </div>
      )}

      {/* DESKTOP NAV */}
      <nav className="desktop-nav" style={{ background:'rgba(255,255,255,0.97)', padding:'0 32px', display:'flex', justifyContent:'space-between', alignItems:'center', position:'absolute', top:0, left:0, right:0, zIndex:100, height:'66px' }}>
        <span style={{ color:BLUE, fontSize:'22px', fontWeight:'900' }}>⚡ Speedo</span>
        <div style={{ display:'flex', alignItems:'center', gap:'16px' }}>
          <span style={{ color:'#1e1b4b', fontWeight:'600', fontSize:'13px', cursor:'pointer' }} onClick={()=>setShowSpin(true)}>🎰 Spin & Win</span>
          <span style={{ color:'#1e1b4b', fontWeight:'600', fontSize:'13px', cursor:'pointer' }}>Partner with us</span>
          <button style={{ background:'#fff', color:BLUE, border:`2px solid ${BLUE}`, padding:'8px 16px', borderRadius:'8px', cursor:'pointer', fontWeight:'700', fontSize:'13px' }}>Get App ↗</button>
          <button style={{ background:BLUE, color:'#fff', border:'none', padding:'9px 18px', borderRadius:'8px', cursor:'pointer', fontWeight:'700', fontSize:'13px' }} onClick={()=>{setPage('cart');setActiveTab('cart');}}>🛍️ {cartCount>0?`${cartCount}`:'Sign In'}</button>
        </div>
      </nav>

      {/* MOBILE HEADER */}
      <div style={{ display:'none', background:BLUE, padding:'12px 16px', alignItems:'center', justifyContent:'space-between', position:'sticky', top:0, zIndex:100 }} className="mobile-header">
        <div>
          <span style={{ color:'#fff', fontSize:'20px', fontWeight:'900' }}>⚡ Speedo</span>
          <div style={{ display:'flex', alignItems:'center', gap:'4px', marginTop:'2px' }}>
            <span style={{ color:'rgba(255,255,255,0.9)', fontSize:'11px' }}>📍 Bhatkal, Karnataka</span>
          </div>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
          <button onClick={()=>setShowSpin(true)} style={{ background:'rgba(255,255,255,0.2)', color:'#fff', border:'none', borderRadius:'8px', padding:'6px 10px', fontSize:'12px', fontWeight:'600', cursor:'pointer' }}>🎰 Spin</button>
          {cartCount>0&&<div style={{ background:'#fff', color:BLUE, borderRadius:'20px', padding:'5px 11px', fontSize:'12px', fontWeight:'800', cursor:'pointer' }} onClick={()=>{setPage('cart');setActiveTab('cart');}}>🛍️ {cartCount}</div>}
        </div>
      </div>

      {/* HERO */}
      <div className="hero-section" style={{ background:`linear-gradient(135deg,${BLUE},${BLUE_DARK})`, padding:'0 32px', minHeight:'440px', display:'flex', flexDirection:'column', justifyContent:'center', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', left:0, top:0, bottom:0, width:'120px', display:'flex', alignItems:'center', fontSize:'56px', opacity:0.1, paddingLeft:'6px', flexWrap:'wrap', gap:'4px' }}>🐟🍛🥥🍌🦐🍞</div>
        <div style={{ position:'absolute', right:0, top:0, bottom:0, width:'120px', display:'flex', alignItems:'center', fontSize:'56px', opacity:0.1, flexWrap:'wrap', gap:'4px', justifyContent:'flex-end' }}>🥤🍚🧅🥚🍅🥭</div>
        <div style={{ textAlign:'center', padding:'72px 0 32px', position:'relative', zIndex:2 }}>
          <h1 className="hero-title" style={{ fontSize:'34px', fontWeight:'900', color:'#fff', margin:0, lineHeight:1.2 }}>Order food & groceries.<br/>Discover Bhatkal's best.<br/>Speedo it! ⚡</h1>
          <p className="hero-subtitle" style={{ color:'rgba(255,255,255,0.85)', marginTop:'8px', fontSize:'14px' }}>Delivering across Bhatkal — fast, fresh, and local 🌊</p>
          <div className="search-row" style={{ display:'flex', gap:'10px', justifyContent:'center', marginTop:'20px', flexWrap:'wrap', padding:'0 16px' }}>
            <div className="location-box" style={{ display:'flex', alignItems:'center', gap:'6px', background:'#fff', borderRadius:'10px', padding:'12px 16px', fontSize:'13px', color:'#3d4152', boxShadow:'0 4px 12px rgba(0,0,0,0.15)' }}>📍 <span style={{ color:'#6b7280' }}>Bhatkal, Karnataka</span> ▼</div>
            <div className="search-box" style={{ display:'flex', alignItems:'center', gap:'6px', background:'#fff', borderRadius:'10px', padding:'12px 16px', fontSize:'13px', boxShadow:'0 4px 12px rgba(0,0,0,0.15)', minWidth:'260px' }}>🔍<input id="main-search" style={{ border:'none', outline:'none', fontSize:'13px', width:'100%', marginLeft:'4px' }} placeholder="Search restaurants or food..." value={search} onChange={e=>setSearch(e.target.value)}/></div>
          </div>
        </div>
      </div>

      {/* SERVICE CARDS */}
      <div className="service-cards-row" style={{ display:'flex', gap:'16px', justifyContent:'center', padding:'0 32px 32px', background:`linear-gradient(135deg,${BLUE},${BLUE_DARK})`, flexWrap:'wrap' }}>
        {[
          { title:'FOOD DELIVERY', sub:'FROM BHATKAL RESTAURANTS', offer:'UPTO 60% OFF', emoji:'🍛', action:()=>{ setActiveTab('home'); window.scrollTo({top:680,behavior:'smooth'}); } },
          { title:'SPEEDO MART', sub:'INSTANT GROCERY DELIVERY', offer:'UPTO 40% OFF', emoji:'🛒', action:()=>{ setCart([]); setPage('mart'); setActiveTab('mart'); } },
        ].map((c,i)=>(
          <div key={i} onClick={c.action} onMouseEnter={e=>e.currentTarget.style.transform='translateY(-5px)'} onMouseLeave={e=>e.currentTarget.style.transform='translateY(0)'} className="service-card" style={{ background:'#fff', borderRadius:'18px', padding:'20px 18px', flex:1, minWidth:'230px', maxWidth:'320px', cursor:'pointer', position:'relative', overflow:'hidden', boxShadow:'0 8px 24px rgba(0,0,0,0.14)', transition:'transform 0.2s' }}>
            <p className="service-card-title" style={{ fontSize:'17px', fontWeight:'900', color:'#1e1b4b', margin:0 }}>{c.title}</p>
            <p className="service-card-sub" style={{ fontSize:'10px', color:'#6b7280', fontWeight:'600', margin:'3px 0 8px', letterSpacing:'0.4px' }}>{c.sub}</p>
            <span style={{ color:BLUE, fontWeight:'800', fontSize:'11px', background:BLUE_LIGHT, padding:'3px 9px', borderRadius:'6px' }}>{c.offer}</span>
            <div style={{ width:'30px', height:'30px', borderRadius:'50%', background:BLUE, color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', marginTop:'12px', fontSize:'14px' }}>→</div>
            <div className="service-card-emoji" style={{ position:'absolute', bottom:'10px', right:'10px', fontSize:'58px', opacity:0.85 }}>{c.emoji}</div>
          </div>
        ))}
      </div>

      {/* SPIN BANNER */}
      <div className="spin-banner" style={{ background:'linear-gradient(135deg,#f59e0b,#ef4444)', margin:'20px 32px', borderRadius:'16px', padding:'16px 22px', display:'flex', justifyContent:'space-between', alignItems:'center', cursor:'pointer', flexWrap:'wrap', gap:'10px' }} onClick={()=>setShowSpin(true)}>
        <div><p className="spin-banner-title" style={{ color:'#fff', fontWeight:'900', fontSize:'17px', margin:0 }}>🎰 Spin & Win Offers!</p><p style={{ color:'rgba(255,255,255,0.9)', margin:'3px 0 0', fontSize:'11px' }}>Win upto 30% OFF, ₹100 OFF & Free Delivery!</p></div>
        <button style={{ background:'#fff', color:'#ef4444', border:'none', borderRadius:'10px', padding:'8px 16px', fontWeight:'800', cursor:'pointer', fontSize:'13px' }}>Spin Now! →</button>
      </div>

      {/* FOOD CATEGORIES WITH IMAGES */}
      <div className="section-pad" style={{ padding:'20px 32px 0' }}>
        <p style={{ fontSize:'18px', fontWeight:'800', color:'#1e1b4b', marginBottom:'14px' }}>What's on your mind?</p>
        <div style={{ display:'flex', gap:'12px', overflowX:'auto', paddingBottom:'8px' }}>
          {foodCategories.map(cat=>(
            <div key={cat} onClick={()=>setActiveCategory(cat)} style={{ cursor:'pointer', textAlign:'center', flexShrink:0 }}>
              <div className="cat-img" style={{ width:'68px', height:'68px', borderRadius:'14px', overflow:'hidden', border:activeCategory===cat?`3px solid ${BLUE}`:'3px solid transparent', background:cat==='All'?(activeCategory==='All'?BLUE:BLUE_LIGHT):'', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'24px', boxShadow:activeCategory===cat?`0 4px 12px rgba(79,70,229,0.3)`:'0 2px 6px rgba(0,0,0,0.07)', transition:'all 0.2s' }}>
                {cat==='All'?'🍽️':<img src={categoryImages[cat]} alt={cat} style={{ width:'100%', height:'100%', objectFit:'cover' }}/>}
              </div>
              <p className="cat-label" style={{ fontSize:'10px', fontWeight:'700', color:activeCategory===cat?BLUE:'#6b7280', margin:'5px 0 0', maxWidth:'68px' }}>{cat}</p>
            </div>
          ))}
        </div>
      </div>

      {/* OFFER POSTERS */}
      <div style={{ padding:'16px 32px' }}>
        <div style={{ display:'flex', gap:'12px', overflowX:'auto', paddingBottom:'6px' }}>
          {offerPosters.map((p,i)=>(
            <div key={i} className="offer-poster" onClick={()=>{setCoupon(p.code);alert(`🎉 Offer applied! Code: ${p.code}`);}} style={{ background:p.bg, borderRadius:'14px', padding:'16px 18px', minWidth:'220px', cursor:'pointer', flexShrink:0, transition:'transform 0.2s' }} onMouseEnter={e=>e.currentTarget.style.transform='scale(1.03)'} onMouseLeave={e=>e.currentTarget.style.transform='scale(1)'}>
              <p className="offer-poster-title" style={{ color:'#fff', fontWeight:'900', fontSize:'14px', margin:'0 0 4px' }}>{p.title}</p>
              <p className="offer-poster-sub" style={{ color:'rgba(255,255,255,0.88)', fontSize:'11px', margin:'0 0 10px' }}>{p.sub}</p>
              <span style={{ background:'rgba(255,255,255,0.25)', color:'#fff', fontSize:'10px', fontWeight:'700', padding:'3px 9px', borderRadius:'20px' }}>Use: {p.code}</span>
            </div>
          ))}
        </div>
      </div>

      {/* RESTAURANTS */}
      <div className="section-pad-main" style={{ padding:'0 32px 80px' }}>
        <div className="filter-row" style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'14px', flexWrap:'wrap', gap:'8px' }}>
          <p style={{ fontSize:'18px', fontWeight:'800', color:'#1e1b4b', margin:0 }}>Restaurants in Bhatkal <span style={{ color:'#6b7280', fontWeight:'400', fontSize:'13px' }}>({filteredRestaurants.length})</span></p>
          <div className="filter-btns" style={{ display:'flex', gap:'8px' }}>
            <select value={sortBy} onChange={e=>setSortBy(e.target.value)} style={{ border:`1.5px solid ${BLUE}`, borderRadius:'8px', padding:'7px 10px', fontSize:'12px', color:BLUE, fontWeight:'600', outline:'none', cursor:'pointer' }}>
              <option value="rating">⭐ Rating</option>
              <option value="time">🕐 Time</option>
              <option value="price">💰 Price</option>
            </select>
            <button onClick={()=>setFilterOpen(true)} style={{ background:minRating>0||maxTime<60||freeDeliveryOnly||vegOnly?BLUE:'#fff', color:minRating>0||maxTime<60||freeDeliveryOnly||vegOnly?'#fff':BLUE, border:`1.5px solid ${BLUE}`, borderRadius:'8px', padding:'7px 12px', fontSize:'12px', fontWeight:'600', cursor:'pointer' }}>🎛️ Filter</button>
          </div>
        </div>
        <div className="res-grid" style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))', gap:'16px' }}>
          {filteredRestaurants.map(r=>(
            <div key={r.id} className="res-card" style={{ background:'#fff', borderRadius:'16px', overflow:'hidden', cursor:'pointer', boxShadow:'0 2px 8px rgba(79,70,229,0.08)', transition:'transform 0.2s, box-shadow 0.2s' }} onClick={()=>{setCart([]);setSelectedRestaurant(r);setPage('menu');setActiveTab('home');}}>
              <div style={{ position:'relative' }}>
                <img className="res-card-img" src={r.image} alt={r.name} style={{ width:'100%', height:'144px', objectFit:'cover' }}/>
                <div style={{ position:'absolute', bottom:'8px', left:'8px', background:'#fff', color:BLUE, padding:'3px 8px', borderRadius:'5px', fontSize:'10px', fontWeight:'700', boxShadow:'0 2px 6px rgba(79,70,229,0.15)' }}>🏷️ {r.offer}</div>
                {r.liveOffer&&<div style={{ position:'absolute', top:'8px', right:'8px', background:'#ef4444', color:'#fff', padding:'3px 7px', borderRadius:'5px', fontSize:'9px', fontWeight:'700' }}>🔴 LIVE</div>}
              </div>
              <div className="res-card-body" style={{ padding:'11px 13px' }}>
                <div style={{ display:'flex', gap:'4px', marginBottom:'4px', flexWrap:'wrap' }}>{r.tags?.map(t=><span key={t} style={{ background:BLUE_LIGHT, color:BLUE, fontSize:'9px', padding:'1px 6px', borderRadius:'10px', fontWeight:'600' }}>{t}</span>)}</div>
                <div className="res-card-name" style={{ fontWeight:'800', fontSize:'14px', color:'#1e1b4b' }}>{r.name}</div>
                <div className="res-card-cuisine" style={{ color:'#6b7280', fontSize:'11px', margin:'2px 0' }}>{r.cuisine}</div>
                <div style={{ color:'#ef4444', fontSize:'10px', fontWeight:'600', margin:'2px 0' }}>{r.liveOffer}</div>
                <hr style={{ border:'none', borderTop:'1px dashed #e0e0f0', margin:'7px 0' }}/>
                <div className="res-card-meta" style={{ display:'flex', justifyContent:'space-between', alignItems:'center', fontSize:'10px' }}>
                  <span style={{ background:'#48c774', color:'#fff', padding:'2px 7px', borderRadius:'5px', fontSize:'10px', fontWeight:'700' }}>⭐ {r.rating}</span>
                  <span style={{ color:'#6b7280' }}>🕐 {r.time}</span>
                  <span style={{ color:'#6b7280' }}>🛵 {r.deliveryFee}</span>
                  <span style={{ color:BLUE, fontWeight:'700' }}>₹{r.startingPrice}+</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER — desktop only */}
      <footer className="desktop-nav" style={{ background:'#f3f4f6', padding:'32px', borderTop:'1px solid #e5e7eb', display:'block' }}>
        <div className="footer-grid footer-pad" style={{ maxWidth:'1100px', margin:'0 auto', display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(160px,1fr))', gap:'24px' }}>
          <div><p style={{ color:BLUE, fontWeight:'900', fontSize:'20px', margin:'0 0 5px' }}>⚡ Speedo</p><p style={{ color:'#6b7280', fontSize:'11px', margin:0 }}>© 2025 Speedo Technologies<br/>Bhatkal, Karnataka</p><div style={{ display:'flex', gap:'8px', marginTop:'10px' }}>{['📘','📸','🐦','▶️'].map((icon,i)=><div key={i} style={{ width:'28px', height:'28px', background:BLUE_LIGHT, borderRadius:'7px', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', fontSize:'12px' }}>{icon}</div>)}</div></div>
          <div><p style={{ fontWeight:'800', color:'#1e1b4b', marginBottom:'10px', fontSize:'13px' }}>Company</p>{['About Us','Careers','Team','Blog'].map(l=><p key={l} style={{ color:'#6b7280', fontSize:'12px', margin:'5px 0', cursor:'pointer' }}>{l}</p>)}</div>
          <div><p style={{ fontWeight:'800', color:'#1e1b4b', marginBottom:'10px', fontSize:'13px' }}>Contact</p>{['Help & Support','Partner With Us','Ride With Us'].map(l=><p key={l} style={{ color:'#6b7280', fontSize:'12px', margin:'5px 0', cursor:'pointer' }}>{l}</p>)}</div>
          <div><p style={{ fontWeight:'800', color:'#1e1b4b', marginBottom:'10px', fontSize:'13px' }}>Legal</p>{['Terms & Conditions','Privacy Policy','Refund Policy'].map(l=><p key={l} style={{ color:'#6b7280', fontSize:'12px', margin:'5px 0', cursor:'pointer' }}>{l}</p>)}</div>
          <div><p style={{ fontWeight:'800', color:'#1e1b4b', marginBottom:'10px', fontSize:'13px' }}>Serving</p>{['Bhatkal','Kumta','Honavar','Sirsi','Karwar'].map(l=><p key={l} style={{ color:'#6b7280', fontSize:'12px', margin:'5px 0', cursor:'pointer' }}>{l}</p>)}</div>
        </div>
        <div style={{ borderTop:'1px solid #e5e7eb', marginTop:'24px', paddingTop:'18px', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'12px', maxWidth:'1100px', margin:'24px auto 0' }}>
          <p style={{ color:'#6b7280', fontSize:'12px', margin:0 }}>Download the Speedo app for the best experience!</p>
          <div style={{ display:'flex', gap:'10px' }}>
            <div style={{ background:'#000', color:'#fff', padding:'8px 16px', borderRadius:'8px', cursor:'pointer', fontSize:'12px', fontWeight:'600' }}>🍎 App Store</div>
            <div style={{ background:'#000', color:'#fff', padding:'8px 16px', borderRadius:'8px', cursor:'pointer', fontSize:'12px', fontWeight:'600' }}>▶️ Google Play</div>
          </div>
        </div>
      </footer>

      <BottomNav/>{showChat&&<Chatbot/>}<ChatFloatBtn/>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.6}}`}</style>
    </div>
  );
}