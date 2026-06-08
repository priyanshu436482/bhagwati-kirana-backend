const productPhotos = [
  {
    file: 'IMG-20260520-WA0005.jpg',
    key: 'wheat_bold',
    name: 'Extra 496 Bold Wheat (30 kg) / àªàª•à«àª¸à«àªŸà«àª°àª¾ à«ªà«¯à«¬ àª¬à«‹àª²à«àª¡ àª˜àª‰àª‚ (à«©à«¦ kg)',
    ourPrice: 1000,
    marketPrice: 1100
  },
  {
    file: 'IMG-20260520-WA0045.jpg',
    key: 'pudina_aam_panna',
    name: 'Jalani Pudina Aam Panna / àªªà«àª¦à«€àª¨àª¾ àª†àª® àªªàª¨à«àª¨àª¾',
    ourPrice: 145,
    marketPrice: 195
  },
  {
    file: 'IMG-20260520-WA0006.jpg',
    key: 'castor_oil',
    name: 'Original Castor Oil (1L) / àª“àª°àª¿àªœàª¨àª² àª¦àª¿àªµà«‡àª² à«§ àª²àª¿àªŸàª° àªªà«‚àª°à«àª‚',
    ourPrice: 142,
    marketPrice: 160
  },
  {
    file: 'IMG-20260520-WA0044.jpg',
    key: 'green_dhani',
    name: 'Extra Quality Green Dhani / àªàª•à«àª¸à«àªŸà«àª°àª¾àª•à«àªµàª¾àª²àª¿àªŸà«€ àª—à«àª°à«€àª¨ àª§àª¾àª£à«€',
    ourPrice: 190,
    marketPrice: 210
  },
  {
    file: 'IMG-20260520-WA0042.jpg',
    key: 'sabudana',
    name: 'Sabudana Super Quality / àª¸àª¾àª¬à«àª¦àª¾àª£àª¾ àª¸à«àªªàª° àª•à«àªµàª¾àª²àª¿àªŸà«€',
    ourPrice: 50,
    marketPrice: 60
  },
  {
    file: 'IMG-20260520-WA0043.jpg',
    key: 'chana_dal',
    name: 'Laxmi Sortex Chana Dal / àª¨àªµà«€ àª¸à«€àªàª¨ àª¨à«€ àªšàª£àª¾ àª¦àª¾àª³',
    ourPrice: 70,
    marketPrice: 85
  },
  {
    file: 'IMG-20260520-WA0040.jpg',
    key: 'kamod_rice',
    name: 'Kamod Khichdi Rice / àª•àª®à«Œàª¦ àª–à«€àªšàª¡à«€ àªšà«‹àª–àª¾',
    ourPrice: 90,
    marketPrice: 100
  },
  {
    file: 'IMG-20260520-WA0021.jpg',
    key: 'closeup_paste',
    name: 'Closeup Toothpaste (300g) / àª•à«àª²à«‹àªàª…àªª à«©à«¦à«¦g',
    ourPrice: 155,
    marketPrice: 250
  },
  {
    file: 'IMG-20260520-WA0041.jpg',
    key: 'colgate_paste',
    name: 'Colgate Strong Teeth (300g) / àª•à«‹àª²àª—à«‡àªŸ àª¨à«àª¯à«‚ à«©à«¦à«¦g',
    ourPrice: 150,
    marketPrice: 200
  },
  {
    file: 'IMG-20260520-WA0022.jpg',
    key: 'jeera_bold',
    name: 'Sortex Bold Cumin / àª¸à«€àªàª¨ àª®àª¾àª‚ àª­àª°àªµàª¾ àª¨àªµà«àª‚ àª¸à«‹àª°à«àªŸà«…àª•à«àª¸ àª…àª¨à«‡ àª¬à«‹àª²à«àª¡ àªœà«€àª°à«àª‚',
    ourPrice: 260,
    marketPrice: 300
  },
  {
    file: 'IMG-20260520-WA0039.jpg',
    key: 'toor_dal',
    name: 'Laxmi Toor Dal (Vasad Madhi) / àª¸à«àªªàª° àª¦àª¾àª³ àªµàª¾àª¸àª¦',
    ourPrice: 120,
    marketPrice: 140
  },
  {
    file: 'IMG-20260520-WA0033.jpg',
    key: 'coriander_cumin',
    name: 'Madhuvan Coriander Cumin Powder (500g) / àª®àª§à«àªµàª¨ àª§àª¾àª£àª¾àªœà«€àª°à«àª‚ 500g',
    ourPrice: 125,
    marketPrice: 200
  },
  {
    file: 'IMG-20260520-WA0035.jpg',
    key: 'turmeric_powder',
    name: 'Shree Ganesh Turmeric Powder Salem (1kg) / àª¨àªµà«àª‚ àª¹àª³àª¦àª° àª¸à«‡àª²àª® àª—àª£à«‡àª¶ à«§kg',
    ourPrice: 280,
    marketPrice: 515
  },
  {
    file: 'IMG-20260520-WA0027.jpg',
    key: 'bournvita',
    name: 'Bournvita Pouch (1kg) / àª¬à«‹àª°à«àª¨àªµàª¿àªŸàª¾ 1kg àªªàª¾àª‰àªš',
    ourPrice: 380,
    marketPrice: 458
  },
  {
    file: 'IMG-20260520-WA0029.jpg',
    key: 'chilli_powder',
    name: 'Shree Ganesh Chilli Powder (1kg) / àª—àª£à«‡àª¶ àª®àª°àªšà«àª‚ à«§kg',
    ourPrice: 320,
    marketPrice: 565
  },
  {
    file: 'IMG-20260520-WA0012.jpg',
    key: 'soya_chunks',
    name: 'Fortune Soya Chunks (1kg) / àª«à«‹àª°à«àªšà«àª¯à«àª¨ àª¸à«‹àª¯àª¾ àªµàª¡à«€ à«§kg',
    ourPrice: 130,
    marketPrice: 169
  },
  {
    file: 'IMG-20260520-WA0026.jpg',
    key: 'makhana',
    name: 'Rajbhog Makhana (250g) / àª°àª¾àªœàª­à«‹àª— àª®àª–àª¾àª£àª¾ 250g',
    ourPrice: 250,
    marketPrice: 400
  },
  {
    file: 'IMG-20260520-WA0023.jpg',
    key: 'dry_coconut',
    name: 'Dry Coconut / Shreefal / àª¶à«àª°à«€àª«àª³',
    ourPrice: 30,
    marketPrice: 40
  },
  {
    file: 'IMG-20260520-WA0024.jpg',
    key: 'medimix_soap',
    name: 'Medimix Ayurvedic Soap Pack / àª®à«‡àª¡àª¿àª®àª¿àª•à«àª¸ àª†àª°à«àª¯à«àªµà«‡àª¦à«€àª• àª¸à«‹àªª',
    ourPrice: 190,
    marketPrice: 225
  },
  {
    file: 'IMG-20260520-WA0019.jpg',
    key: 'popcorn_seeds',
    name: 'Popcorn Seeds (Makai Dhani) (200g) / àª®àª•àª¾àªˆ àª§àª¾àª£à«€ à«¨à«¦à«¦g',
    ourPrice: 25,
    marketPrice: 40
  },
  {
    file: 'IMG-20260520-WA0020.jpg',
    key: 'kolhapuri_mamra',
    name: 'Laxmi Kolhapuri Mamra (400g) / àª•à«‹àª²à«àª¹àª¾àªªà«àª°à«€ àª®àª®àª°àª¾',
    ourPrice: 55,
    marketPrice: 80
  },
  {
    file: 'IMG-20260520-WA0018.jpg',
    key: 'bumaan_dates',
    name: 'Bumaan Dates (500g) / àª¬à«àª®àª¨ àª–àªœà«‚àª° 500g',
    ourPrice: 60,
    marketPrice: 80
  },
  {
    file: 'IMG-20260520-WA0016.jpg',
    key: 'kimia_dates',
    name: 'Original Kimia Dates / àª•à«€àª®àª¿àª¯àª¾ àª“àª°àª¿àªœàª¿àª¨àª² àª–àªœà«‚àª°',
    ourPrice: 150,
    marketPrice: 200
  },
  {
    file: 'IMG-20260520-WA0014.jpg',
    key: 'nihar_amla',
    name: 'Nihar Shanti Amla Hair Oil (500ml) / àª¶àª¾àª‚àª¤àª¿ àª¬àª¦àª¾àª® àª†àªµàª²àª¾ 500ml',
    ourPrice: 145,
    marketPrice: 175
  },
  {
    file: 'IMG-20260520-WA0017.jpg',
    key: 'dabur_amla',
    name: 'Dabur Amla Hair Oil Combo (500ml) / àª¡àª¾àª¬àª° àª†àª®àª²àª¾ 500ml',
    ourPrice: 160,
    marketPrice: 207
  },
  {
    file: 'IMG-20260520-WA0010.jpg',
    key: 'dabur_red',
    name: 'Dabur Red Toothpaste (300g) / àª¡àª¾àª¬àª° àª°à«‡àª¡ àªªà«‡àª¸à«àªŸ à«©à«¦à«¦g',
    ourPrice: 132,
    marketPrice: 222
  },
  {
    file: 'IMG-20260520-WA0011.jpg',
    key: 'vicks_vaporub',
    name: 'Vicks VapoRub (25ml) / àªµàª¿àª•à«àª¸ àªµà«‡àªªà«‹àª°àª¬ 25 mL',
    ourPrice: 85,
    marketPrice: 99
  },
  {
    file: 'IMG-20260520-WA0007.jpg',
    key: 'all_out',
    name: 'All Out Ultra / àª“àª² àª†àª‰àªŸ àª…àª²à«àªŸà«àª°àª¾',
    ourPrice: 130,
    marketPrice: 165
  },
  {
    file: 'IMG-20260520-WA0009.jpg',
    key: 'lux_soap',
    name: 'Lux Soap / àª²àª•à«àª¸ àª¸à«‹àªª',
    ourPrice: 125,
    marketPrice: 140
  },
  {
    file: 'IMG-20260520-WA0008.jpg',
    key: 'sesame_seeds',
    name: 'Sesame Seeds Refined Sortex (1kg) / àª¤àª² àª°àª¿àª«àª¾àª‡àª¨ àª¸àª°à«àªŸà«…àª•à«àª¸ 1 kg',
    ourPrice: 140,
    marketPrice: 160
  }
];

module.exports = productPhotos;
