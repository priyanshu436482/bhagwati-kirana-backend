const productPhotos = [
  {
    "file": "IMG-20260520-WA0005.jpg",
    "key": "wheat_bold",
    "name": "Extra 496 Bold Wheat (30 kg) / એક્સ્ટ્રા ૪૯૬ બોલ્ડ ઘઉં (૩૦ kg)",
    "ourPrice": 1000,
    "marketPrice": 1100
  },
  {
    "file": "IMG-20260520-WA0045.jpg",
    "key": "pudina_aam_panna",
    "name": "Jalani Pudina Aam Panna / પુદીના આમ પન્ના",
    "ourPrice": 145,
    "marketPrice": 195
  },
  {
    "file": "IMG-20260520-WA0006.jpg",
    "key": "castor_oil",
    "name": "Original Castor Oil (1L) / ઓરિજનલ દિવેલ ૧ લિટર પૂરું",
    "ourPrice": 142,
    "marketPrice": 160
  },
  {
    "file": "IMG-20260520-WA0044.jpg",
    "key": "green_dhani",
    "name": "Extra Quality Green Dhani / એક્સ્ટ્રાક્વાલિટી ગ્રીન ધાણી",
    "ourPrice": 190,
    "marketPrice": 210
  },
  {
    "file": "IMG-20260520-WA0042.jpg",
    "key": "sabudana",
    "name": "Sabudana Super Quality / સાબુદાણા સુપર ક્વાલિટી",
    "ourPrice": 50,
    "marketPrice": 60
  },
  {
    "file": "IMG-20260520-WA0043.jpg",
    "key": "chana_dal",
    "name": "Laxmi Sortex Chana Dal / નવી સીઝન ની ચણા દાળ",
    "ourPrice": 70,
    "marketPrice": 85
  },
  {
    "file": "IMG-20260520-WA0040.jpg",
    "key": "kamod_rice",
    "name": "Kamod Khichdi Rice / કમૌદ ખીચડી ચોખા",
    "ourPrice": 90,
    "marketPrice": 100
  },
  {
    "file": "IMG-20260520-WA0021.jpg",
    "key": "closeup_paste",
    "name": "Closeup Toothpaste (300g) / ક્લોઝઅપ ૩૦૦g",
    "ourPrice": 155,
    "marketPrice": 250
  },
  {
    "file": "IMG-20260520-WA0041.jpg",
    "key": "colgate_paste",
    "name": "Colgate Strong Teeth (300g) / કોલગેટ ન્યૂ ૩૦૦g",
    "ourPrice": 150,
    "marketPrice": 200
  },
  {
    "file": "IMG-20260520-WA0022.jpg",
    "key": "jeera_bold",
    "name": "Sortex Bold Cumin / સીઝન માં ભરવા નવું સોર્ટૅક્સ અને બોલ્ડ જીરું",
    "ourPrice": 260,
    "marketPrice": 300
  },
  {
    "file": "IMG-20260520-WA0039.jpg",
    "key": "toor_dal",
    "name": "Laxmi Toor Dal (Vasad Madhi) / સુપર દાળ વાસદ",
    "ourPrice": 120,
    "marketPrice": 140
  },
  {
    "file": "IMG-20260520-WA0033.jpg",
    "key": "coriander_cumin",
    "name": "Madhuvan Coriander Cumin Powder (500g) / મધુવન ધાણાજીરું 500g",
    "ourPrice": 125,
    "marketPrice": 200
  },
  {
    "file": "IMG-20260520-WA0035.jpg",
    "key": "turmeric_powder",
    "name": "Shree Ganesh Turmeric Powder Salem (1kg) / નવું હળદર સેલમ ગણેશ ૧kg",
    "ourPrice": 280,
    "marketPrice": 515
  },
  {
    "file": "IMG-20260520-WA0027.jpg",
    "key": "bournvita",
    "name": "Bournvita Pouch (1kg) / બોર્નવિટા 1kg પાઉચ",
    "ourPrice": 380,
    "marketPrice": 458
  },
  {
    "file": "IMG-20260520-WA0029.jpg",
    "key": "chilli_powder",
    "name": "Shree Ganesh Chilli Powder (1kg) / ગણેશ મરચું ૧kg",
    "ourPrice": 320,
    "marketPrice": 565
  },
  {
    "file": "IMG-20260520-WA0012.jpg",
    "key": "soya_chunks",
    "name": "Fortune Soya Chunks (1kg) / ફોર્ચ્યુન સોયા વડી ૧kg",
    "ourPrice": 130,
    "marketPrice": 169
  },
  {
    "file": "IMG-20260520-WA0026.jpg",
    "key": "makhana",
    "name": "Rajbhog Makhana (250g) / રાજભોગ મખાણા 250g",
    "ourPrice": 250,
    "marketPrice": 400
  },
  {
    "file": "IMG-20260520-WA0023.jpg",
    "key": "dry_coconut",
    "name": "Dry Coconut / Shreefal / શ્રીફળ",
    "ourPrice": 30,
    "marketPrice": 40
  },
  {
    "file": "IMG-20260520-WA0024.jpg",
    "key": "medimix_soap",
    "name": "Medimix Ayurvedic Soap Pack / મેડિમિક્સ આર્યુવેદીક સોપ",
    "ourPrice": 190,
    "marketPrice": 225
  },
  {
    "file": "IMG-20260520-WA0019.jpg",
    "key": "popcorn_seeds",
    "name": "Popcorn Seeds (Makai Dhani) (200g) / મકાઈ ધાણી ૨૦૦g",
    "ourPrice": 25,
    "marketPrice": 40
  },
  {
    "file": "IMG-20260520-WA0020.jpg",
    "key": "kolhapuri_mamra",
    "name": "Laxmi Kolhapuri Mamra (400g) / કોલ્હાપુરી મમરા",
    "ourPrice": 55,
    "marketPrice": 80
  },
  {
    "file": "IMG-20260520-WA0018.jpg",
    "key": "bumaan_dates",
    "name": "Bumaan Dates (500g) / બુમન ખજૂર 500g",
    "ourPrice": 60,
    "marketPrice": 80
  },
  {
    "file": "IMG-20260520-WA0016.jpg",
    "key": "kimia_dates",
    "name": "Original Kimia Dates / કીમિયા ઓરિજિનલ ખજૂર",
    "ourPrice": 150,
    "marketPrice": 200
  },
  {
    "file": "IMG-20260520-WA0014.jpg",
    "key": "nihar_amla",
    "name": "Nihar Shanti Amla Hair Oil (500ml) / શાંતિ બદામ આવલા 500ml",
    "ourPrice": 145,
    "marketPrice": 175
  },
  {
    "file": "IMG-20260520-WA0017.jpg",
    "key": "dabur_amla",
    "name": "Dabur Amla Hair Oil Combo (500ml) / ડાબર આમલા 500ml",
    "ourPrice": 160,
    "marketPrice": 207
  },
  {
    "file": "IMG-20260520-WA0010.jpg",
    "key": "dabur_red",
    "name": "Dabur Red Toothpaste (300g) / ડાબર રેડ પેસ્ટ ૩૦૦g",
    "ourPrice": 132,
    "marketPrice": 222
  },
  {
    "file": "IMG-20260520-WA0011.jpg",
    "key": "vicks_vaporub",
    "name": "Vicks VapoRub (25ml) / વિક્સ વેપોરબ 25 mL",
    "ourPrice": 85,
    "marketPrice": 99
  },
  {
    "file": "IMG-20260520-WA0007.jpg",
    "key": "all_out",
    "name": "All Out Ultra / ઓલ આઉટ અલ્ટ્રા",
    "ourPrice": 130,
    "marketPrice": 165
  },
  {
    "file": "IMG-20260520-WA0009.jpg",
    "key": "lux_soap",
    "name": "Lux Soap / લક્સ સોપ",
    "ourPrice": 125,
    "marketPrice": 140
  },
  {
    "file": "IMG-20260520-WA0008.jpg",
    "key": "sesame_seeds",
    "name": "Sesame Seeds Refined Sortex (1kg) / તલ રિફાઇન સર્ટૅક્સ 1 kg",
    "ourPrice": 140,
    "marketPrice": 160
  }
];

module.exports = productPhotos;
