const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  stock: { type: Number, default: 0 },
  category: { 
    type: String, 
    enum: ['Men', 'Women', 'Fragrances'], 
    required: true 
  },
  subCategory: { 
    type: String, 
    enum: ['Unstitched', 'Stitched', 'Western', 'Sleepwear', 'For Him', 'For Her'], 
    required: true 
  },
  images: [String],
  onSale: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
