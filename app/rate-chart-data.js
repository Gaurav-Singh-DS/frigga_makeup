// ============================================================
//  rate-chart-data.js — Frigga Makeup Studio and Academy
//  YE EK HI FILE HAI jahan prices aur offer badalte hain.
//  Website (index.html) aur Rate Chart PDF dono yahi se
//  padhte hain. Price badalna ho to sirf yahan number
//  badlo, phir PDF dobara banao:
//      .venv/bin/python scripts/generate-rate-chart.py
//  (Poori guide: repo root mein OFFER-UPDATE-GUIDE.md)
// ============================================================

const FRIGGA_DATA = {
  "studio": {
    "name": "Frigga Makeup Studio and Academy",
    "address": "LGF 3 Shivalayam Complex, Nahar Road, in front of JP Hospital, Jankipuram, Lucknow",
    "whatsapp": "8840997965",
    "instagram": ["@frigga_makeupstudio", "@frigga_makeupstudioandacademy_"]
  },
  "services": [
    { "name": "Bridal Makeup", "price": 10000, "unit": "onwards" },
    { "name": "Reception Makeup", "price": 8000, "unit": "onwards" },
    { "name": "Engagement Makeup", "price": 6000, "unit": "onwards" },
    { "name": "Sangeet Makeup", "price": 5000, "unit": "onwards" },
    { "name": "Haldi & Mehendi Makeup", "price": 5000, "unit": "onwards" },
    { "name": "Party Makeup", "price": 2000, "unit": "onwards" },
    { "name": "Birthday Glam", "price": 2000, "unit": "onwards" },
    { "name": "Airbrush Party Makeup", "price": 8000, "unit": "onwards" },
    { "name": "Pre-Bridal Package", "price": 15000, "unit": "/ package" }
  ],
  "servicesNote": "Final price depends on the look, venue and number of makeups.",
  "courses": [
    { "name": "Basic Makeup Course", "duration": "30 Days", "fee": 12000 },
    { "name": "Professional Artist Course", "duration": "60 Days", "fee": 28000 },
    { "name": "Bridal Specialist Masterclass", "duration": "21 Days", "fee": 18000 },
    { "name": "Airbrush Makeup Workshop", "duration": "7 Days", "fee": 8500 }
  ],
  "offer": {
    "active": true,
    "title": "New Year Glow Offer",
    "subtitle": "Facial & Waxing Packages",
    "validTill": "15 January",
    "limit": "First 20 women only",
    "packages": [
      {
        "price": 499,
        "badge": "",
        "items": ["Glow Cleanup / Mini Facial", "Full Arms Waxing", "Eyebrows + Upper Lip", "FREE Head Massage"]
      },
      {
        "price": 999,
        "badge": "",
        "items": ["Full Glow Facial", "Full Arms Waxing", "Full Legs Waxing", "Eyebrows + Upper Lip + Forehead", "FREE Hair Spa"]
      },
      {
        "price": 1499,
        "badge": "BEST VALUE",
        "items": ["Full Glow Facial", "D-Tan", "Full Arms Waxing", "Full Legs Waxing", "Manicure", "Hair Cut", "Eyebrows + Upper Lip + Forehead", "FREE Hair Spa"]
      }
    ]
  }
};

// Browser ke liye global, Node/PDF script ke liye export.
if (typeof window !== "undefined") window.FRIGGA_DATA = FRIGGA_DATA;
if (typeof module !== "undefined" && module.exports) module.exports = FRIGGA_DATA;
