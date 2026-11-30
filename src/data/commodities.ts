export interface Commodity {
  name: string;
  category: 'Agricultural Commodities';
  image: string;
  imageSrcSet?: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  description: string;
}

export const commodities: Commodity[] = [
  {
    name: 'Maize',
    category: 'Agricultural Commodities',
    image: '/commodities/photos/maize-480.webp',
    imageSrcSet:
      '/commodities/photos/maize-480.webp 480w, /commodities/photos/maize-640.webp 640w, /commodities/photos/maize-960.webp 960w, /commodities/photos/maize-1280.webp 1280w',
    imageWidth: 480,
    imageHeight: 320,
    imageAlt: 'Close-up of fresh white maize kernels',
    description:
      'A staple grain used for food and feed. We coordinate maize sourcing to match buyer requirements for volume, quality, packaging, and delivery.',
  },
  {
    name: 'Soybeans',
    category: 'Agricultural Commodities',
    image: '/commodities/photos/soybeans-480.webp',
    imageSrcSet:
      '/commodities/photos/soybeans-480.webp 480w, /commodities/photos/soybeans-960.webp 960w',
    imageWidth: 480,
    imageHeight: 615,
    imageAlt: 'Close-up of soybeans in a harvest setting',
    description:
      'A versatile oilseed used in food products and animal feed. Supply can be arranged to meet agreed specifications, order volumes, and delivery schedules.',
  },
  {
    name: 'Groundnuts',
    category: 'Agricultural Commodities',
    image: '/commodities/photos/groundnuts-480.webp',
    imageSrcSet:
      '/commodities/photos/groundnuts-480.webp 480w, /commodities/photos/groundnuts-960.webp 960w',
    imageWidth: 480,
    imageHeight: 640,
    imageAlt: 'Close-up of unshelled groundnuts',
    description:
      'A widely used food and oilseed crop. We help coordinate groundnut supply against buyer requirements for grade, quantity, packaging, and destination.',
  },
  {
    name: 'Pigeon Peas',
    category: 'Agricultural Commodities',
    image: '/commodities/photos/pigeon-peas.webp',
    imageWidth: 334,
    imageHeight: 173,
    imageAlt: 'Dried pigeon peas in a wooden bowl',
    description:
      'A protein-rich pulse cultivated across the region. Orders can be coordinated to align with requested quality, volume, packaging, and timing.',
  },
  {
    name: 'Rice',
    category: 'Agricultural Commodities',
    image: '/commodities/photos/rice-638.webp',
    imageWidth: 638,
    imageHeight: 480,
    imageAlt: 'Close-up of white rice grains',
    description:
      'A staple cereal supplied for food markets and institutional procurement. We coordinate sourcing according to agreed product specifications and delivery needs.',
  },
];
