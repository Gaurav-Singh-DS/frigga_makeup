# Prices aur Offer Update Guide — Frigga Makeup Studio and Academy

Ye guide batati hai ki website ke **prices**, **New Year Offer** aur **Rate Chart PDF**
future mein kaise badle / hataye jayein. Sab kuch **ek hi file** se control hota hai:

> **`app/rate-chart-data.js`** — yahi ek file hai jahan prices aur offer likhe hain.
> Website bhi yahi se padhti hai, aur Rate Chart PDF bhi yahi se banta hai.

---

## 1. New Year Offer kab tak hai? Kya wo apne aap hat jayega?

- Offer **15 January 2027** tak hai, sirf **pehli 20 mahilaon** ke liye.
- **Nahi, offer apne aap nahi hatega.** 15 January ke baad bhi website aur PDF par
  dikhta rahega, jab tak aap use band na kar dein (neeche wala ek-line ka kaam).

### Offer hatana (band karna) — sirf 1 line

1. File kholo: `app/rate-chart-data.js`
2. Offer wale hisse mein ye line hai:

   ```js
   "active": true,
   ```

   Ise kar do:

   ```js
   "active": false,
   ```

3. PDF bhi update karo (neeche section 3 wala command chalao).
4. Website dobara deploy/publish karo (section 4).

Bas itna karne se:

- Home page se poora **New Year Glow Offer section hat jayega**,
- Menu/footer ke "New Year Offer" links bhi hat jayenge,
- Booking form se offer wala option bhi hat jayega,
- Rate Chart PDF se bhi offer wala hissa hat jayega.

Offer wapas lana ho to `"active": false` ko phir `"active": true` kar do.

---

## 2. Price badalna ho to?

1. File kholo: `app/rate-chart-data.js`
2. Jo price badalna hai, sirf uska number badlo. Example — Bridal ₹10,000 se ₹12,000:

   ```js
   { "name": "Bridal Makeup", "price": 10000, "unit": "onwards" }
   ```
   ↓
   ```js
   { "name": "Bridal Makeup", "price": 12000, "unit": "onwards" }
   ```

   - `services` mein makeup ke starting prices hain.
   - `courses` mein academy course fees hain (`fee` wala number).
   - `offer.packages` mein offer ke ₹499 / ₹999 / ₹1,499 packages aur unki
     services ki list hai — package ki price ya services yahin se badlo.
   - Studio ka naam, address, WhatsApp number bhi isi file ke `studio` hisse mein hai.

3. PDF dobara banao (section 3), phir website deploy karo (section 4).
   Website ke prices data file se apne aap aa jate hain — HTML mein haath
   lagane ki zaroorat nahi.

---

## 3. Rate Chart PDF dobara banana

PDF haath se nahi banta — code se banta hai. Data file badalne ke baad
repo ke main folder mein ye command chalao:

```bash
.venv/bin/python scripts/generate-rate-chart.py
```

Ye `app/rate-chart.pdf` ko naye prices/offer ke saath dobara bana dega
(website ka "Download Rate Chart" button yahi file deta hai).

**Pehli baar** (sirf ek baar setup, uske baad upar wala command hi kaafi hai):

```bash
python3 -m venv .venv
.venv/bin/pip install reportlab
```

---

## 4. Change website par live karna

1. Badli hui files commit karo (`app/rate-chart-data.js` aur `app/rate-chart.pdf`).
2. GitHub par push karo.
3. Vercel par redeploy karo (push karne par aksar apne aap deploy ho jata hai).

---

## 5. Naya offer lagana ho to?

`app/rate-chart-data.js` ke `offer` hisse mein:

1. `"title"` badlo (jaise `"Valentine Glow Offer"`),
2. `"validTill"` aur `"limit"` badlo,
3. `packages` mein price aur services ki list badlo,
4. `"active": true` rakho,
5. PDF dobara banao (section 3) aur deploy karo (section 4).

Note: Home page par offer section ka heading abhi "New Year Glow Offer"
likha hai — naye offer ke naam ke liye `app/index.html` mein bhi heading
badalni hogi, ya Mithu ko bol do, wo kar degi.
