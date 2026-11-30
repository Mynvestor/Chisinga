import { motion } from 'framer-motion';
import { Link } from 'react-router';
import { revealGroupVariants, revealItemVariants } from './motionVariants';

const valuePropositions = [
  {
    number: '01',
    title: 'Diversified Trading Capabilities',
    description:
      'Our involvement in agricultural commodity trading and general merchandise enables us to address a broad range of commercial purchasing and supply requirements.',
    icon: 'layers',
  },
  {
    number: '02',
    title: 'Sourcing & Procurement Focus',
    description:
      'We approach procurement through product identification, supplier sourcing and coordination of purchasing requirements to connect clients with suitable supply opportunities.',
    icon: 'search',
  },
  {
    number: '03',
    title: 'Quality-Conscious Approach',
    description:
      'We recognize the importance of product suitability, specifications and quality considerations in trading and procurement. Our approach emphasizes attention to client requirements and relevant product standards.',
    icon: 'shield',
  },
  {
    number: '04',
    title: 'Integrated Supply Solutions',
    description:
      'By bringing together trading, procurement, imports, exports and distribution activities, we provide an integrated approach to addressing different product and supply requirements.',
    icon: 'network',
  },
  {
    number: '05',
    title: 'Client-Focused Engagement',
    description:
      'We value clear communication and understanding the specific requirements of each business engagement, supporting constructive relationships with customers, suppliers and business partners.',
    icon: 'handshake',
  },
];

function ValueIcon({ type }: { type: string }) {
  if (type === 'search') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="6" />
        <path d="m16 16 4 4M8 11h6M11 8v6" />
      </svg>
    );
  }
  if (type === 'shield') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3 19 6v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3Z" />
        <path d="m9 12 2 2 4-5" />
      </svg>
    );
  }
  if (type === 'network') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="10" width="5" height="5" rx="1" />
        <rect x="16" y="10" width="5" height="5" rx="1" />
        <rect x="9.5" y="3" width="5" height="5" rx="1" />
        <path d="M8 12.5h8M12 8v4" />
      </svg>
    );
  }
  if (type === 'handshake') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m8 12-3-3-3 3 5 5 3-3M16 12l3-3 3 3-5 5-3-3" />
        <path d="m8 12 3-3h2l3 3-4 4-4-4ZM12 16l2 2M15 14l2 2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" />
    </svg>
  );
}

export function WhyChooseSection() {
  return (
    <section className="why-choose-section" id="why-choose-chisinga">
      <motion.div
        className="why-choose-heading"
        variants={revealGroupVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.span className="eyebrow" variants={revealItemVariants}>
          WHY CHOOSE US
        </motion.span>
        <motion.h2 variants={revealItemVariants}>Why Choose Chisinga?</motion.h2>
        <motion.p className="why-choose-headline" variants={revealItemVariants}>
          Built Around Your Trading and Supply Requirements.
        </motion.p>
        <motion.p className="why-choose-introduction" variants={revealItemVariants}>
          At Chisinga Trading Limited, we understand that successful business relationships depend
          on reliable sourcing, clear communication and an approach that responds to changing market
          requirements. We bring together diverse trading and procurement activities to support the
          supply needs of businesses and institutions.
        </motion.p>
      </motion.div>

      <motion.div
        className="why-choose-grid content-width"
        variants={revealGroupVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.08 }}
      >
        {valuePropositions.map((value) => (
          <motion.article
            className="why-choose-card"
            key={value.number}
            variants={revealItemVariants}
            whileHover={{ y: -5 }}
          >
            <div className="why-choose-card__top">
              <div className="why-choose-card__icon">
                <ValueIcon type={value.icon} />
              </div>
              <span className="why-choose-card__number">{value.number}</span>
            </div>
            <h3>{value.title}</h3>
            <p>{value.description}</p>
          </motion.article>
        ))}
      </motion.div>

      <motion.div
        className="why-choose-statement content-width"
        variants={revealItemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div>
          <h3>A Partner in Your Trading &amp; Supply Journey.</h3>
          <p>
            Whether sourcing agricultural commodities, procuring commercial products or coordinating
            supply requirements, Chisinga Trading Limited seeks to provide a responsive and structured
            approach to business engagements.
          </p>
        </div>
        <Link className="why-choose-statement__button" to="/contact#contact-form">
          Discuss Your Requirements
          <span aria-hidden="true">→</span>
        </Link>
      </motion.div>
    </section>
  );
}
