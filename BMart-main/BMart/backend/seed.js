const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');
require('dotenv').config();

const sampleProducts = [
  { name: 'iPhone 15 Pro', description: 'Latest Apple smartphone with A17 Pro chip', price: 134900, category: 'Electronics', stock: 15, avgRating: 4.8 },
  { name: 'Samsung Galaxy S24', description: 'Flagship Android phone with AI features', price: 79999, category: 'Electronics', stock: 20, avgRating: 4.7 },
  { name: 'Sony WH-1000XM5', description: 'Industry leading noise cancelling headphones', price: 24990, category: 'Electronics', stock: 30, avgRating: 4.9 },
  { name: 'boAt Airdopes 141', description: 'True wireless earbuds with 42H battery', price: 1299, category: 'Electronics', stock: 100, avgRating: 4.3 },
  { name: 'MacBook Air M2', description: '13 inch laptop with Apple M2 chip 8GB RAM', price: 114900, category: 'Electronics', stock: 10, avgRating: 4.9 },
  { name: "Levi's 511 Slim Jeans", description: 'Classic slim fit jeans in stretch denim', price: 3499, category: 'Fashion', stock: 50, avgRating: 4.5 },
  { name: 'Nike Air Force 1', description: 'Iconic white leather sneakers', price: 7495, category: 'Fashion', stock: 40, avgRating: 4.6 },
  { name: 'Zara Oversized Hoodie', description: 'Comfortable oversized hoodie in premium fleece', price: 2990, category: 'Fashion', stock: 60, avgRating: 4.2 },
  { name: 'Ray-Ban Aviator Sunglasses', description: 'Classic gold frame with green polarized lenses', price: 8490, category: 'Fashion', stock: 25, avgRating: 4.7 },
  { name: 'Tata Tea Premium 1kg', description: 'Rich and aromatic tea from finest Assam estates', price: 399, category: 'Food', stock: 200, avgRating: 4.4 },
  { name: 'Organic Honey 500g', description: 'Pure raw unfiltered organic forest honey', price: 549, category: 'Food', stock: 80, avgRating: 4.8 },
  { name: 'Cadbury Bournville Dark Chocolate', description: 'Rich dark chocolate 50% cocoa pack of 3', price: 299, category: 'Food', stock: 150, avgRating: 4.6 },
  { name: 'Yoga Bar Protein Granola 400g', description: 'High protein breakfast granola with almonds', price: 449, category: 'Food', stock: 90, avgRating: 4.3 },
  { name: 'Atomic Habits', description: 'Easy and proven way to build good habits', price: 399, category: 'Books', stock: 120, avgRating: 4.9 },
  { name: 'The Alchemist', description: 'A magical story about following your dreams', price: 299, category: 'Books', stock: 100, avgRating: 4.8 },
  { name: 'Rich Dad Poor Dad', description: 'What the rich teach their kids about money', price: 349, category: 'Books', stock: 80, avgRating: 4.7 },
  { name: 'JavaScript The Good Parts', description: 'Essential guide to JavaScript best practices', price: 599, category: 'Books', stock: 60, avgRating: 4.5 },
  { name: 'Yonex Badminton Racket', description: 'Lightweight carbon fiber racket for intermediate players', price: 1899, category: 'Sports', stock: 45, avgRating: 4.5 },
  { name: 'Nivia Football Size 5', description: 'Official size and weight football for outdoor matches', price: 799, category: 'Sports', stock: 70, avgRating: 4.3 },
  { name: 'Boldfit Yoga Mat 6mm', description: 'Non slip thick yoga mat with carrying strap', price: 699, category: 'Sports', stock: 90, avgRating: 4.4 },
  { name: 'Philips Air Fryer HD9200', description: '4.1L air fryer with rapid air technology 1400W', price: 7995, category: 'Home', stock: 25, avgRating: 4.6 },
  { name: 'Milton Thermosteel Flask 1L', description: 'Double wall insulated flask keeps hot cold 24 hours', price: 899, category: 'Home', stock: 100, avgRating: 4.7 },
  { name: 'IKEA LACK Side Table', description: 'Simple and stylish side table in white finish', price: 1999, category: 'Home', stock: 30, avgRating: 4.1 },
  { name: 'Mamaearth Vitamin C Face Wash', description: 'Brightening face wash with vitamin C and turmeric', price: 299, category: 'Beauty', stock: 150, avgRating: 4.5 },
  { name: 'WOW Skin Science Hair Oil', description: 'Onion black seed oil for hair growth anti hairfall', price: 499, category: 'Beauty', stock: 110, avgRating: 4.6 },
  { name: 'Neutrogena Moisturizing Cream', description: 'Deep moisture cream for dry skin dermatologist recommended', price: 599, category: 'Beauty', stock: 75, avgRating: 4.7 },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('✅ Connected to MongoDB');

  let seller = await User.findOne({ email: 'seller@bmart.com' });
  if (!seller) {
    seller = await User.create({
      name: 'BMart Official',
      email: 'seller@bmart.com',
      password: 'seller123',
      role: 'seller'
    });
    console.log('✅ Seller created');
  }

  await Product.deleteMany({});
  const products = sampleProducts.map(p => ({ ...p, seller: seller._id }));
  await Product.insertMany(products);
  console.log(`✅ ${products.length} products added!`);
  console.log('🎉 Open http://localhost:5173/products');
  mongoose.disconnect();
}

seed().catch(err => { console.error(err); mongoose.disconnect(); });