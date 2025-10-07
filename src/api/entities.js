/**
 * src/api/entities.js
 * Local mock "data layer" to replace any external SDK.
 * All exports are ESM named exports so Rollup/Vite can tree-shake safely.
 *
 * If you need to wire a real backend later, keep the same method signatures
 * and swap implementations.
 */

// ---- small utility: simulate network latency --------------------------------
const sleep = (ms = 250) => new Promise((r) => setTimeout(r, ms));

// ---- Mock product catalog ----------------------------------------------------
/**
 * Minimal product records for demo/grid views.
 * Place preview images under /public/images/products/* and use the same paths below.
 */
const _PRODUCTS = [
  {
    id: "mask-n95",
    sku: "N95-BOX-20",
    name: "N95 Respirator",
    price: 24.99,
    unit: "box (20)",
    image: "/images/products/n95.webp",
    category: "Respiratory",
    created_at: "2025-09-25",
    stock: 480,
    specs: {
      filtration: "≥95%",
      standard: "NIOSH N95",
      color: "White",
      packaging: "20/box",
    },
  },
  {
    id: "gloves-nitrile",
    sku: "NITRILE-100",
    name: "Nitrile Gloves",
    price: 12.5,
    unit: "box (100)",
    image: "/images/products/gloves.webp",
    category: "Gloves",
    created_at: "2025-09-20",
    stock: 1200,
    specs: {
      material: "Nitrile",
      size: "S–XL",
      color: "Blue",
      packaging: "100/box",
    },
  },
  {
    id: "syringe-5ml",
    sku: "SYR-5ML-50",
    name: "Syringe 5ml",
    price: 6.9,
    unit: "pack (50)",
    image: "/images/products/syringe.webp",
    category: "Syringes",
    created_at: "2025-09-18",
    stock: 800,
    specs: {
      capacity: "5 ml",
      needle: "Optional",
      sterile: "Yes",
      packaging: "50/pack",
    },
  },
];

/**
 * Products "repository" – read-only for now.
 */
export const Products = {
  /**
   * List products with simple sort/limit.
   * @param {string} sort e.g. "-created_date" or "created_date"
   * @param {number} limit
   * @returns {Promise<Array>}
   */
  async list(sort = "-created_date", limit = 20) {
    await sleep();
    const items = [..._PRODUCTS];
    const sorted =
      sort?.startsWith("-")
        ? items.sort((a, b) => (a.created_at < b.created_at ? 1 : -1))
        : items.sort((a, b) => (a.created_at > b.created_at ? 1 : -1));
    return sorted.slice(0, limit);
  },

  /**
   * Get a single product by id.
   * @param {string} id
   * @returns {Promise<Object|null>}
   */
  async getById(id) {
    await sleep();
    return _PRODUCTS.find((p) => p.id === id) || null;
  },
};

// Convenience named helper (some codebases import helpers directly)
export async function getProductById(id) {
  return Products.getById(id);
}

// ---- RFQ (Request For Quote) -------------------------------------------------
/**
 * Demo RFQ repository. In production, POST to your serverless function / CRM.
 */
export const RFQ = {
  /**
   * @param {Object} payload
   * Example: { company, contact, email, phone, items:[{productId, qty}], incoterm, destination, message }
   * @returns {Promise<{ok: boolean, id: string}>}
   */
  async submit(payload) {
    await sleep();
    // TODO: replace with real fetch('/api/rfq', {method:'POST', body: JSON.stringify(payload)})
    // Basic payload guard so UI can show friendly errors if something critical is missing.
    if (!payload || !payload.company || !payload.email) {
      return { ok: false, id: "" };
    }
    console.log("RFQ (local mock):", payload);
    return { ok: true, id: `rfq_${Date.now()}` };
  },
};

// ---- Contact form submissions ------------------------------------------------
/**
 * Matches pages that import: `import { ContactSubmission } from "@/api/entities"`
 * Use ContactSubmission.submit(formData)
 */
export const ContactSubmission = {
  /**
   * @param {{ name?:string, email?:string, phone?:string, company?:string, message?:string }} payload
   * @returns {Promise<{ok: boolean, id: string}>}
   */
  async submit(payload) {
    await sleep();
    if (!payload || !payload.email || !payload.name) {
      return { ok: false, id: "" };
    }
    console.log("ContactSubmission (local mock):", payload);
    // In production: await fetch('/api/contact', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) })
    return { ok: true, id: `contact_${Date.now()}` };
  },
};

// Optional direct helper if some code prefers a function instead of the object API.
export async function submitContact(payload) {
  return ContactSubmission.submit(payload);
}

// ---- Government / Compliance info (optional display data) -------------------
export const Government = {
  duns: "00-000-0000",
  cage: "XXXXX",
  capabilityStatementUrl: "/docs/capability-statement.pdf",
  certifications: ["ISO 9001", "FDA Registered (where applicable)"],
};

// ---- Default export (none) ---------------------------------------------------
// Intentionally NO default export. Keeping named exports avoids Rollup ambiguity.
// import style should be:  import { Products, RFQ, ContactSubmission } from "@/api/entities";
// ---- Blog posts (local mock) -------------------------------------------------
const _BLOG_POSTS = [
  {
    id: "procurement-best-practices",
    slug: "procurement-best-practices",
    title: "Procurement Best Practices for Hospitals in 2025",
    excerpt:
      "Practical steps to streamline sourcing and maintain compliance without slowing down operations.",
    content:
      "<p>In this post we cover vendor vetting, RFQ standardization, and inventory rotation…</p>",
    author: "MedSupplyPro Editorial",
    created_at: "2025-09-22",
    tags: ["procurement", "compliance", "operations"],
    cover: "/images/blog/procurement.webp",
  },
  {
    id: "rfq-playbook",
    slug: "rfq-playbook",
    title: "RFQ Playbook: Faster Quotes, Clearer Specs",
    excerpt:
      "Templates and tips to reduce back-and-forth with suppliers and get accurate pricing sooner.",
    content:
      "<p>Define units, lead times, Incoterms, and packaging requirements up front…</p>",
    author: "MedSupplyPro Editorial",
    created_at: "2025-09-18",
    tags: ["rfq", "templates"],
    cover: "/images/blog/rfq.webp",
  },
  {
    id: "cold-chain-checklist",
    slug: "cold-chain-checklist",
    title: "Cold Chain Logistics: A Practical Checklist",
    excerpt:
      "From packaging and sensors to contingency plans — what teams often miss.",
    content:
      "<p>Make sure your SOPs cover temp excursions, courier SLAs, and receiving QA…</p>",
    author: "MedSupplyPro Editorial",
    created_at: "2025-09-12",
    tags: ["logistics", "cold-chain"],
    cover: "/images/blog/coldchain.webp",
  },
];

/**
 * BlogPost repository
 * Typical usage in pages:
 *   const posts = await BlogPost.list({ limit: 3 })
 *   const post = await BlogPost.getBySlug('rfq-playbook')
 */
export const BlogPost = {
  /**
   * @param {{ limit?: number, sort?: string, tag?: string }} opts
   * @returns {Promise<Array>}
   */
  async list(opts = {}) {
    const { limit = 6, sort = "-created_at", tag } = opts;
    const src = tag
      ? _BLOG_POSTS.filter((p) => p.tags?.includes(tag))
      : _BLOG_POSTS.slice();

    const sorted =
      sort?.startsWith("-")
        ? src.sort((a, b) => (a.created_at < b.created_at ? 1 : -1))
        : src.sort((a, b) => (a.created_at > b.created_at ? 1 : -1));

    return sorted.slice(0, limit);
  },

  /**
   * @param {string} slug
   * @returns {Promise<Object|null>}
   */
  async getBySlug(slug) {
    return _BLOG_POSTS.find((p) => p.slug === slug) || null;
  },
};
