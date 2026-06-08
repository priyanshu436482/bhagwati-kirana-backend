require('dotenv').config();

const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const Product = require('./models/Product');
const productPhotos = require('./productPhotoMap');

const photosDir = path.join(__dirname, '..', 'product photos');

function imageToDataUrl(filename) {
  const filePath = path.join(photosDir, filename);
  const fileBuffer = fs.readFileSync(filePath);
  const ext = path.extname(filename).slice(1).toLowerCase();
  const mimeType = ext === 'jpg' ? 'jpeg' : ext;

  return `data:image/${mimeType};base64,${fileBuffer.toString('base64')}`;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function englishName(name) {
  return name.split('/')[0].trim();
}

async function syncProductPhotos() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/bhagvati_kirana';
  await mongoose.connect(mongoUri);

  let updated = 0;
  let created = 0;
  let unchanged = 0;
  let missingFiles = 0;
  let duplicatesRemoved = 0;

  for (const item of productPhotos) {
    const filePath = path.join(photosDir, item.file);

    if (!fs.existsSync(filePath)) {
      missingFiles += 1;
      console.warn(`[missing] ${item.file} for ${item.key}`);
      continue;
    }

    const image = imageToDataUrl(item.file);
    const matches = await Product.find({
      name: new RegExp(`^${escapeRegExp(englishName(item.name))}(\\s*/|$)`, 'i')
    }).sort({ createdAt: 1 });
    const product = matches[0];
    const productData = {
      name: item.name,
      ourPrice: item.ourPrice,
      marketPrice: item.marketPrice,
      image,
      cloudinaryPublicId: 'local-base64'
    };

    if (!product) {
      await Product.create(productData);
      created += 1;
      console.log(`[created] ${item.key} <- ${item.file}`);
      continue;
    }

    if (matches.length > 1) {
      const staleIds = matches.slice(1).map((match) => match._id);
      const result = await Product.deleteMany({ _id: { $in: staleIds } });
      duplicatesRemoved += result.deletedCount || 0;
      console.log(`[deduped] ${item.key}: removed ${result.deletedCount || 0} duplicate(s)`);
    }

    const isSame =
      product.image === image &&
      product.cloudinaryPublicId === 'local-base64' &&
      Number(product.ourPrice) === Number(item.ourPrice) &&
      Number(product.marketPrice) === Number(item.marketPrice);

    if (isSame) {
      unchanged += 1;
      continue;
    }

    product.ourPrice = item.ourPrice;
    product.marketPrice = item.marketPrice;
    product.image = image;
    product.cloudinaryPublicId = 'local-base64';
    await product.save();
    updated += 1;
    console.log(`[updated] ${item.key} <- ${item.file}`);
  }

  await mongoose.connection.close();
  console.log(`Done. Updated: ${updated}, Created: ${created}, Same: ${unchanged}, Duplicates removed: ${duplicatesRemoved}, Missing files: ${missingFiles}`);
}

syncProductPhotos().catch(async (error) => {
  console.error('Error syncing product photos:', error);
  await mongoose.connection.close().catch(() => {});
  process.exit(1);
});
