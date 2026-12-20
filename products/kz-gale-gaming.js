window.PRODUCTS.push({
  id: 'kz-gale-gaming',
  name: 'KZ Gale Gaming',
  model: 'Gale Gaming',
  category: 'IEM',
  price: '75,000 Ks',
  priceNum: 75000,
  status: 'IN STOCK',
  description: 'Gaming-tuned dynamic driver IEM with accurate spatial imaging for clear footsteps, low latency, and crisp voice chat.',
  colors: ['Black', 'White'],
  cables: ['3.5mm With Mic', 'Type-C With Mic'],
  cablePrices: {
    '3.5mm With Mic': 75000,
    'Type-C With Mic': 80000
  },
  // Exact Color + Cable photo switcher (highest priority)
  variantImages: {
    'Black|3.5mm With Mic': 'photos/kz-gale/black-35.jpg',
    'Black|Type-C With Mic': 'photos/kz-gale/black-tc.jpg',
    'White|3.5mm With Mic': 'photos/kz-gale/white-35.jpg',
    'White|Type-C With Mic': 'photos/kz-gale/white-tc.jpg'
  },
  // Optional fallback if you only have color photos
  colorImages: {
    'Black': 'photos/kz-gale/black.jpg',
    'White': 'photos/kz-gale/white.jpg'
  },
  images: [
    'photos/kz-gale/img1.jpg',
    'photos/kz-gale/img2.jpg',
    'photos/kz-gale/img3.jpg',
    'photos/kz-gale/img4.jpg',
    'photos/kz-gale/black-35.jpg',
    'photos/kz-gale/black-tc.jpg',
    'photos/kz-gale/white-35.jpg',
    'photos/kz-gale/white-tc.jpg'
  ],
  specs: {
    Driver: 'Super-Linear Dynamic Driver',
    Impedance: '24Ω',
    Sensitivity: '107dB',
    Frequency: '10Hz – 20,000Hz',
    Connector: '0.75mm 2-Pin',
    Cable: '1.2m Dual-Mic Silver-Plated'
  }
});
