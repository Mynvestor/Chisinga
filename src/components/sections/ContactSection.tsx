import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { useLocation, useSearchParams } from 'react-router';
import { motion } from 'framer-motion';
import { revealGroupVariants, revealItemVariants } from './motionVariants';

const enquiryTypes = [
  'Agricultural Commodity Enquiry',
  'General Trading',
  'Procurement & Sourcing',
  'Imports & Exports',
  'Supply & Distribution',
  'Request for Quotation',
  'Supplier / Partnership Enquiry',
  'General Enquiry',
  'Other',
] as const;

export function ContactSection() {
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [enquiryType, setEnquiryType] = useState('');
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const service = searchParams.get('service');
  const product = searchParams.get('product');
  const category = searchParams.get('category');
  const selectedSubject = product ? `Enquiry about ${product}` : null;
  const [message, setMessage] = useState(
    product
      ? `I would like to make an enquiry regarding ${product}.${category ? ` Category: ${category}.` : ''}`
      : service
        ? `I would like to make an enquiry regarding ${service}.`
        : '',
  );
  const [subject, setSubject] = useState(selectedSubject || '');

  useEffect(() => {
    if (product) setSubject(`Enquiry about ${product}`);
  }, [product]);

  useEffect(() => {
    if (product) {
      setMessage(`I would like to make an enquiry regarding ${product}.${category ? ` Category: ${category}.` : ''}`);
      setEnquiryType(category === 'Agricultural Commodities'
        ? 'Agricultural Commodity Enquiry'
        : 'General Enquiry');
    } else if (service) {
      setMessage(`I would like to make an enquiry regarding ${service}.`);
      setEnquiryType(
        service === 'Agricultural Commodity Trading'
          ? 'Agricultural Commodity Enquiry'
          : 'General Enquiry',
      );
    }
  }, [product, category, service]);

  useEffect(() => {
    if (location.hash !== '#contact-form') return;
    window.requestAnimationFrame(() => {
      document.getElementById('contact-form')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  }, [location.hash]);

  function handleServiceMessage(event: ChangeEvent<HTMLTextAreaElement>) {
    setMessage(event.target.value);
  }

  function handleMailtoSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    if (!form.reportValidity()) {
      setStatus('Please complete the required fields and check any invalid information.');
      return;
    }

    const fields = new FormData(form);
    const submittedSubject = subject.trim()
      || `${fields.get('enquiryType') || 'General Enquiry'} - Procurement enquiry`;
    const body = [
      `Name: ${fields.get('name')}`,
      `Organisation: ${fields.get('organization') || 'Not provided'}`,
      `Email: ${fields.get('email')}`,
      `Telephone: ${fields.get('telephone') || 'Not provided'}`,
      `Enquiry type: ${fields.get('enquiryType')}`,
      `Subject: ${fields.get('subject') || 'Not provided'}`,
      '',
      `Message: ${fields.get('message') || 'No message provided.'}`,
    ].join('\n');

    setIsSubmitting(true);
    setStatus('Opening your email application. Send the prepared message to complete the enquiry.');

    window.location.href = `mailto:info@chisingatrading.mw?subject=${encodeURIComponent(submittedSubject)}&body=${encodeURIComponent(body)}`;
    window.setTimeout(() => setIsSubmitting(false), 1000);
  }

  return (
    <section className="contact-section" id="contact">
      <motion.div
        className="contact-layout content-width"
        variants={revealGroupVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        <motion.div className="contact-details" variants={revealItemVariants}>
          <span className="eyebrow">GET IN TOUCH</span>
          <h2 className="contact-title">Contact &amp; Enquiries</h2>
          <p className="contact-headline">Let’s Discuss Your Business Requirements.</p>
          <p className="contact-introduction">
            Whether you are looking for agricultural commodities, general merchandise, procurement
            support or supply solutions, Chisinga Trading Limited welcomes the opportunity to understand
            your requirements and explore how we can work together.
          </p>
       

          <div className="office-card">
            <h3>Lilongwe Business Contact</h3>
            <div className="office-rule" />
            <p className="office-item">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
              <span><b>Email</b><br /><a href="mailto:info@chisingatrading.mw">info@chisingatrading.mw</a></span>
            </p>
            <p className="office-item">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h3l2 5-2 2a15 15 0 0 0 4 4l2-2 5 2v3c0 1-1 2-2 2C10 19 5 14 4 5c0-1 1-2 3-2Z" /></svg>
              <span><b>Telephone</b><br /><a href="tel:+265885817985">+265 885 817 985</a></span>
            </p>
            <p className="office-item">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2" /></svg>
              <span><b>Business Location</b><br />Area 43 Mango Crescent, Lilongwe, Republic of Malawi</span>
            </p>
          </div>
        </motion.div>

        <motion.form
          className="contact-form"
          id="contact-form"
          onSubmit={handleMailtoSubmit}
          variants={revealItemVariants}
        >
          <h2>Send an Enquiry</h2>
          <p className="form-helper">
            Please provide as much detail as possible about your requirements so that our team can better
            understand your enquiry.
          </p>
          <div className="form-grid">
            <label>
              Full Name <span aria-label="required">*</span>
              <input name="name" type="text" placeholder="Your full name" autoComplete="name" required />
            </label>
            <label>
              Business / Organisation <small>Optional</small>
              <input name="organization" type="text" placeholder="Organisation name" autoComplete="organization" />
            </label>
            <label>
              Email Address <span aria-label="required">*</span>
              <input name="email" type="email" placeholder="name@organisation.com" autoComplete="email" required />
            </label>
            <label>
              Phone Number <small>Optional</small>
              <input name="telephone" type="tel" placeholder="+265 99X XXX XXX" autoComplete="tel" />
            </label>
            <label>
              Enquiry Type <span aria-label="required">*</span>
              <select
                name="enquiryType"
                value={enquiryType}
                onChange={(event) => setEnquiryType(event.target.value)}
                required
              >
                <option value="" disabled>Select an enquiry type</option>
                {enquiryTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </label>
            <label>
              Subject <span aria-label="required">*</span>
              <input
                name="subject"
                type="text"
                placeholder={product ? `Enquiry about ${product}` : 'Brief enquiry subject'}
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                required
              />
            </label>
          </div>
          <label className="message-label">
            Message / Enquiry Details <span aria-label="required">*</span>
            <textarea
              name="message"
              rows={5}
              value={message}
              onChange={handleServiceMessage}
              placeholder="Tell us about the products, quantities, specifications, delivery requirements or business opportunity you would like to discuss..."
              required
            />
          </label>
          <button className="send-button" type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <><span className="send-button__spinner" aria-hidden="true" /> Opening Email App</>
            ) : (
              <>Submit Enquiry <span aria-hidden="true">→</span></>
            )}
          </button>
          <p className="form-status" role="status" aria-live="polite">{status}</p>
        </motion.form>
      </motion.div>

      <motion.div
        className="contact-closing content-width"
        variants={revealItemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <h2>Every Business Relationship Starts with a Conversation.</h2>
        <p>
          Whether you are a prospective customer, supplier or business partner, we welcome the opportunity
          to discuss your trading and supply requirements.
        </p>
      </motion.div>
    </section>
  );
}
