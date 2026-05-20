require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const Product = require('./models/Product');

const productMetadata = {
  'wheat_bold.png': {
    name: 'Extra 496 Bold Wheat (30 kg) / એક્સ્ટ્રા ૪૯૬ બોલ્ડ ઘઉં (૩૦ kg)',
    ourPrice: 1000,
    marketPrice: 1100
  },
  'pudina_aam_panna.png': {
    name: 'Jalani Pudina Aam Panna / પુદીના આમ પન્ના',
    ourPrice: 145,
    marketPrice: 195
  },
  'castor_oil.png': {
    name: 'Original Castor Oil (1L) / ઓરિજનલ દિવેલ ૧ લિટર પૂરું',
    ourPrice: 142,
    marketPrice: 160
  },
  'green_dhani.png': {
    name: 'Extra Quality Green Dhani / એક્સ્ટ્રાક્વાલિટી ગ્રીન ધાણી',
    ourPrice: 190,
    marketPrice: 210
  },
  'sabudana.png': {
    name: 'Sabudana Super Quality / સાબુદાણા સુપર ક્વાલિટી',
    ourPrice: 50,
    marketPrice: 60
  },
  'chana_dal.png': {
    name: 'Laxmi Sortex Chana Dal / નવી સીઝન ની ચણા દાળ',
    ourPrice: 70,
    marketPrice: 85
  },
  'kamod_rice.png': {
    name: 'Kamod Khichdi Rice / કમૌદ ખીચડી ચોખા',
    ourPrice: 90,
    marketPrice: 100
  },
  'closeup_paste.png': {
    name: 'Closeup Toothpaste (300g) / ક્લોઝઅપ ૩૦૦g',
    ourPrice: 155,
    marketPrice: 250
  },
  'colgate_paste.png': {
    name: 'Colgate Strong Teeth (300g) / કોલગેટ ન્યૂ ૩૦૦g',
    ourPrice: 150,
    marketPrice: 200
  },
  'jeera_bold.png': {
    name: 'Sortex Bold Cumin / સીઝન માં ભરવા નવું સોર્ટૅક્સ અને બોલ્ડ જીરું',
    ourPrice: 260,
    marketPrice: 300
  },
  'toor_dal.png': {
    name: 'Laxmi Toor Dal (Vasad Madhi) / સુપર દાળ વાસદ',
    ourPrice: 120,
    marketPrice: 140
  },
  'coriander_cumin.png': {
    name: 'Madhuvan Coriander Cumin Powder (500g) / મધુવન ધાણાજીરું 500g',
    ourPrice: 125,
    marketPrice: 200
  },
  'turmeric_powder.png': {
    name: 'Shree Ganesh Turmeric Powder Salem (1kg) / નવું હળદર સેલમ ગણેશ ૧kg',
    ourPrice: 280,
    marketPrice: 515
  },
  'bournvita.png': {
    name: 'Bournvita Pouch (1kg) / બોર્નવિટા 1kg પાઉચ',
    ourPrice: 380,
    marketPrice: 458
  },
  'chilli_powder.png': {
    name: 'Shree Ganesh Chilli Powder (1kg) / ગણેશ મરચું ૧kg',
    ourPrice: 320,
    marketPrice: 565
  },
  'soya_chunks.png': {
    name: 'Fortune Soya Chunks (1kg) / ફોર્ચ્યુન સોયા વડી ૧kg',
    ourPrice: 130,
    marketPrice: 169
  },
  'makhana.png': {
    name: 'Rajbhog Makhana (250g) / રાજભોગ મખાણા 250g',
    ourPrice: 250,
    marketPrice: 400
  },
  'dry_coconut.png': {
    name: 'Dry Coconut / Shreefal / શ્રીફળ',
    ourPrice: 30,
    marketPrice: 40
  },
  'medimix_soap.png': {
    name: 'Medimix Ayurvedic Soap Pack / મેડિમિક્સ આર્યુવેદીક સોપ',
    ourPrice: 190,
    marketPrice: 225
  },
  'popcorn_seeds.png': {
    name: 'Popcorn Seeds (Makai Dhani) (200g) / મકાઈ ધાણી ૨૦૦g',
    ourPrice: 25,
    marketPrice: 40
  },
  'kolhapuri_mamra.png': {
    name: 'Laxmi Kolhapuri Mamra (400g) / કોલ્હાપુરી મમરા',
    ourPrice: 55,
    marketPrice: 80
  },
  'bumaan_dates.png': {
    name: 'Bumaan Dates (500g) / બુમન ખજૂર 500g',
    ourPrice: 60,
    marketPrice: 80
  },
  'kimia_dates.png': {
    name: 'Original Kimia Dates / કીમિયા ઓરિજિનલ ખજૂર',
    ourPrice: 150,
    marketPrice: 200
  },
  'nihar_amla.png': {
    name: 'Nihar Shanti Amla Hair Oil (500ml) / શાંતિ બદામ આવલા 500ml',
    ourPrice: 145,
    marketPrice: 175
  },
  'dabur_amla.png': {
    name: 'Dabur Amla Hair Oil Combo (500ml) / ડાબર આમલા 500ml',
    ourPrice: 160,
    marketPrice: 207
  },
  'dabur_red.png': {
    name: 'Dabur Red Toothpaste (300g) / ડાબર રેડ પેસ્ટ ૩૦૦g',
    ourPrice: 132,
    marketPrice: 222
  },
  'vicks_vaporub.png': {
    name: 'Vicks VapoRub (25ml) / વિક્સ વેપોરબ 25 mL',
    ourPrice: 85,
    marketPrice: 99
  },
  'all_out.png': {
    name: 'All Out Ultra / ઓલ આઉટ અલ્ટ્રા',
    ourPrice: 130,
    marketPrice: 165
  },
  'lux_soap.png': {
    name: 'Lux Soap / લક્સ સોપ',
    ourPrice: 125,
    marketPrice: 140
  },
  'sesame_seeds.png': {
    name: 'Sesame Seeds Refined Sortex (1kg) / તલ રિફાઇન સર્ટૅક્સ 1 kg',
    ourPrice: 140,
    marketPrice: 160
  }
};

async function seed() {
  console.log('Connecting to MongoDB Atlas...');
  const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/bhagvati_kirana';
  await mongoose.connect(mongoUri);
  console.log('Connected successfully to MongoDB Atlas.');

  console.log('Clearing existing products in the collection...');
  await Product.deleteMany({});
  console.log('Existing products cleared.');

  const photosDir = path.join(__dirname, '..', 'product photos', 'cropped_clean');
  const files = fs.readdirSync(photosDir);
  console.log(`Found ${files.length} cropped files in product photos/cropped_clean directory.`);

  let seededCount = 0;

  for (const filename of files) {
    if (!filename.endsWith('.jpg') && !filename.endsWith('.jpeg') && !filename.endsWith('.png')) {
      console.log(`Skipping non-image file: ${filename}`);
      continue;
    }

    const metadata = productMetadata[filename];
    if (!metadata) {
      console.warn(`WARNING: No metadata defined for file: ${filename}. Skipping.`);
      continue;
    }

    const filePath = path.join(photosDir, filename);
    const fileBuffer = fs.readFileSync(filePath);
    const base64Data = fileBuffer.toString('base64');
    
    const mimeType = 'image/png'; // All crops saved as PNG by Pillow script
    const dataUrl = `data:${mimeType};base64,${base64Data}`;

    const newProduct = new Product({
      name: metadata.name,
      ourPrice: metadata.ourPrice,
      marketPrice: metadata.marketPrice,
      image: dataUrl,
      cloudinaryPublicId: 'local-base64'
    });

    await newProduct.save();
    seededCount++;
    console.log(`[${seededCount}/${Object.keys(productMetadata).length}] Successfully seeded: "${metadata.name}" (${filename})`);
  }

  console.log(`Seeding process finished! Total products seeded: ${seededCount}`);
  await mongoose.connection.close();
  console.log('MongoDB connection closed.');
}

seed().catch(err => {
  console.error('Error seeding products:', err);
  process.exit(1);
});
