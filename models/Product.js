const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
  },
  ourPrice: {
    type: Number,
    required: [true, 'Our price is required'],
  },
  marketPrice: {
    type: Number,
    required: [true, 'Market price is required'],
  },
  image: {
    type: String,
    required: [true, 'Product image URL is required'],
  },
  cloudinaryPublicId: {
    type: String,
    required: [true, 'Cloudinary public ID is required'],
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Product', productSchema);
