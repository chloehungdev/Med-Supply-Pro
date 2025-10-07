// Minimal local data layer so pages render without remote APIs.

export const Products = {
  async list(sort = "-created_date", limit = 20) {
    const items = [
      {
        id: "mask-n95",
        name: "N95 Respirator",
        price: 24.99,
        unit: "box (20)",
        image: "/images/products/n95.webp",
        created_at: "2025-09-25",
        stock: 480,
      },
      {
        id: "gloves-nitrile",
        name: "Nitrile Gloves",
        price: 12.5,
        unit: "box (100)",
        image: "/images/products/gloves.webp",
        created_at: "2025-09-20",
        stock: 1200,
      },
      {
        id: "syringe-5ml",
        name: "Syringe 5ml",
        price: 6.9,
        unit: "pack (50)",
        image: "/images/products/syringe.webp",
        created_at: "2025-09-18",
        stock: 800,
      },
    ];

    const sorted = sort?.startsWith("-")
      ? [...items].sort((a, b) => (a.created_at < b.created_at ? 1 : -1))
      : items;

    return sorted.slice(0, limit);
  },
};

export const RFQ = {
  async submit(payload) {
    // In a real app, POST to your CRM/webhook. For now, just mimic success:
    console.log("RFQ payload (local mock):", payload);
    return { ok: true, id: `rfq_${Date.now()}` };
  },
};