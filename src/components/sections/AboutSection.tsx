import { motion } from 'framer-motion';
import { Link } from 'react-router';
import { revealGroupVariants, revealItemVariants } from './motionVariants';

const companyAreas = [
  {
    number: '01',
    title: 'Diversified Trading',
    description: 'Agricultural commodities and general commercial products.',
  },
  {
    number: '02',
    title: 'Procurement & Sourcing',
    description: 'Product identification, supplier sourcing and procurement coordination.',
  },
  {
    number: '03',
    title: 'Integrated Supply',
    description: 'Imports, exports, supply arrangements and distribution coordination.',
  },
];

interface AboutSectionProps {
  isPage?: boolean;
}

export function AboutSection({ isPage = false }: AboutSectionProps) {
  return (
    <section className={`about-section${isPage ? ' about-section--page' : ''}`} id="about">
      <motion.div
        className="about-editorial content-width"
        variants={revealGroupVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
      >
        <motion.div className="about-editorial__copy" variants={revealItemVariants}>
          <span className="eyebrow">ABOUT CHISINGA TRADING LIMITED</span>
          <h2>
            <span>More Than Trading.</span>
            <span>Connecting Opportunities.</span>
          </h2>
          <div className="about-editorial__rule" aria-hidden="true" />
          <p>
            Chisinga Trading Limited is a diversified trading and supply company engaged in
            agricultural commodity trading, general trading, procurement, imports, exports and the
            coordination of supply and distribution activities.
          </p>
          {isPage && (
            <>
              <p>
                We bring together different areas of commercial trade and sourcing to address the
                varied purchasing and supply requirements of businesses, institutions and
                commercial partners.
              </p>
              <p>
                Our approach centres on understanding business requirements, identifying suitable
                products and sourcing opportunities, and coordinating supply activities with
                attention to client needs. We value professional engagement, clear communication
                and constructive business relationships.
              </p>
            </>
          )}
          <Link className="about-editorial__link" to="/#business-activities">
            Explore Our Business
            <span aria-hidden="true">→</span>
          </Link>
        </motion.div>

        <motion.div className="about-story" variants={revealItemVariants}>
          <div className="about-story__primary">
            <img
              src="/images/activities/procurement-sourcing-1280.webp"
              srcSet="/images/activities/procurement-sourcing-640.webp 640w, /images/activities/procurement-sourcing-1280.webp 1280w"
              sizes="(min-width: 1200px) 470px, (min-width: 761px) 45vw, 100vw"
              alt="Two warehouse workers reviewing inventory on a digital tablet"
              width={1280}
              height={853}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="about-story__secondary">
            <img
              src="/images/hero/port-silhouette-1280.webp"
              srcSet="/images/hero/port-silhouette-640.webp 640w, /images/hero/port-silhouette-1280.webp 1280w, /images/hero/port-silhouette-1600.webp 1600w"
              sizes="(min-width: 1200px) 250px, (min-width: 761px) 220px, 55vw"
              alt="Silhouetted cargo cranes at a port during sunset"
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
            />
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="about-identity content-width"
        variants={revealGroupVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.18 }}
      >
        {companyAreas.map((area) => (
          <motion.article
            className="about-identity__item"
            key={area.number}
            variants={revealItemVariants}
          >
            <span className="about-identity__number">{area.number}</span>
            <div>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </div>
          </motion.article>
        ))}
      </motion.div>

      <div className="about-closing content-width">
        <p>Discover how our trading and supply activities can support your business requirements.</p>
        <Link className="about-closing__button" to="/#business-activities">
          Explore Our Business
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
