/**
 * Static configuration, lookup tables, and sample demo data for ThreadCycle.
 * Note: Replace sample partners and seed listings with backend data (e.g. Firebase/Supabase)
 * when moving beyond the local prototype.
 */
window.ThreadCycle = window.ThreadCycle || {};

window.ThreadCycle.DATA = {
  TABS: [
    ["list", "➕ List item"],
    ["community", "🤝 Community"],
    ["partners", "📍 Find partners"],
    ["ideas", "✂️ Upcycle ideas"],
    ["impact", "🌍 My impact"]
  ],

  ACTIONS: {
    donate: "Donate",
    swap: "Swap",
    repair: "Repair",
    upcycle: "Upcycle",
    recycle: "Recycle"
  },

  AREAS: [
    "Gandhipuram",
    "RS Puram",
    "Peelamedu",
    "Saibaba Colony",
    "Singanallur",
    "Town Hall"
  ],

  CONDITIONS: [
    ["wearable", "Wearable – good to wear"],
    ["repairable", "Repairable – small damage"],
    ["damaged", "Damaged – worn out / torn"]
  ],

  FABRICS: ["cotton", "denim", "wool", "silk", "synthetic", "mixed"],

  SIZES: ["small", "medium", "large"],

  EMOJIS: {
    "T-shirt": "👕",
    Shirt: "👔",
    Jeans: "👖",
    Saree: "🥻",
    Kurta: "👘",
    Sweater: "🧶",
    Dress: "👗",
    Other: "🧵"
  },

  PARTNERS: [
    { n: "Hope Clothing Bank", t: "donate", a: "RS Puram", c: "Charity · accepts wearable clothes" },
    { n: "Kind Hands Trust", t: "donate", a: "Peelamedu", c: "NGO · school uniforms & kids' wear" },
    { n: "Swap Saturday Circle", t: "swap", a: "Saibaba Colony", c: "Community swap meet · monthly" },
    { n: "Needle & Co Tailors", t: "repair", a: "Gandhipuram", c: "Zips, hems, alterations from ₹50" },
    { n: "Stitch Right Alterations", t: "repair", a: "Town Hall", c: "Tailor · buttons, tears, resizing" },
    { n: "Patchwork Makers Collective", t: "upcycle", a: "Singanallur", c: "Maker group · wants denim & cotton scraps" },
    { n: "Re-Loom Studio", t: "upcycle", a: "Peelamedu", c: "Craft studio · bags & rugs from old fabric" },
    { n: "GreenFibre Drop Point", t: "recycle", a: "Gandhipuram", c: "Textile recycling bin · all conditions" },
    { n: "Municipal Textile Collection", t: "recycle", a: "Town Hall", c: "Council collection · weekdays 9–5" }
  ],

  IDEAS: [
    {
      g: "T-shirt",
      e: "👕",
      t: "No-sew tote bag",
      l: "Easy",
      s: [
        "Cut off sleeves and neckline",
        "Cut 3-inch fringe along the bottom",
        "Tie front and back strips in double knots"
      ]
    },
    {
      g: "T-shirt",
      e: "👕",
      t: "Braided rug / t-yarn",
      l: "Easy",
      s: [
        "Cut shirt into 1-inch loops",
        "Stretch loops into yarn",
        "Braid or crochet into a mat"
      ]
    },
    {
      g: "Jeans",
      e: "👖",
      t: "Denim pouch",
      l: "Medium",
      s: [
        "Cut a pocket section",
        "Fold and stitch the sides",
        "Add a zip or button flap"
      ]
    },
    {
      g: "Jeans",
      e: "👖",
      t: "Patchwork cushion",
      l: "Medium",
      s: [
        "Cut equal squares from legs",
        "Sew into a grid",
        "Stuff with scraps"
      ]
    },
    {
      g: "Fabric scraps",
      e: "🧵",
      t: "Scrunchies & hair ties",
      l: "Easy",
      s: [
        "Cut 6×22 inch strip",
        "Sew into a tube",
        "Thread elastic and close"
      ]
    },
    {
      g: "Fabric scraps",
      e: "🧵",
      t: "Reusable produce bags",
      l: "Easy",
      s: [
        "Cut two equal rectangles",
        "Sew three sides",
        "Add a drawstring"
      ]
    },
    {
      g: "Saree / dupatta",
      e: "🥻",
      t: "Cotton cloth napkins & wraps",
      l: "Easy",
      s: [
        "Cut squares",
        "Fold 1cm hems twice",
        "Stitch around edges"
      ]
    },
    {
      g: "Sweater",
      e: "🧶",
      t: "Pet bed or cosy sleeves",
      l: "Easy",
      s: [
        "Stuff sweater body with old fabric",
        "Sew the neck and waist shut",
        "Add a cushion on top"
      ]
    }
  ],

  SEED_ITEMS: [
    { id: "s1", name: "Blue school shirts (x3)", type: "Shirt", action: "donate", area: "Peelamedu", by: "Anitha", status: "open", photo: "" },
    { id: "s2", name: "Old denim jeans", type: "Jeans", action: "upcycle", area: "Singanallur", by: "Ravi", status: "open", photo: "" },
    { id: "s3", name: "Silk saree with torn border", type: "Saree", action: "repair", area: "RS Puram", by: "Meena", status: "open", photo: "" },
    { id: "s4", name: "Cotton kurtas for swap", type: "Kurta", action: "swap", area: "Saibaba Colony", by: "Divya", status: "open", photo: "" }
  ]
};
