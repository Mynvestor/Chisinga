import { motion } from 'framer-motion';
import { Link } from 'react-router';
import { revealGroupVariants, revealItemVariants } from './motionVariants';

const services = [
  {
    number: '01',
    title: 'Agricultural Commodity Trading',
    description:
      'We engage in the sourcing and trading of agricultural commodities, connecting producers, suppliers and buyers through structured commodity trade. Our focus includes agricultural produce such as grains, oilseeds and other marketable commodities.',
    image: '/commodities/photos/maize-640.webp',
    imageSrcSet:
      '/commodities/photos/maize-640.webp 640w, /commodities/photos/maize-960.webp 960w, /commodities/photos/maize-1280.webp 1280w',
    imageWidth: 640,
    imageHeight: 427,
    imageAlt: 'Close-up of white maize kernels for agricultural commodity trading',
  },
  {
    number: '02',
    title: 'General Trading',
    description:
      'We participate in the trade and supply of a diverse range of commercial goods, responding to the varied purchasing requirements of businesses, institutions and other customers across different sectors.',
    image: '/images/activities/general-trading-640.webp',
    imageSrcSet:
      '/images/activities/general-trading-640.webp 640w, /images/activities/general-trading-1280.webp 1280w',
    imageWidth: 640,
    imageHeight: 960,
    imageAlt: 'Warehouse shelves stocked with commercial goods and industrial supplies',
  },
  {
    number: '03',
    title: 'Procurement & Sourcing',
    description:
      'We support procurement requirements through supplier identification, product sourcing and coordination of purchasing processes. We aim to connect clients with suitable products and reliable supply channels.',
    image: '/images/activities/procurement-sourcing-640.webp',
    imageSrcSet:
      '/images/activities/procurement-sourcing-640.webp 640w, /images/activities/procurement-sourcing-1280.webp 1280w',
    imageWidth: 640,
    imageHeight: 427,
    imageAlt: 'Two warehouse workers reviewing inventory on a digital tablet',
  },
  {
    number: '04',
    title: 'Imports & Exports',
    description:
      'We facilitate international trade by sourcing products from external markets and supporting the movement of goods across borders, connecting local and international trading opportunities.',
    image: '/images/hero/port-cranes-640.webp',
    imageSrcSet:
      '/images/hero/port-cranes-640.webp 640w, /images/hero/port-cranes-1280.webp 1280w',
    imageWidth: 640,
    imageHeight: 480,
    imageAlt: 'Cargo port cranes and ships at sunset',
  },
  {
    number: '05',
    title: 'Supply & Distribution',
    description:
      'We provide supply and distribution solutions designed to connect products with their intended customers. Our activities focus on coordinating orders, sourcing requirements and product delivery.',
    image: '/images/activities/supply-distribution-640.webp',
    imageSrcSet:
      '/images/activities/supply-distribution-640.webp 640w, /images/activities/supply-distribution-1280.webp 1280w',
    imageWidth: 640,
    imageHeight: 427,
    imageAlt: 'Warehouse worker checking packaged goods for delivery',
  },
];

export function BusinessActivitiesSection() {
  return (
    <section className="business-activities-section" id="business-activities">
      <motion.div
        className="business-activities-heading"
        variants={revealGroupVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.span className="eyebrow" variants={revealItemVariants}>
          Our Business Activities
        </motion.span>
        <motion.h2 variants={revealItemVariants}>
          Connecting markets. Sourcing solutions. Delivering value.
        </motion.h2>
        <motion.p variants={revealItemVariants}>
          Chisinga Trading Limited provides integrated trading, procurement and supply solutions,
          connecting businesses and institutions with products, suppliers and markets.
        </motion.p>
      </motion.div>

      <motion.div
        className="business-activities-grid content-width"
        variants={revealGroupVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.08 }}
      >
        {services.map((service) => (
          <motion.article
            className="business-service-card"
            key={service.number}
            variants={revealItemVariants}
            whileHover={{ y: -6 }}
          >
            <div className="business-service-card__image-wrap">
              <img
                src={service.image}
                srcSet={service.imageSrcSet}
                sizes="(min-width: 1200px) 40vw, (min-width: 768px) 48vw, 100vw"
                alt={service.imageAlt}
                width={service.imageWidth}
                height={service.imageHeight}
                loading="lazy"
                decoding="async"
              />
              <span className="business-service-card__number">{service.number}</span>
            </div>
            <div className="business-service-card__body">
              <h3>{service.title}</h3>
              <p className="business-service-card__description">{service.description}</p>
              <Link
                className="business-service-card__link"
                to={`/contact?service=${encodeURIComponent(service.title)}#contact-form`}
              >
                Make an Enquiry
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
