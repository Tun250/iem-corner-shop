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
  cables: ['3.5mm With Mic', 'DSP Type-C With Mic'],
  cablePrices: {
    '3.5mm With Mic': 80000,
    'DSP Type-C With Mic': 90000
  },
  // Exact Color + Cable photo switcher (highest priority)
  variantImages: {
    'Black|3.5mm With Mic': 'photos/kz-gale/black.jpg',
    'Black|Type-C With Mic': 'photos/kz-gale/dtcb.jpg',
    'White|DSP 3.5mm With Mic': 'photos/kz-gale/white-35.jpg',
    'White|DSP Type-C With Mic': 'photos/kz-gale/dtcw.jpg'
  },
  // Optional fallback if you only have color photos
  colorImages: {
   
  },
  images: [
    'photos/kz-gale/img1.jpg',
    'photos/kz-gale/img2.jpg',
    'photos/kz-gale/img3.jpg',
    'photos/kz-gale/img4.jpg',
    'photos/kz-gale/black.jpg',
    'photos/kz-gale/dtcb.jpg',
    'photos/kz-gale/white.jpg',
    'photos/kz-gale/dtcw.jpg'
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
