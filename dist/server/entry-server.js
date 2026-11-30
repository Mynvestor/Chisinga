import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { renderToString } from "react-dom/server";
import { Link, useLocation, NavLink, Outlet, useSearchParams, Routes, Route, StaticRouter } from "react-router";
import { motion, useReducedMotion, MotionConfig } from "framer-motion";
import { useState, useRef, useEffect } from "react";
function Footer() {
  return /* @__PURE__ */ jsxs("footer", { className: "site-footer", children: [
    /* @__PURE__ */ jsxs("div", { className: "footer-main content-width", children: [
      /* @__PURE__ */ jsxs("div", { className: "footer-brand", children: [
        /* @__PURE__ */ jsx("img", { className: "footer-logo", src: "/brand-mark.svg", alt: "Chisinga Trading Limited" }),
        /* @__PURE__ */ jsx("p", { className: "footer-summary", children: "Disciplined commercial procurement, commodities trading, and regional supply chain coordination headquartered in Lilongwe, Malawi." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "footer-nav", children: [
        /* @__PURE__ */ jsx("h2", { children: "Quick Navigation" }),
        /* @__PURE__ */ jsx(Link, { to: "/about", children: "About Us" }),
        /* @__PURE__ */ jsx(Link, { to: "/products", children: "Our Process" }),
        /* @__PURE__ */ jsx(Link, { to: "/contact", children: "Contact Us" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "footer-address", children: [
        /* @__PURE__ */ jsx("h2", { children: "Head Office & Inquiries" }),
        /* @__PURE__ */ jsx("b", { children: "Chisinga Trading Limited" }),
        /* @__PURE__ */ jsx("span", { children: "Area 43 Mango Crescent, Lilongwe, Malawi" }),
        /* @__PURE__ */ jsxs("span", { children: [
          "Phone: ",
          /* @__PURE__ */ jsx("a", { href: "tel:+265885817985", children: "+265 885 817 985" })
        ] }),
        /* @__PURE__ */ jsxs("span", { children: [
          "Procurement: ",
          /* @__PURE__ */ jsx("a", { href: "mailto:info@chisingatrading.mw", children: "info@chisingatrading.mw" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "footer-bottom content-width", children: [
      /* @__PURE__ */ jsx("span", { children: "© 2026 Chisinga Trading Limited. All rights reserved." }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(Link, { to: "/contact", children: "Terms of Procurement" }),
        /* @__PURE__ */ jsx(Link, { to: "/contact", children: "Privacy Statement" })
      ] })
    ] })
  ] });
}
function Sidebar({ isOpen, onClose }) {
  const location = useLocation();
  const isHome = location.pathname === "/";
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    isOpen && /* @__PURE__ */ jsx(
      "button",
      {
        className: "menu-backdrop",
        type: "button",
        "aria-label": "Dismiss navigation overlay",
        onClick: onClose
      }
    ),
    /* @__PURE__ */ jsxs(
      "nav",
      {
        className: `main-nav${isOpen ? " is-open" : ""}`,
        id: "primary-navigation",
        "aria-label": "Main navigation",
        children: [
          /* @__PURE__ */ jsx(NavLink, { to: "/about", onClick: onClose, children: "About Us" }),
          /* @__PURE__ */ jsx(NavLink, { to: "/commodities", onClick: onClose, children: "Commodities" }),
          /* @__PURE__ */ jsx(NavLink, { to: "/products", onClick: onClose, children: "Products" }),
          isHome ? /* @__PURE__ */ jsx(
            Link,
            {
              to: "/#why-choose-chisinga",
              className: location.hash === "#why-choose-chisinga" ? "active" : void 0,
              "aria-current": location.hash === "#why-choose-chisinga" ? "location" : void 0,
              onClick: onClose,
              children: "Why Choose Us"
            }
          ) : /* @__PURE__ */ jsx(
            Link,
            {
              to: "/#why-choose-chisinga",
              onClick: onClose,
              children: "Why Choose Us"
            }
          ),
          /* @__PURE__ */ jsxs(
            NavLink,
            {
              className: "contact-link main-nav__contact",
              to: "/contact",
              onClick: onClose,
              children: [
                "Contact Us",
                /* @__PURE__ */ jsx("span", { className: "contact-link__arrow", "aria-hidden": "true", children: /* @__PURE__ */ jsx("svg", { viewBox: "0 0 20 20", children: /* @__PURE__ */ jsx("path", { d: "M4 10h11m-5-5 5 5-5 5" }) }) })
              ]
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "main-nav__footer", children: [
            /* @__PURE__ */ jsx("span", { children: "Chisinga Trading Limited" }),
            /* @__PURE__ */ jsx("span", { children: "Lilongwe, Malawi" })
          ] })
        ]
      }
    )
  ] });
}
function Header({ isMenuOpen, onMenuOpenChange }) {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef(null);
  useEffect(() => {
    function updateScrollState() {
      setIsScrolled(window.scrollY > 24);
    }
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);
  useEffect(() => {
    onMenuOpenChange(false);
  }, [location.pathname, onMenuOpenChange]);
  useEffect(() => {
    if (!isHome || !location.hash) return;
    const frame = window.requestAnimationFrame(() => {
      var _a;
      const id = decodeURIComponent(location.hash.slice(1));
      (_a = document.getElementById(id)) == null ? void 0 : _a.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [isHome, location.hash]);
  useEffect(() => {
    if (!isMenuOpen) return;
    function closeOnEscape(event) {
      var _a;
      if (event.key === "Escape") {
        onMenuOpenChange(false);
        (_a = menuButtonRef.current) == null ? void 0 : _a.focus();
      }
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen, onMenuOpenChange]);
  useEffect(() => {
    if (!isMenuOpen) return;
    const frame = window.requestAnimationFrame(() => {
      var _a;
      (_a = document.querySelector(".main-nav.is-open a")) == null ? void 0 : _a.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [isMenuOpen]);
  useEffect(() => {
    function closeOnDesktopResize() {
      if (window.matchMedia("(min-width: 761px)").matches) {
        onMenuOpenChange(false);
      }
    }
    window.addEventListener("resize", closeOnDesktopResize);
    return () => window.removeEventListener("resize", closeOnDesktopResize);
  }, [onMenuOpenChange]);
  return /* @__PURE__ */ jsx(
    "header",
    {
      className: `site-header ${isHome ? "site-header--home" : "site-header--page"}${isScrolled ? " is-scrolled" : ""}`,
      children: /* @__PURE__ */ jsxs("div", { className: "hero__topbar", children: [
        /* @__PURE__ */ jsx(Link, { className: "brand", to: "/", "aria-label": "Chisinga Trading home", children: /* @__PURE__ */ jsx("img", { src: "/brand-mark.svg", alt: "Chisinga Trading" }) }),
        /* @__PURE__ */ jsx(Sidebar, { isOpen: isMenuOpen, onClose: () => onMenuOpenChange(false) }),
        /* @__PURE__ */ jsxs(Link, { className: "contact-link", to: "/contact", children: [
          "Contact Us",
          /* @__PURE__ */ jsx("span", { className: "contact-link__arrow", "aria-hidden": "true", children: /* @__PURE__ */ jsx("svg", { viewBox: "0 0 20 20", children: /* @__PURE__ */ jsx("path", { d: "M4 10h11m-5-5 5 5-5 5" }) }) })
        ] }),
        /* @__PURE__ */ jsxs(
          "button",
          {
            ref: menuButtonRef,
            className: `menu-toggle${isMenuOpen ? " is-open" : ""}`,
            type: "button",
            "aria-label": isMenuOpen ? "Close navigation menu" : "Open navigation menu",
            "aria-expanded": isMenuOpen,
            "aria-controls": "primary-navigation",
            onClick: () => onMenuOpenChange(!isMenuOpen),
            children: [
              /* @__PURE__ */ jsx("span", {}),
              /* @__PURE__ */ jsx("span", {}),
              /* @__PURE__ */ jsx("span", {})
            ]
          }
        )
      ] })
    }
  );
}
function MainLayout() {
  const isHome = useLocation().pathname === "/";
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  useEffect(() => {
    if (!isMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);
  return /* @__PURE__ */ jsxs("div", { className: `app-layout${isMenuOpen ? " is-menu-open" : ""}`, children: [
    /* @__PURE__ */ jsx(Header, { isMenuOpen, onMenuOpenChange: setIsMenuOpen }),
    /* @__PURE__ */ jsxs("div", { className: "app-content", inert: isMenuOpen, children: [
      /* @__PURE__ */ jsx("main", { className: isHome ? void 0 : "page-main", children: /* @__PURE__ */ jsx(Outlet, {}) }),
      /* @__PURE__ */ jsx(Footer, {})
    ] })
  ] });
}
const revealGroupVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 }
  }
};
const revealItemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" }
  }
};
const companyAreas = [
  {
    number: "01",
    title: "Diversified Trading",
    description: "Agricultural commodities and general commercial products."
  },
  {
    number: "02",
    title: "Procurement & Sourcing",
    description: "Product identification, supplier sourcing and procurement coordination."
  },
  {
    number: "03",
    title: "Integrated Supply",
    description: "Imports, exports, supply arrangements and distribution coordination."
  }
];
function AboutSection({ isPage = false }) {
  return /* @__PURE__ */ jsxs("section", { className: `about-section${isPage ? " about-section--page" : ""}`, id: "about", children: [
    /* @__PURE__ */ jsxs(
      motion.div,
      {
        className: "about-editorial content-width",
        variants: revealGroupVariants,
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.12 },
        children: [
          /* @__PURE__ */ jsxs(motion.div, { className: "about-editorial__copy", variants: revealItemVariants, children: [
            /* @__PURE__ */ jsx("span", { className: "eyebrow", children: "ABOUT CHISINGA TRADING LIMITED" }),
            /* @__PURE__ */ jsxs("h2", { children: [
              /* @__PURE__ */ jsx("span", { children: "More Than Trading." }),
              /* @__PURE__ */ jsx("span", { children: "Connecting Opportunities." })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "about-editorial__rule", "aria-hidden": "true" }),
            /* @__PURE__ */ jsx("p", { children: "Chisinga Trading Limited is a diversified trading and supply company engaged in agricultural commodity trading, general trading, procurement, imports, exports and the coordination of supply and distribution activities." }),
            isPage && /* @__PURE__ */ jsxs(Fragment, { children: [
              /* @__PURE__ */ jsx("p", { children: "We bring together different areas of commercial trade and sourcing to address the varied purchasing and supply requirements of businesses, institutions and commercial partners." }),
              /* @__PURE__ */ jsx("p", { children: "Our approach centres on understanding business requirements, identifying suitable products and sourcing opportunities, and coordinating supply activities with attention to client needs. We value professional engagement, clear communication and constructive business relationships." })
            ] }),
            /* @__PURE__ */ jsxs(Link, { className: "about-editorial__link", to: "/#business-activities", children: [
              "Explore Our Business",
              /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "→" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs(motion.div, { className: "about-story", variants: revealItemVariants, children: [
            /* @__PURE__ */ jsx("div", { className: "about-story__primary", children: /* @__PURE__ */ jsx(
              "img",
              {
                src: "/images/activities/procurement-sourcing-1280.webp",
                srcSet: "/images/activities/procurement-sourcing-640.webp 640w, /images/activities/procurement-sourcing-1280.webp 1280w",
                sizes: "(min-width: 1200px) 470px, (min-width: 761px) 45vw, 100vw",
                alt: "Two warehouse workers reviewing inventory on a digital tablet",
                width: 1280,
                height: 853,
                loading: "lazy",
                decoding: "async"
              }
            ) }),
            /* @__PURE__ */ jsx("div", { className: "about-story__secondary", children: /* @__PURE__ */ jsx(
              "img",
              {
                src: "/images/hero/port-silhouette-1280.webp",
                srcSet: "/images/hero/port-silhouette-640.webp 640w, /images/hero/port-silhouette-1280.webp 1280w, /images/hero/port-silhouette-1600.webp 1600w",
                sizes: "(min-width: 1200px) 250px, (min-width: 761px) 220px, 55vw",
                alt: "Silhouetted cargo cranes at a port during sunset",
                width: 1280,
                height: 720,
                loading: "lazy",
                decoding: "async"
              }
            ) })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsx(
      motion.div,
      {
        className: "about-identity content-width",
        variants: revealGroupVariants,
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.18 },
        children: companyAreas.map((area) => /* @__PURE__ */ jsxs(
          motion.article,
          {
            className: "about-identity__item",
            variants: revealItemVariants,
            children: [
              /* @__PURE__ */ jsx("span", { className: "about-identity__number", children: area.number }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h3", { children: area.title }),
                /* @__PURE__ */ jsx("p", { children: area.description })
              ] })
            ]
          },
          area.number
        ))
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "about-closing content-width", children: [
      /* @__PURE__ */ jsx("p", { children: "Discover how our trading and supply activities can support your business requirements." }),
      /* @__PURE__ */ jsxs(Link, { className: "about-closing__button", to: "/#business-activities", children: [
        "Explore Our Business",
        /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "→" })
      ] })
    ] })
  ] });
}
const services = [
  {
    number: "01",
    title: "Agricultural Commodity Trading",
    description: "We engage in the sourcing and trading of agricultural commodities, connecting producers, suppliers and buyers through structured commodity trade. Our focus includes agricultural produce such as grains, oilseeds and other marketable commodities.",
    image: "/commodities/photos/maize-640.webp",
    imageSrcSet: "/commodities/photos/maize-640.webp 640w, /commodities/photos/maize-960.webp 960w, /commodities/photos/maize-1280.webp 1280w",
    imageWidth: 640,
    imageHeight: 427,
    imageAlt: "Close-up of white maize kernels for agricultural commodity trading"
  },
  {
    number: "02",
    title: "General Trading",
    description: "We participate in the trade and supply of a diverse range of commercial goods, responding to the varied purchasing requirements of businesses, institutions and other customers across different sectors.",
    image: "/images/activities/general-trading-640.webp",
    imageSrcSet: "/images/activities/general-trading-640.webp 640w, /images/activities/general-trading-1280.webp 1280w",
    imageWidth: 640,
    imageHeight: 960,
    imageAlt: "Warehouse shelves stocked with commercial goods and industrial supplies"
  },
  {
    number: "03",
    title: "Procurement & Sourcing",
    description: "We support procurement requirements through supplier identification, product sourcing and coordination of purchasing processes. We aim to connect clients with suitable products and reliable supply channels.",
    image: "/images/activities/procurement-sourcing-640.webp",
    imageSrcSet: "/images/activities/procurement-sourcing-640.webp 640w, /images/activities/procurement-sourcing-1280.webp 1280w",
    imageWidth: 640,
    imageHeight: 427,
    imageAlt: "Two warehouse workers reviewing inventory on a digital tablet"
  },
  {
    number: "04",
    title: "Imports & Exports",
    description: "We facilitate international trade by sourcing products from external markets and supporting the movement of goods across borders, connecting local and international trading opportunities.",
    image: "/images/hero/port-cranes-640.webp",
    imageSrcSet: "/images/hero/port-cranes-640.webp 640w, /images/hero/port-cranes-1280.webp 1280w",
    imageWidth: 640,
    imageHeight: 480,
    imageAlt: "Cargo port cranes and ships at sunset"
  },
  {
    number: "05",
    title: "Supply & Distribution",
    description: "We provide supply and distribution solutions designed to connect products with their intended customers. Our activities focus on coordinating orders, sourcing requirements and product delivery.",
    image: "/images/activities/supply-distribution-640.webp",
    imageSrcSet: "/images/activities/supply-distribution-640.webp 640w, /images/activities/supply-distribution-1280.webp 1280w",
    imageWidth: 640,
    imageHeight: 427,
    imageAlt: "Warehouse worker checking packaged goods for delivery"
  }
];
function BusinessActivitiesSection() {
  return /* @__PURE__ */ jsxs("section", { className: "business-activities-section", id: "business-activities", children: [
    /* @__PURE__ */ jsxs(
      motion.div,
      {
        className: "business-activities-heading",
        variants: revealGroupVariants,
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.25 },
        children: [
          /* @__PURE__ */ jsx(motion.span, { className: "eyebrow", variants: revealItemVariants, children: "Our Business Activities" }),
          /* @__PURE__ */ jsx(motion.h2, { variants: revealItemVariants, children: "Connecting markets. Sourcing solutions. Delivering value." }),
          /* @__PURE__ */ jsx(motion.p, { variants: revealItemVariants, children: "Chisinga Trading Limited provides integrated trading, procurement and supply solutions, connecting businesses and institutions with products, suppliers and markets." })
        ]
      }
    ),
    /* @__PURE__ */ jsx(
      motion.div,
      {
        className: "business-activities-grid content-width",
        variants: revealGroupVariants,
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.08 },
        children: services.map((service) => /* @__PURE__ */ jsxs(
          motion.article,
          {
            className: "business-service-card",
            variants: revealItemVariants,
            whileHover: { y: -6 },
            children: [
              /* @__PURE__ */ jsxs("div", { className: "business-service-card__image-wrap", children: [
                /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: service.image,
                    srcSet: service.imageSrcSet,
                    sizes: "(min-width: 1200px) 40vw, (min-width: 768px) 48vw, 100vw",
                    alt: service.imageAlt,
                    width: service.imageWidth,
                    height: service.imageHeight,
                    loading: "lazy",
                    decoding: "async"
                  }
                ),
                /* @__PURE__ */ jsx("span", { className: "business-service-card__number", children: service.number })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "business-service-card__body", children: [
                /* @__PURE__ */ jsx("h3", { children: service.title }),
                /* @__PURE__ */ jsx("p", { className: "business-service-card__description", children: service.description }),
                /* @__PURE__ */ jsxs(
                  Link,
                  {
                    className: "business-service-card__link",
                    to: `/contact?service=${encodeURIComponent(service.title)}#contact-form`,
                    children: [
                      "Make an Enquiry",
                      /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "→" })
                    ]
                  }
                )
              ] })
            ]
          },
          service.number
        ))
      }
    )
  ] });
}
const enquiryTypes = [
  "Agricultural Commodity Enquiry",
  "General Trading",
  "Procurement & Sourcing",
  "Imports & Exports",
  "Supply & Distribution",
  "Request for Quotation",
  "Supplier / Partnership Enquiry",
  "General Enquiry",
  "Other"
];
function ContactSection() {
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [enquiryType, setEnquiryType] = useState("");
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const service = searchParams.get("service");
  const product = searchParams.get("product");
  const category = searchParams.get("category");
  const selectedSubject = product ? `Enquiry about ${product}` : null;
  const [message, setMessage] = useState(
    product ? `I would like to make an enquiry regarding ${product}.${category ? ` Category: ${category}.` : ""}` : service ? `I would like to make an enquiry regarding ${service}.` : ""
  );
  const [subject, setSubject] = useState(selectedSubject || "");
  useEffect(() => {
    if (product) setSubject(`Enquiry about ${product}`);
  }, [product]);
  useEffect(() => {
    if (product) {
      setMessage(`I would like to make an enquiry regarding ${product}.${category ? ` Category: ${category}.` : ""}`);
      setEnquiryType(category === "Agricultural Commodities" ? "Agricultural Commodity Enquiry" : "General Enquiry");
    } else if (service) {
      setMessage(`I would like to make an enquiry regarding ${service}.`);
      setEnquiryType(
        service === "Agricultural Commodity Trading" ? "Agricultural Commodity Enquiry" : "General Enquiry"
      );
    }
  }, [product, category, service]);
  useEffect(() => {
    if (location.hash !== "#contact-form") return;
    window.requestAnimationFrame(() => {
      var _a;
      (_a = document.getElementById("contact-form")) == null ? void 0 : _a.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  }, [location.hash]);
  function handleServiceMessage(event) {
    setMessage(event.target.value);
  }
  function handleMailtoSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) {
      setStatus("Please complete the required fields and check any invalid information.");
      return;
    }
    const fields = new FormData(form);
    const submittedSubject = subject.trim() || `${fields.get("enquiryType") || "General Enquiry"} - Procurement enquiry`;
    const body = [
      `Name: ${fields.get("name")}`,
      `Organisation: ${fields.get("organization") || "Not provided"}`,
      `Email: ${fields.get("email")}`,
      `Telephone: ${fields.get("telephone") || "Not provided"}`,
      `Enquiry type: ${fields.get("enquiryType")}`,
      `Subject: ${fields.get("subject") || "Not provided"}`,
      "",
      `Message: ${fields.get("message") || "No message provided."}`
    ].join("\n");
    setIsSubmitting(true);
    setStatus("Opening your email application. Send the prepared message to complete the enquiry.");
    window.location.href = `mailto:info@chisingatrading.mw?subject=${encodeURIComponent(submittedSubject)}&body=${encodeURIComponent(body)}`;
    window.setTimeout(() => setIsSubmitting(false), 1e3);
  }
  return /* @__PURE__ */ jsxs("section", { className: "contact-section", id: "contact", children: [
    /* @__PURE__ */ jsxs(
      motion.div,
      {
        className: "contact-layout content-width",
        variants: revealGroupVariants,
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.15 },
        children: [
          /* @__PURE__ */ jsxs(motion.div, { className: "contact-details", variants: revealItemVariants, children: [
            /* @__PURE__ */ jsx("span", { className: "eyebrow", children: "GET IN TOUCH" }),
            /* @__PURE__ */ jsx("h2", { className: "contact-title", children: "Contact & Enquiries" }),
            /* @__PURE__ */ jsx("p", { className: "contact-headline", children: "Let’s Discuss Your Business Requirements." }),
            /* @__PURE__ */ jsx("p", { className: "contact-introduction", children: "Whether you are looking for agricultural commodities, general merchandise, procurement support or supply solutions, Chisinga Trading Limited welcomes the opportunity to understand your requirements and explore how we can work together." }),
            /* @__PURE__ */ jsxs("div", { className: "office-card", children: [
              /* @__PURE__ */ jsx("h3", { children: "Lilongwe Business Contact" }),
              /* @__PURE__ */ jsx("div", { className: "office-rule" }),
              /* @__PURE__ */ jsxs("p", { className: "office-item", children: [
                /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ jsx("rect", { x: "3", y: "5", width: "18", height: "14", rx: "2" }),
                  /* @__PURE__ */ jsx("path", { d: "m4 7 8 6 8-6" })
                ] }),
                /* @__PURE__ */ jsxs("span", { children: [
                  /* @__PURE__ */ jsx("b", { children: "Email" }),
                  /* @__PURE__ */ jsx("br", {}),
                  /* @__PURE__ */ jsx("a", { href: "mailto:info@chisingatrading.mw", children: "info@chisingatrading.mw" })
                ] })
              ] }),
              /* @__PURE__ */ jsxs("p", { className: "office-item", children: [
                /* @__PURE__ */ jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { d: "M7 3h3l2 5-2 2a15 15 0 0 0 4 4l2-2 5 2v3c0 1-1 2-2 2C10 19 5 14 4 5c0-1 1-2 3-2Z" }) }),
                /* @__PURE__ */ jsxs("span", { children: [
                  /* @__PURE__ */ jsx("b", { children: "Telephone" }),
                  /* @__PURE__ */ jsx("br", {}),
                  /* @__PURE__ */ jsx("a", { href: "tel:+265885817985", children: "+265 885 817 985" })
                ] })
              ] }),
              /* @__PURE__ */ jsxs("p", { className: "office-item", children: [
                /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                  /* @__PURE__ */ jsx("path", { d: "M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" }),
                  /* @__PURE__ */ jsx("circle", { cx: "12", cy: "10", r: "2" })
                ] }),
                /* @__PURE__ */ jsxs("span", { children: [
                  /* @__PURE__ */ jsx("b", { children: "Business Location" }),
                  /* @__PURE__ */ jsx("br", {}),
                  "Area 43 Mango Crescent, Lilongwe, Republic of Malawi"
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs(
            motion.form,
            {
              className: "contact-form",
              id: "contact-form",
              onSubmit: handleMailtoSubmit,
              variants: revealItemVariants,
              children: [
                /* @__PURE__ */ jsx("h2", { children: "Send an Enquiry" }),
                /* @__PURE__ */ jsx("p", { className: "form-helper", children: "Please provide as much detail as possible about your requirements so that our team can better understand your enquiry." }),
                /* @__PURE__ */ jsxs("div", { className: "form-grid", children: [
                  /* @__PURE__ */ jsxs("label", { children: [
                    "Full Name ",
                    /* @__PURE__ */ jsx("span", { "aria-label": "required", children: "*" }),
                    /* @__PURE__ */ jsx("input", { name: "name", type: "text", placeholder: "Your full name", autoComplete: "name", required: true })
                  ] }),
                  /* @__PURE__ */ jsxs("label", { children: [
                    "Business / Organisation ",
                    /* @__PURE__ */ jsx("small", { children: "Optional" }),
                    /* @__PURE__ */ jsx("input", { name: "organization", type: "text", placeholder: "Organisation name", autoComplete: "organization" })
                  ] }),
                  /* @__PURE__ */ jsxs("label", { children: [
                    "Email Address ",
                    /* @__PURE__ */ jsx("span", { "aria-label": "required", children: "*" }),
                    /* @__PURE__ */ jsx("input", { name: "email", type: "email", placeholder: "name@organisation.com", autoComplete: "email", required: true })
                  ] }),
                  /* @__PURE__ */ jsxs("label", { children: [
                    "Phone Number ",
                    /* @__PURE__ */ jsx("small", { children: "Optional" }),
                    /* @__PURE__ */ jsx("input", { name: "telephone", type: "tel", placeholder: "+265 99X XXX XXX", autoComplete: "tel" })
                  ] }),
                  /* @__PURE__ */ jsxs("label", { children: [
                    "Enquiry Type ",
                    /* @__PURE__ */ jsx("span", { "aria-label": "required", children: "*" }),
                    /* @__PURE__ */ jsxs(
                      "select",
                      {
                        name: "enquiryType",
                        value: enquiryType,
                        onChange: (event) => setEnquiryType(event.target.value),
                        required: true,
                        children: [
                          /* @__PURE__ */ jsx("option", { value: "", disabled: true, children: "Select an enquiry type" }),
                          enquiryTypes.map((type) => /* @__PURE__ */ jsx("option", { value: type, children: type }, type))
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs("label", { children: [
                    "Subject ",
                    /* @__PURE__ */ jsx("span", { "aria-label": "required", children: "*" }),
                    /* @__PURE__ */ jsx(
                      "input",
                      {
                        name: "subject",
                        type: "text",
                        placeholder: product ? `Enquiry about ${product}` : "Brief enquiry subject",
                        value: subject,
                        onChange: (event) => setSubject(event.target.value),
                        required: true
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("label", { className: "message-label", children: [
                  "Message / Enquiry Details ",
                  /* @__PURE__ */ jsx("span", { "aria-label": "required", children: "*" }),
                  /* @__PURE__ */ jsx(
                    "textarea",
                    {
                      name: "message",
                      rows: 5,
                      value: message,
                      onChange: handleServiceMessage,
                      placeholder: "Tell us about the products, quantities, specifications, delivery requirements or business opportunity you would like to discuss...",
                      required: true
                    }
                  )
                ] }),
                /* @__PURE__ */ jsx("button", { className: "send-button", type: "submit", disabled: isSubmitting, children: isSubmitting ? /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx("span", { className: "send-button__spinner", "aria-hidden": "true" }),
                  " Opening Email App"
                ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
                  "Submit Enquiry ",
                  /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "→" })
                ] }) }),
                /* @__PURE__ */ jsx("p", { className: "form-status", role: "status", "aria-live": "polite", children: status })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxs(
      motion.div,
      {
        className: "contact-closing content-width",
        variants: revealItemVariants,
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.3 },
        children: [
          /* @__PURE__ */ jsx("h2", { children: "Every Business Relationship Starts with a Conversation." }),
          /* @__PURE__ */ jsx("p", { children: "Whether you are a prospective customer, supplier or business partner, we welcome the opportunity to discuss your trading and supply requirements." })
        ]
      }
    )
  ] });
}
const commodities = [
  {
    name: "Maize",
    category: "Agricultural Commodities",
    image: "/commodities/photos/maize-480.webp",
    imageSrcSet: "/commodities/photos/maize-480.webp 480w, /commodities/photos/maize-640.webp 640w, /commodities/photos/maize-960.webp 960w, /commodities/photos/maize-1280.webp 1280w",
    imageWidth: 480,
    imageHeight: 320,
    imageAlt: "Close-up of fresh white maize kernels",
    description: "A staple grain used for food and feed. We coordinate maize sourcing to match buyer requirements for volume, quality, packaging, and delivery."
  },
  {
    name: "Soybeans",
    category: "Agricultural Commodities",
    image: "/commodities/photos/soybeans-480.webp",
    imageSrcSet: "/commodities/photos/soybeans-480.webp 480w, /commodities/photos/soybeans-960.webp 960w",
    imageWidth: 480,
    imageHeight: 615,
    imageAlt: "Close-up of soybeans in a harvest setting",
    description: "A versatile oilseed used in food products and animal feed. Supply can be arranged to meet agreed specifications, order volumes, and delivery schedules."
  },
  {
    name: "Groundnuts",
    category: "Agricultural Commodities",
    image: "/commodities/photos/groundnuts-480.webp",
    imageSrcSet: "/commodities/photos/groundnuts-480.webp 480w, /commodities/photos/groundnuts-960.webp 960w",
    imageWidth: 480,
    imageHeight: 640,
    imageAlt: "Close-up of unshelled groundnuts",
    description: "A widely used food and oilseed crop. We help coordinate groundnut supply against buyer requirements for grade, quantity, packaging, and destination."
  },
  {
    name: "Pigeon Peas",
    category: "Agricultural Commodities",
    image: "/commodities/photos/pigeon-peas.webp",
    imageWidth: 334,
    imageHeight: 173,
    imageAlt: "Dried pigeon peas in a wooden bowl",
    description: "A protein-rich pulse cultivated across the region. Orders can be coordinated to align with requested quality, volume, packaging, and timing."
  },
  {
    name: "Rice",
    category: "Agricultural Commodities",
    image: "/commodities/photos/rice-638.webp",
    imageWidth: 638,
    imageHeight: 480,
    imageAlt: "Close-up of white rice grains",
    description: "A staple cereal supplied for food markets and institutional procurement. We coordinate sourcing according to agreed product specifications and delivery needs."
  }
];
function CommoditiesSection({ isPage = false }) {
  const [selectedCommodity, setSelectedCommodity] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All Products");
  const closeButtonRef = useRef(null);
  const Heading = isPage ? "h1" : "h2";
  const filteredCommodities = activeCategory === "All Products" ? commodities : commodities.filter((commodity) => commodity.category === activeCategory);
  useEffect(() => {
    var _a;
    if (!selectedCommodity) return;
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    (_a = closeButtonRef.current) == null ? void 0 : _a.focus();
    function handleDialogKeydown(event) {
      var _a2;
      if (event.key === "Escape") setSelectedCommodity(null);
      if (event.key === "Tab") {
        event.preventDefault();
        (_a2 = closeButtonRef.current) == null ? void 0 : _a2.focus();
      }
    }
    window.addEventListener("keydown", handleDialogKeydown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleDialogKeydown);
      previouslyFocused == null ? void 0 : previouslyFocused.focus();
    };
  }, [selectedCommodity]);
  return /* @__PURE__ */ jsxs(
    "section",
    {
      className: `commodities-section${isPage ? " commodities-section--page" : ""}`,
      id: isPage ? void 0 : "commodities",
      children: [
        /* @__PURE__ */ jsxs(
          motion.div,
          {
            className: "commodities-heading",
            variants: revealGroupVariants,
            initial: "hidden",
            whileInView: "visible",
            viewport: { once: true, amount: 0.25 },
            children: [
              /* @__PURE__ */ jsx(motion.span, { className: "eyebrow", variants: revealItemVariants, children: "OUR PRODUCTS" }),
              /* @__PURE__ */ jsxs(motion.div, { variants: revealItemVariants, children: [
                /* @__PURE__ */ jsx(Heading, { children: "Products & Commodities" }),
                /* @__PURE__ */ jsx("p", { children: "Quality Products. Reliable Sourcing. Integrated Supply." }),
                /* @__PURE__ */ jsx("p", { className: "commodities-heading__intro", children: "Explore our range of agricultural commodities and commercial products. Through our trading, procurement and sourcing activities, we connect businesses and institutions with products that meet their supply requirements." })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "commodity-catalogue content-width", children: [
          /* @__PURE__ */ jsx("div", { className: "commodity-filters", "aria-label": "Filter products by category", children: ["All Products", "Agricultural Commodities"].map((category) => /* @__PURE__ */ jsx(
            "button",
            {
              className: `commodity-filter${activeCategory === category ? " is-active" : ""}`,
              type: "button",
              "aria-pressed": activeCategory === category,
              onClick: () => setActiveCategory(category),
              children: category
            },
            category
          )) }),
          /* @__PURE__ */ jsx(
            motion.div,
            {
              className: "commodities-grid",
              variants: revealGroupVariants,
              initial: "hidden",
              whileInView: "visible",
              viewport: { once: true, amount: 0.12 },
              children: filteredCommodities.map((commodity) => /* @__PURE__ */ jsxs(
                motion.article,
                {
                  className: "commodity-card",
                  variants: revealItemVariants,
                  children: [
                    /* @__PURE__ */ jsx(
                      "button",
                      {
                        className: "commodity-card__image-button",
                        type: "button",
                        "aria-label": `View details for ${commodity.name}`,
                        onClick: () => setSelectedCommodity(commodity),
                        children: /* @__PURE__ */ jsx(
                          "img",
                          {
                            className: "commodity-card__image",
                            src: commodity.image,
                            srcSet: commodity.imageSrcSet,
                            sizes: "(min-width: 1200px) 32vw, (min-width: 720px) 48vw, 100vw",
                            alt: commodity.imageAlt,
                            width: commodity.imageWidth,
                            height: commodity.imageHeight,
                            loading: "lazy",
                            decoding: "async"
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxs("div", { className: "commodity-card__body", children: [
                      /* @__PURE__ */ jsx("span", { className: "commodity-card__category", children: commodity.category }),
                      /* @__PURE__ */ jsx("h3", { children: commodity.name }),
                      /* @__PURE__ */ jsx("p", { children: commodity.description }),
                      /* @__PURE__ */ jsxs("div", { className: "commodity-card__actions", children: [
                        /* @__PURE__ */ jsxs(
                          "button",
                          {
                            className: "commodity-card__button",
                            type: "button",
                            onClick: () => setSelectedCommodity(commodity),
                            children: [
                              "View Details",
                              /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "→" })
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsx(
                          Link,
                          {
                            className: "commodity-card__enquiry",
                            to: `/contact?product=${encodeURIComponent(commodity.name)}&category=${encodeURIComponent(commodity.category)}#contact-form`,
                            children: "Enquire About Product"
                          }
                        )
                      ] })
                    ] })
                  ]
                },
                commodity.name
              ))
            }
          )
        ] }),
        selectedCommodity && /* @__PURE__ */ jsx(
          "div",
          {
            className: "commodity-modal__backdrop",
            onClick: (event) => {
              if (event.target === event.currentTarget) setSelectedCommodity(null);
            },
            children: /* @__PURE__ */ jsxs(
              "div",
              {
                className: "commodity-modal",
                role: "dialog",
                "aria-modal": "true",
                "aria-labelledby": "commodity-modal-title",
                "aria-describedby": "commodity-modal-description",
                children: [
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      className: "commodity-modal__close",
                      ref: closeButtonRef,
                      type: "button",
                      "aria-label": "Close commodity details",
                      onClick: () => setSelectedCommodity(null),
                      children: /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "×" })
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    "img",
                    {
                      className: "commodity-modal__image",
                      src: selectedCommodity.image,
                      srcSet: selectedCommodity.imageSrcSet,
                      sizes: "(min-width: 800px) 380px, 100vw",
                      alt: selectedCommodity.imageAlt,
                      width: selectedCommodity.imageWidth,
                      height: selectedCommodity.imageHeight,
                      decoding: "async"
                    }
                  ),
                  /* @__PURE__ */ jsxs("div", { className: "commodity-modal__content", children: [
                    /* @__PURE__ */ jsx("span", { className: "eyebrow", children: selectedCommodity.category }),
                    /* @__PURE__ */ jsx("h2", { id: "commodity-modal-title", children: selectedCommodity.name }),
                    /* @__PURE__ */ jsx("p", { id: "commodity-modal-description", children: selectedCommodity.description }),
                    /* @__PURE__ */ jsxs(
                      Link,
                      {
                        className: "commodity-modal__enquiry",
                        to: `/contact?product=${encodeURIComponent(selectedCommodity.name)}&category=${encodeURIComponent(selectedCommodity.category)}#contact-form`,
                        children: [
                          "Enquire About This Product",
                          /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "→" })
                        ]
                      }
                    )
                  ] })
                ]
              }
            )
          }
        )
      ]
    }
  );
}
const heroGroupVariants = {
  hidden: {},
  visible: {
    transition: { delayChildren: 0.05, staggerChildren: 0.14 }
  }
};
const heroItemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};
const heroTitleVariants = {
  hidden: { opacity: 0, x: -80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" }
  }
};
const heroSubtitleVariants = {
  hidden: { opacity: 0, x: 80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" }
  }
};
const heroSlides = [
  {
    title: ["Trading and", "procurement."],
    description: [
      "Sourcing goods, industrial supplies, and agricultural commodities with",
      "disciplined commercial execution across Malawi and Southern Africa."
    ],
    image: "/images/hero/warehouse-supplies-1920.webp",
    imageSrcSet: "/images/hero/warehouse-supplies-640.webp 640w, /images/hero/warehouse-supplies-1280.webp 1280w, /images/hero/warehouse-supplies-1920.webp 1920w",
    imagePosition: "center 52%",
    imageWidth: 1920,
    imageHeight: 2880
  },
  {
    title: ["Connecting", "trusted supply."],
    description: [
      "Linking reliable producers directly with public institutions,",
      "commercial businesses, and agricultural buyers."
    ],
    image: "/images/hero/port-silhouette-1280.webp",
    imageSrcSet: "/images/hero/port-silhouette-640.webp 640w, /images/hero/port-silhouette-1280.webp 1280w, /images/hero/port-silhouette-1600.webp 1600w",
    imagePosition: "center 50%",
    imageWidth: 1280,
    imageHeight: 720
  },
  {
    title: ["From sourcing", "to delivery."],
    description: [
      "A structured, auditable process from supplier verification",
      "through quality checks and confirmed delivery."
    ],
    image: "/images/hero/warehouse-workers-1280.webp",
    imageSrcSet: "/images/hero/warehouse-workers-640.webp 640w, /images/hero/warehouse-workers-1280.webp 1280w, /images/hero/warehouse-workers-1920.webp 1920w",
    imagePosition: "center 50%",
    imageWidth: 1280,
    imageHeight: 853
  },
  {
    title: ["Reliable sourcing", "and delivery."],
    description: [
      "Predictable quality, transparent pricing, and punctual delivery",
      "across every tender, order, and commodity consignment."
    ],
    image: "/images/hero/port-cranes-1280.webp",
    imageSrcSet: "/images/hero/port-cranes-640.webp 640w, /images/hero/port-cranes-1280.webp 1280w, /images/hero/port-cranes-1600.webp 1600w",
    imagePosition: "center 50%",
    imageWidth: 1280,
    imageHeight: 960
  }
];
function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [shouldAnimateContent, setShouldAnimateContent] = useState(false);
  const [isCarouselFocused, setIsCarouselFocused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const slide = heroSlides[activeSlide];
  useEffect(() => {
    setShouldAnimateContent(true);
  }, []);
  useEffect(() => {
    if (prefersReducedMotion || isCarouselFocused) return;
    const timer = window.setTimeout(() => {
      setActiveSlide((currentSlide) => (currentSlide + 1) % heroSlides.length);
    }, 5e3);
    return () => window.clearTimeout(timer);
  }, [activeSlide, isCarouselFocused, prefersReducedMotion]);
  return /* @__PURE__ */ jsxs(
    "section",
    {
      className: "hero",
      id: "home",
      "aria-roledescription": "carousel",
      "aria-label": "Company highlights",
      onFocusCapture: () => setIsCarouselFocused(true),
      onBlurCapture: (event) => {
        const nextTarget = event.relatedTarget;
        if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
          setIsCarouselFocused(false);
        }
      },
      children: [
        /* @__PURE__ */ jsx(
          motion.div,
          {
            className: "hero__image",
            "aria-hidden": "true",
            initial: shouldAnimateContent ? { opacity: 0, scale: 1.03 } : false,
            animate: { opacity: 1, scale: 1 },
            transition: { duration: 0.5, ease: "easeOut" },
            children: /* @__PURE__ */ jsx(
              "img",
              {
                src: slide.image,
                srcSet: slide.imageSrcSet,
                sizes: "100vw",
                alt: "",
                width: slide.imageWidth,
                height: slide.imageHeight,
                loading: "lazy",
                decoding: "async",
                style: { objectPosition: slide.imagePosition }
              }
            )
          },
          `hero-image-${activeSlide}`
        ),
        /* @__PURE__ */ jsx("div", { className: "hero__shade", "aria-hidden": "true" }),
        /* @__PURE__ */ jsx("div", { className: "hero__noise", "aria-hidden": "true" }),
        /* @__PURE__ */ jsx("div", { className: "hero__content", children: /* @__PURE__ */ jsxs(
          motion.div,
          {
            "aria-live": isCarouselFocused ? "polite" : "off",
            initial: shouldAnimateContent ? "hidden" : false,
            animate: "visible",
            variants: heroGroupVariants,
            children: [
              /* @__PURE__ */ jsx(motion.p, { className: "eyebrow eyebrow--light", variants: heroItemVariants, children: "Chisinga Trading Limited" }),
              /* @__PURE__ */ jsxs(motion.h1, { variants: heroTitleVariants, children: [
                /* @__PURE__ */ jsx("span", { className: "hero__title-line", children: slide.title[0] }),
                /* @__PURE__ */ jsx("span", { className: "hero__title-line", children: slide.title[1] })
              ] }),
              /* @__PURE__ */ jsxs(motion.p, { className: "hero__intro", variants: heroSubtitleVariants, children: [
                slide.description[0],
                /* @__PURE__ */ jsx("br", { className: "desktop-break" }),
                " ",
                slide.description[1]
              ] }),
              /* @__PURE__ */ jsxs(Link, { className: "contact-link hero-contact", to: "/contact", children: [
                "Contact Us",
                /* @__PURE__ */ jsx("span", { className: "contact-link__arrow", "aria-hidden": "true", children: /* @__PURE__ */ jsx("svg", { viewBox: "0 0 20 20", children: /* @__PURE__ */ jsx("path", { d: "M4 10h11m-5-5 5 5-5 5" }) }) })
              ] }),
              /* @__PURE__ */ jsxs(motion.a, { className: "explore", href: "#about", variants: heroItemVariants, children: [
                /* @__PURE__ */ jsx("span", { children: "Explore" }),
                /* @__PURE__ */ jsx("span", { className: "explore__circle", "aria-hidden": "true", children: /* @__PURE__ */ jsx(
                  motion.svg,
                  {
                    viewBox: "0 0 20 20",
                    animate: { y: [0, 4, 0] },
                    transition: { duration: 1.1, repeat: Infinity, ease: "easeInOut" },
                    children: /* @__PURE__ */ jsx("path", { d: "m5 8 5 5 5-5" })
                  }
                ) })
              ] })
            ]
          },
          `hero-content-${activeSlide}-${shouldAnimateContent}`
        ) }),
        /* @__PURE__ */ jsx("nav", { className: "hero-dots", "aria-label": "Carousel navigation", children: heroSlides.map((item, index) => /* @__PURE__ */ jsx(
          "button",
          {
            className: `hero-dots__dot${activeSlide === index ? " is-active" : ""}`,
            type: "button",
            "aria-label": `Show slide ${index + 1}: ${item.title.join(" ")}`,
            "aria-pressed": activeSlide === index,
            onClick: () => {
              setActiveSlide(index);
            }
          },
          item.title[0]
        )) }),
        /* @__PURE__ */ jsxs("a", { className: "scroll-medallion", href: "#contact", "aria-label": "Scroll to contact us", children: [
          /* @__PURE__ */ jsxs("svg", { className: "scroll-medallion__text", viewBox: "0 0 120 120", "aria-hidden": "true", children: [
            /* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsx(
              "path",
              {
                id: "medallion-text-path",
                d: "M60 60m-43 0a43 43 0 1 1 86 0a43 43 0 1 1-86 0"
              }
            ) }),
            /* @__PURE__ */ jsx("text", { children: /* @__PURE__ */ jsx("textPath", { href: "#medallion-text-path", textLength: "270", lengthAdjust: "spacing", children: "DIVERSIFIED SOURCING • EXPERT COMMERCIAL •" }) })
          ] }),
          /* @__PURE__ */ jsx("span", { className: "scroll-medallion__inner", children: /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 24 32", "aria-hidden": "true", children: [
            /* @__PURE__ */ jsx("rect", { x: "5", y: "2", width: "14", height: "27", rx: "7" }),
            /* @__PURE__ */ jsx("path", { d: "M12 8v6" })
          ] }) })
        ] })
      ]
    }
  );
}
const procurementSteps = [
  {
    number: "01",
    title: "Requirement & Enquiry",
    description: "We clarify required products, quantities, specifications and delivery arrangements with the client.",
    activities: [
      "Client enquiry and consultation",
      "Product, quantity and specification review",
      "Delivery requirement clarification"
    ],
    icon: "clipboard"
  },
  {
    number: "02",
    title: "Sourcing & Supplier Identification",
    description: "We identify suitable products and potential supply channels that align with client needs.",
    activities: [
      "Product identification",
      "Supplier and market sourcing",
      "Availability and suitability checks"
    ],
    icon: "search"
  },
  {
    number: "03",
    title: "Evaluation & Procurement Coordination",
    description: "We evaluate sourcing options and coordinate procurement according to product specifications and agreed terms.",
    activities: [
      "Supplier and product evaluation",
      "Quotation and terms review",
      "Procurement coordination"
    ],
    icon: "check"
  },
  {
    number: "04",
    title: "Supply & Logistics Coordination",
    description: "We coordinate supply and logistics to move products toward their intended destinations.",
    activities: [
      "Order and supply coordination",
      "Import and export coordination",
      "Distribution and delivery planning"
    ],
    icon: "truck"
  },
  {
    number: "05",
    title: "Delivery & Client Engagement",
    description: "We coordinate delivery and keep clients informed through order completion.",
    activities: [
      "Delivery coordination",
      "Order completion",
      "Client follow-up and communication"
    ],
    icon: "package"
  }
];
function ProcessIcon({ type }) {
  if (type === "search") {
    return /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx("circle", { cx: "11", cy: "11", r: "6" }),
      /* @__PURE__ */ jsx("path", { d: "m16 16 4 4M8 11h6M11 8v6" })
    ] });
  }
  if (type === "check") {
    return /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx("rect", { x: "4", y: "3", width: "16", height: "18", rx: "2" }),
      /* @__PURE__ */ jsx("path", { d: "m8 12 3 3 6-7M8 7h3" })
    ] });
  }
  if (type === "truck") {
    return /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx("path", { d: "M3 5h11v12H3zM14 9h4l3 3v5h-7z" }),
      /* @__PURE__ */ jsx("circle", { cx: "7", cy: "18", r: "2" }),
      /* @__PURE__ */ jsx("circle", { cx: "18", cy: "18", r: "2" })
    ] });
  }
  if (type === "package") {
    return /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx("path", { d: "m4 7 8-4 8 4-8 4-8-4v10l8 4 8-4V7M12 11v10" }),
      /* @__PURE__ */ jsx("path", { d: "m9 14 2 2 4-5" })
    ] });
  }
  return /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
    /* @__PURE__ */ jsx("rect", { x: "5", y: "4", width: "14", height: "17", rx: "2" }),
    /* @__PURE__ */ jsx("path", { d: "M9 4V2h6v2M8 9h8M8 13h8M8 17h5" })
  ] });
}
function ProcessSection() {
  return /* @__PURE__ */ jsxs(
    motion.section,
    {
      className: "process-section",
      id: "process",
      variants: revealGroupVariants,
      initial: "hidden",
      whileInView: "visible",
      viewport: { once: true, amount: 0.2 },
      children: [
        /* @__PURE__ */ jsxs(motion.div, { className: "process-heading", variants: revealItemVariants, children: [
          /* @__PURE__ */ jsx("span", { className: "eyebrow eyebrow--panel", children: "HOW WE WORK" }),
          /* @__PURE__ */ jsx("h2", { children: "Our Procurement Process" }),
          /* @__PURE__ */ jsx("p", { className: "process-headline", children: "From Requirement to Delivery." }),
          /* @__PURE__ */ jsx("p", { className: "process-introduction", children: "We clarify requirements, source suitable options, coordinate procurement and facilitate delivery." })
        ] }),
        /* @__PURE__ */ jsx(motion.div, { className: "process-grid", role: "list", variants: revealGroupVariants, children: procurementSteps.map((step) => /* @__PURE__ */ jsxs(
          motion.article,
          {
            className: "process-card",
            role: "listitem",
            variants: revealItemVariants,
            whileHover: { y: -3 },
            children: [
              /* @__PURE__ */ jsxs("div", { className: "process-card__marker", children: [
                /* @__PURE__ */ jsx("span", { children: step.number }),
                /* @__PURE__ */ jsx("div", { className: "process-card__icon", children: /* @__PURE__ */ jsx(ProcessIcon, { type: step.icon }) })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "process-card__content", children: [
                /* @__PURE__ */ jsx("h3", { children: step.title }),
                /* @__PURE__ */ jsx("p", { children: step.description }),
                /* @__PURE__ */ jsx("ul", { children: step.activities.map((activity) => /* @__PURE__ */ jsx("li", { children: activity }, activity)) })
              ] })
            ]
          },
          step.number
        )) }),
        /* @__PURE__ */ jsxs(motion.div, { className: "process-cta", variants: revealItemVariants, children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { children: "Have a Supply Requirement?" }),
            /* @__PURE__ */ jsx("p", { children: "Discuss your commodity, commercial product or procurement requirements with our team." })
          ] }),
          /* @__PURE__ */ jsxs(Link, { className: "process-cta__button", to: "/contact#contact-form", children: [
            "Submit an Enquiry",
            /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "→" })
          ] })
        ] })
      ]
    }
  );
}
const valuePropositions = [
  {
    number: "01",
    title: "Diversified Trading Capabilities",
    description: "Our involvement in agricultural commodity trading and general merchandise enables us to address a broad range of commercial purchasing and supply requirements.",
    icon: "layers"
  },
  {
    number: "02",
    title: "Sourcing & Procurement Focus",
    description: "We approach procurement through product identification, supplier sourcing and coordination of purchasing requirements to connect clients with suitable supply opportunities.",
    icon: "search"
  },
  {
    number: "03",
    title: "Quality-Conscious Approach",
    description: "We recognize the importance of product suitability, specifications and quality considerations in trading and procurement. Our approach emphasizes attention to client requirements and relevant product standards.",
    icon: "shield"
  },
  {
    number: "04",
    title: "Integrated Supply Solutions",
    description: "By bringing together trading, procurement, imports, exports and distribution activities, we provide an integrated approach to addressing different product and supply requirements.",
    icon: "network"
  },
  {
    number: "05",
    title: "Client-Focused Engagement",
    description: "We value clear communication and understanding the specific requirements of each business engagement, supporting constructive relationships with customers, suppliers and business partners.",
    icon: "handshake"
  }
];
function ValueIcon({ type }) {
  if (type === "search") {
    return /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx("circle", { cx: "11", cy: "11", r: "6" }),
      /* @__PURE__ */ jsx("path", { d: "m16 16 4 4M8 11h6M11 8v6" })
    ] });
  }
  if (type === "shield") {
    return /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx("path", { d: "M12 3 19 6v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3Z" }),
      /* @__PURE__ */ jsx("path", { d: "m9 12 2 2 4-5" })
    ] });
  }
  if (type === "network") {
    return /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx("rect", { x: "3", y: "10", width: "5", height: "5", rx: "1" }),
      /* @__PURE__ */ jsx("rect", { x: "16", y: "10", width: "5", height: "5", rx: "1" }),
      /* @__PURE__ */ jsx("rect", { x: "9.5", y: "3", width: "5", height: "5", rx: "1" }),
      /* @__PURE__ */ jsx("path", { d: "M8 12.5h8M12 8v4" })
    ] });
  }
  if (type === "handshake") {
    return /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsx("path", { d: "m8 12-3-3-3 3 5 5 3-3M16 12l3-3 3 3-5 5-3-3" }),
      /* @__PURE__ */ jsx("path", { d: "m8 12 3-3h2l3 3-4 4-4-4ZM12 16l2 2M15 14l2 2" })
    ] });
  }
  return /* @__PURE__ */ jsx("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { d: "m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" }) });
}
function WhyChooseSection() {
  return /* @__PURE__ */ jsxs("section", { className: "why-choose-section", id: "why-choose-chisinga", children: [
    /* @__PURE__ */ jsxs(
      motion.div,
      {
        className: "why-choose-heading",
        variants: revealGroupVariants,
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.25 },
        children: [
          /* @__PURE__ */ jsx(motion.span, { className: "eyebrow", variants: revealItemVariants, children: "WHY CHOOSE US" }),
          /* @__PURE__ */ jsx(motion.h2, { variants: revealItemVariants, children: "Why Choose Chisinga?" }),
          /* @__PURE__ */ jsx(motion.p, { className: "why-choose-headline", variants: revealItemVariants, children: "Built Around Your Trading and Supply Requirements." }),
          /* @__PURE__ */ jsx(motion.p, { className: "why-choose-introduction", variants: revealItemVariants, children: "At Chisinga Trading Limited, we understand that successful business relationships depend on reliable sourcing, clear communication and an approach that responds to changing market requirements. We bring together diverse trading and procurement activities to support the supply needs of businesses and institutions." })
        ]
      }
    ),
    /* @__PURE__ */ jsx(
      motion.div,
      {
        className: "why-choose-grid content-width",
        variants: revealGroupVariants,
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.08 },
        children: valuePropositions.map((value) => /* @__PURE__ */ jsxs(
          motion.article,
          {
            className: "why-choose-card",
            variants: revealItemVariants,
            whileHover: { y: -5 },
            children: [
              /* @__PURE__ */ jsxs("div", { className: "why-choose-card__top", children: [
                /* @__PURE__ */ jsx("div", { className: "why-choose-card__icon", children: /* @__PURE__ */ jsx(ValueIcon, { type: value.icon }) }),
                /* @__PURE__ */ jsx("span", { className: "why-choose-card__number", children: value.number })
              ] }),
              /* @__PURE__ */ jsx("h3", { children: value.title }),
              /* @__PURE__ */ jsx("p", { children: value.description })
            ]
          },
          value.number
        ))
      }
    ),
    /* @__PURE__ */ jsxs(
      motion.div,
      {
        className: "why-choose-statement content-width",
        variants: revealItemVariants,
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.3 },
        children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { children: "A Partner in Your Trading & Supply Journey." }),
            /* @__PURE__ */ jsx("p", { children: "Whether sourcing agricultural commodities, procuring commercial products or coordinating supply requirements, Chisinga Trading Limited seeks to provide a responsive and structured approach to business engagements." })
          ] }),
          /* @__PURE__ */ jsxs(Link, { className: "why-choose-statement__button", to: "/contact#contact-form", children: [
            "Discuss Your Requirements",
            /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "→" })
          ] })
        ]
      }
    )
  ] });
}
function HomePage() {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Hero, {}),
    /* @__PURE__ */ jsx(AboutSection, {}),
    /* @__PURE__ */ jsx(BusinessActivitiesSection, {}),
    /* @__PURE__ */ jsx(CommoditiesSection, {}),
    /* @__PURE__ */ jsx(ProcessSection, {}),
    /* @__PURE__ */ jsx(WhyChooseSection, {}),
    /* @__PURE__ */ jsx(ContactSection, {})
  ] });
}
function AboutPage() {
  return /* @__PURE__ */ jsx(AboutSection, { isPage: true });
}
function ProductsPage() {
  return /* @__PURE__ */ jsx(ProcessSection, {});
}
function CommoditiesPage() {
  return /* @__PURE__ */ jsx(CommoditiesSection, { isPage: true });
}
function ContactPage() {
  return /* @__PURE__ */ jsx(ContactSection, {});
}
function NotFoundPage() {
  return /* @__PURE__ */ jsxs("section", { className: "not-found-page", children: [
    /* @__PURE__ */ jsx("h1", { children: "Page not found" }),
    /* @__PURE__ */ jsx("p", { children: "The page you’re looking for doesn’t exist." }),
    /* @__PURE__ */ jsx(Link, { to: "/", children: "Return home" })
  ] });
}
function App() {
  return /* @__PURE__ */ jsx(MotionConfig, { reducedMotion: "user", children: /* @__PURE__ */ jsx(Routes, { children: /* @__PURE__ */ jsxs(Route, { element: /* @__PURE__ */ jsx(MainLayout, {}), children: [
    /* @__PURE__ */ jsx(Route, { index: true, element: /* @__PURE__ */ jsx(HomePage, {}) }),
    /* @__PURE__ */ jsx(Route, { path: "about", element: /* @__PURE__ */ jsx(AboutPage, {}) }),
    /* @__PURE__ */ jsx(Route, { path: "products", element: /* @__PURE__ */ jsx(ProductsPage, {}) }),
    /* @__PURE__ */ jsx(Route, { path: "commodities", element: /* @__PURE__ */ jsx(CommoditiesPage, {}) }),
    /* @__PURE__ */ jsx(Route, { path: "contact", element: /* @__PURE__ */ jsx(ContactPage, {}) }),
    /* @__PURE__ */ jsx(Route, { path: "*", element: /* @__PURE__ */ jsx(NotFoundPage, {}) })
  ] }) }) });
}
function render(url) {
  return renderToString(
    /* @__PURE__ */ jsx(StaticRouter, { location: url, children: /* @__PURE__ */ jsx(App, {}) })
  );
}
export {
  render
};
