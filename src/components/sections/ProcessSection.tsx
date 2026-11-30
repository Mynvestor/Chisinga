import { motion } from 'framer-motion';
import { Link } from 'react-router';
import { revealGroupVariants, revealItemVariants } from './motionVariants';

const procurementSteps = [
  {
    number: '01',
    title: 'Requirement & Enquiry',
    description: 'We clarify required products, quantities, specifications and delivery arrangements with the client.',
    activities: [
      'Client enquiry and consultation',
      'Product, quantity and specification review',
      'Delivery requirement clarification',
    ],
    icon: 'clipboard',
  },
  {
    number: '02',
    title: 'Sourcing & Supplier Identification',
    description:
      'We identify suitable products and potential supply channels that align with client needs.',
    activities: [
      'Product identification',
      'Supplier and market sourcing',
      'Availability and suitability checks',
    ],
    icon: 'search',
  },
  {
    number: '03',
    title: 'Evaluation & Procurement Coordination',
    description:
      'We evaluate sourcing options and coordinate procurement according to product specifications and agreed terms.',
    activities: [
      'Supplier and product evaluation',
      'Quotation and terms review',
      'Procurement coordination',
    ],
    icon: 'check',
  },
  {
    number: '04',
    title: 'Supply & Logistics Coordination',
    description:
      'We coordinate supply and logistics to move products toward their intended destinations.',
    activities: [
      'Order and supply coordination',
      'Import and export coordination',
      'Distribution and delivery planning',
    ],
    icon: 'truck',
  },
  {
    number: '05',
    title: 'Delivery & Client Engagement',
    description:
      'We coordinate delivery and keep clients informed through order completion.',
    activities: [
      'Delivery coordination',
      'Order completion',
      'Client follow-up and communication',
    ],
    icon: 'package',
  },
];

function ProcessIcon({ type }: { type: string }) {
  if (type === 'search') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6" /><path d="m16 16 4 4M8 11h6M11 8v6" /></svg>;
  }
  if (type === 'check') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2" /><path d="m8 12 3 3 6-7M8 7h3" /></svg>;
  }
  if (type === 'truck') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h11v12H3zM14 9h4l3 3v5h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></svg>;
  }
  if (type === 'package') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 7 8-4 8 4-8 4-8-4v10l8 4 8-4V7M12 11v10" /><path d="m9 14 2 2 4-5" /></svg>;
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V2h6v2M8 9h8M8 13h8M8 17h5" /></svg>;
}

export function ProcessSection() {
  return (
    <motion.section
      className="process-section"
      id="process"
      variants={revealGroupVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.div className="process-heading" variants={revealItemVariants}>
        <span className="eyebrow eyebrow--panel">HOW WE WORK</span>
        <h2>Our Procurement Process</h2>
        <p className="process-headline">From Requirement to Delivery.</p>
        <p className="process-introduction">
          We clarify requirements, source suitable options, coordinate procurement and facilitate delivery.
        </p>
      </motion.div>
      <motion.div className="process-grid" role="list" variants={revealGroupVariants}>
        {procurementSteps.map((step) => (
          <motion.article
            className="process-card"
            key={step.number}
            role="listitem"
            variants={revealItemVariants}
            whileHover={{ y: -3 }}
          >
            <div className="process-card__marker">
              <span>{step.number}</span>
              <div className="process-card__icon"><ProcessIcon type={step.icon} /></div>
            </div>
            <div className="process-card__content">
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <ul>
                {step.activities.map((activity) => (
                  <li key={activity}>{activity}</li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </motion.div>
      <motion.div className="process-cta" variants={revealItemVariants}>
        <div>
          <h3>Have a Supply Requirement?</h3>
          <p>
            Discuss your commodity, commercial product or procurement requirements with our team.
          </p>
        </div>
        <Link className="process-cta__button" to="/contact#contact-form">
          Submit an Enquiry
          <span aria-hidden="true">→</span>
        </Link>
      </motion.div>
    </motion.section>
  );
}
