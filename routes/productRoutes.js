const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');
const cloudinary = require('cloudinary').v2;

// Configure cloudinary with env variables (though it usually auto-configures if CLOUDINARY_URL is present, we ensure it here)
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// @route   GET /api/products
// @desc    Get all products
// @access  Public
router.get('/', async (req, res) => {
  try {
    const products = await Product.find({}).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ 
      message: 'Server Error: Could not fetch products', 
      error: error.message, 
      stack: error.stack 
    });
  }
});

// @route   GET /api/products/:id
// @desc    Get single product
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error: Could not fetch product' });
  }
});

// @route   POST /api/products
// @desc    Create a product
// @access  Private/Admin
router.post('/', protect, async (req, res) => {
  try {
    const { name, ourPrice, marketPrice, image, cloudinaryPublicId } = req.body;

    const product = new Product({
      name,
      ourPrice,
      marketPrice,
      image,
      cloudinaryPublicId
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(400).json({ message: 'Invalid product data', error: error.message });
  }
});

// @route   PUT /api/products/:id
// @desc    Update a product
// @access  Private/Admin
router.put('/:id', protect, async (req, res) => {
  try {
    const { name, ourPrice, marketPrice, image, cloudinaryPublicId } = req.body;

    const product = await Product.findById(req.params.id);

    if (product) {
      product.name = name || product.name;
      product.ourPrice = ourPrice || product.ourPrice;
      product.marketPrice = marketPrice || product.marketPrice;
      product.image = image || product.image;
      product.cloudinaryPublicId = cloudinaryPublicId || product.cloudinaryPublicId;

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(400).json({ message: 'Invalid product data', error: error.message });
  }
});

// @route   DELETE /api/products/:id
// @desc    Delete a product
// @access  Private/Admin
router.delete('/:id', protect, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      // Optional: Delete image from Cloudinary when product is deleted
      if (product.cloudinaryPublicId && product.cloudinaryPublicId !== 'local-base64') {
        try {
          await cloudinary.uploader.destroy(product.cloudinaryPublicId);
        } catch (cloudinaryError) {
          console.error("Error deleting image from Cloudinary:", cloudinaryError);
        }
      }

      await product.deleteOne();
      res.json({ message: 'Product removed' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error: Could not delete product', error: error.message });
  }
});

module.exports = router;
