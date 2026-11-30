import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router';
import { commodities, type Commodity } from '../../data/commodities';
import { revealGroupVariants, revealItemVariants } from './motionVariants';

interface CommoditiesSectionProps {
  isPage?: boolean;
}

type CommodityCategory = 'All Products' | 'Agricultural Commodities';

export function CommoditiesSection({ isPage = false }: CommoditiesSectionProps) {
  const [selectedCommodity, setSelectedCommodity] = useState<Commodity | null>(null);
  const [activeCategory, setActiveCategory] = useState<CommodityCategory>('All Products');
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const Heading = isPage ? 'h1' : 'h2';
  const filteredCommodities =
    activeCategory === 'All Products'
      ? commodities
      : commodities.filter((commodity) => commodity.category === activeCategory);

  useEffect(() => {
    if (!selectedCommodity) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    function handleDialogKeydown(event: KeyboardEvent) {
      if (event.key === 'Escape') setSelectedCommodity(null);
      if (event.key === 'Tab') {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    }

    window.addEventListener('keydown', handleDialogKeydown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleDialogKeydown);
      previouslyFocused?.focus();
    };
  }, [selectedCommodity]);

  return (
    <section
      className={`commodities-section${isPage ? ' commodities-section--page' : ''}`}
      id={isPage ? undefined : 'commodities'}
    >
      <motion.div
        className="commodities-heading"
        variants={revealGroupVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.span className="eyebrow" variants={revealItemVariants}>
          OUR PRODUCTS
        </motion.span>
        <motion.div variants={revealItemVariants}>
          <Heading>Products &amp; Commodities</Heading>
          <p>
            Quality Products. Reliable Sourcing. Integrated Supply.
          </p>
          <p className="commodities-heading__intro">
            Explore our range of agricultural commodities and commercial products. Through our
            trading, procurement and sourcing activities, we connect businesses and institutions
            with products that meet their supply requirements.
          </p>
        </motion.div>
      </motion.div>

      <div className="commodity-catalogue content-width">
        <div className="commodity-filters" aria-label="Filter products by category">
          {(['All Products', 'Agricultural Commodities'] as CommodityCategory[]).map((category) => (
            <button
              className={`commodity-filter${activeCategory === category ? ' is-active' : ''}`}
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div
          className="commodities-grid"
          variants={revealGroupVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          {filteredCommodities.map((commodity) => (
            <motion.article
              className="commodity-card"
              key={commodity.name}
              variants={revealItemVariants}
            >
              <button
                className="commodity-card__image-button"
                type="button"
                aria-label={`View details for ${commodity.name}`}
                onClick={() => setSelectedCommodity(commodity)}
              >
                <img
                  className="commodity-card__image"
                  src={commodity.image}
                  srcSet={commodity.imageSrcSet}
                  sizes="(min-width: 1200px) 32vw, (min-width: 720px) 48vw, 100vw"
                  alt={commodity.imageAlt}
                  width={commodity.imageWidth}
                  height={commodity.imageHeight}
                  loading="lazy"
                  decoding="async"
                />
              </button>
              <div className="commodity-card__body">
                <span className="commodity-card__category">{commodity.category}</span>
                <h3>{commodity.name}</h3>
                <p>{commodity.description}</p>
                <div className="commodity-card__actions">
                  <button
                    className="commodity-card__button"
                    type="button"
                    onClick={() => setSelectedCommodity(commodity)}
                  >
                    View Details
                    <span aria-hidden="true">→</span>
                  </button>
                  <Link
                    className="commodity-card__enquiry"
                    to={`/contact?product=${encodeURIComponent(commodity.name)}&category=${encodeURIComponent(commodity.category)}#contact-form`}
                  >
                    Enquire About Product
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      {selectedCommodity && (
        <div
          className="commodity-modal__backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedCommodity(null);
          }}
        >
          <div
            className="commodity-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="commodity-modal-title"
            aria-describedby="commodity-modal-description"
          >
            <button
              className="commodity-modal__close"
              ref={closeButtonRef}
              type="button"
              aria-label="Close commodity details"
              onClick={() => setSelectedCommodity(null)}
            >
              <span aria-hidden="true">×</span>
            </button>
            <img
              className="commodity-modal__image"
              src={selectedCommodity.image}
              srcSet={selectedCommodity.imageSrcSet}
              sizes="(min-width: 800px) 380px, 100vw"
              alt={selectedCommodity.imageAlt}
              width={selectedCommodity.imageWidth}
              height={selectedCommodity.imageHeight}
              decoding="async"
            />
            <div className="commodity-modal__content">
              <span className="eyebrow">{selectedCommodity.category}</span>
              <h2 id="commodity-modal-title">{selectedCommodity.name}</h2>
              <p id="commodity-modal-description">{selectedCommodity.description}</p>
              <Link
                className="commodity-modal__enquiry"
                to={`/contact?product=${encodeURIComponent(selectedCommodity.name)}&category=${encodeURIComponent(selectedCommodity.category)}#contact-form`}
              >
                Enquire About This Product
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
