// ============================================
//  script.js — Frigga Makeup Studio and Academy
//  Static site: bookings go to WhatsApp 8840997965.
//  No backend / AI feature.
// ============================================

// ── CUSTOM CURSOR ──
const cursor     = document.getElementById("cursor");
const cursorRing = document.getElementById("cursorRing");

document.addEventListener("mousemove", e => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top  = e.clientY + "px";
  setTimeout(() => {
    cursorRing.style.left = e.clientX + "px";
    cursorRing.style.top  = e.clientY + "px";
  }, 80);
});

document.querySelectorAll("button, a, .service-card, .course-card, .gallery-item").forEach(el => {
  el.addEventListener("mouseenter", () => { cursor.style.transform = "translate(-50%,-50%) scale(2)"; });
  el.addEventListener("mouseleave", () => { cursor.style.transform = "translate(-50%,-50%) scale(1)"; });
});

// ── NAV SCROLL ──
window.addEventListener("scroll", () => {
  document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 80);
});

// ── SCROLL REVEAL ──
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
}, { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// ── HELPERS ──
function goToSection(selector) {
  const el = document.querySelector(selector);
  if (!el) return;

  const offset = 90;
  const top = window.pageYOffset + el.getBoundingClientRect().top - offset;

  window.scrollTo({
    top,
    behavior: "smooth"
  });
}

function scrollToSection(selector) {
  goToSection(selector);
}

function bindScrollButtons() {
  document.querySelectorAll('[data-scroll-target]').forEach(btn => {
    btn.addEventListener('click', () => {
      goToSection(btn.getAttribute('data-scroll-target'));
    });
  });
}

document.addEventListener('DOMContentLoaded', bindScrollButtons);

function showToast(msg, dur = 3500) {
  const t = document.getElementById("toast");
  t.innerHTML = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), dur);
}

function closeModal() {
  document.getElementById("modal").classList.remove("open");
}

document.getElementById("modal").addEventListener("click", e => {
  if (e.target === document.getElementById("modal")) closeModal();
});

// ── BOOKING ──
function openBookingModal() { scrollToSection("#booking"); }

function bookService(name) {
  document.getElementById("bService").value = name;
  scrollToSection("#booking");
  showToast(`✦ <strong>${name}</strong> selected — fill the form to confirm!`);
}

function isValidPhone(phone) {
  const normalized = phone.replace(/\D/g, "");
  return normalized.length === 10;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function submitBooking() {
  const name  = document.getElementById("bName").value.trim();
  const phone = document.getElementById("bPhone").value.trim();
  const email = document.getElementById("bEmail") ? document.getElementById("bEmail").value.trim() : "";
  const service = document.getElementById("bService").value;
  const date = document.getElementById("bDate") ? document.getElementById("bDate").value : "";
  const time = document.getElementById("bTime") ? document.getElementById("bTime").value : "";
  const notes = document.getElementById("bNotes") ? document.getElementById("bNotes").value.trim() : "";

  if (!name) {
    showToast("⚠️ Please enter your name.");
    return;
  }

  if (!isValidPhone(phone)) {
    showToast("⚠️ Please enter a valid 10-digit mobile number.");
    return;
  }

  if (email && !isValidEmail(email)) {
    showToast("⚠️ Please enter a valid email address.");
    return;
  }

  // Static site: send the booking to the studio on WhatsApp.
  const lines = [
    "Namaste, mujhe makeup booking karni hai.",
    "Name: " + name,
    "Phone: " + phone,
    email ? "Email: " + email : "",
    "Service: " + service,
    date ? "Date: " + date : "",
    time ? "Time: " + time : "",
    notes ? "Notes: " + notes : ""
  ].filter(Boolean).join("\n");
  window.open("https://wa.me/918840997965?text=" + encodeURIComponent(lines), "_blank");
  showToast(`🎉 Thank you <strong>${name}</strong>! Your booking details opened in WhatsApp — please press send to confirm.`, 5000);
}

function enrollCourse(name, fee) {
  document.getElementById("bService").value = "Academy Enrollment";
  document.getElementById("bNotes").value   = "Course: " + name;
  scrollToSection("#booking");
  showToast(`📚 Enrolling for <strong>${name}</strong> (₹${fee}) — complete the form below!`);
}

// ── GALLERY FILTER ──
function filterGallery(cat, btn) {
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  document.querySelectorAll(".gallery-item").forEach(item => {
    const show = cat === "all" || item.dataset.cat === cat;
    item.style.opacity   = show ? "1"    : "0.3";
    item.style.transform = show ? ""     : "scale(0.97)";
    item.style.transition = "all 0.3s";
  });
}

// ── Init: set minimum booking date to today ──
(function initDate() {
  const dateInput = document.getElementById("bDate");
  if (dateInput) {
    dateInput.setAttribute("min", new Date().toISOString().split("T")[0]);
  }
})();

// ── PRICES & OFFER: ek hi data file se (rate-chart-data.js) ──
// Price badalna ho to rate-chart-data.js mein number badlo —
// website yahan se apne aap update hogi, PDF ke liye
// scripts/generate-rate-chart.py chalao. Guide: OFFER-UPDATE-GUIDE.md
(function applyRateData() {
  const data = window.FRIGGA_DATA;
  if (!data) return; // data file na mile to HTML ke likhe prices hi rahenge
  const inr = n => "₹" + Number(n).toLocaleString("en-IN");

  document.querySelectorAll("[data-service]").forEach(el => {
    const svc = data.services.find(s => s.name === el.dataset.service);
    if (svc) el.innerHTML = inr(svc.price) + " <span>/ " + svc.unit.replace(/^\//, "").trim() + "</span>";
  });

  document.querySelectorAll("[data-course]").forEach(el => {
    const course = data.courses.find(c => c.name === el.dataset.course);
    if (course) el.textContent = inr(course.fee);
  });

  const offer = data.offer || {};
  if (!offer.active) {
    // Offer band: section, uske links aur booking option hata do
    const section = document.getElementById("offer");
    if (section) section.remove();
    document.querySelectorAll('a[href="#offer"]').forEach(a => {
      const li = a.closest("li");
      (li || a).remove();
    });
    document.querySelectorAll("#bService option").forEach(opt => {
      if (opt.textContent.trim() === offer.title) opt.remove();
    });
    return;
  }

  const till = document.querySelector("[data-offer-till]");
  if (till) till.textContent = offer.validTill;
  const limit = document.querySelector("[data-offer-limit]");
  if (limit) limit.textContent = offer.limit.toLowerCase();

  offer.packages.forEach((pkg, i) => {
    const priceEl = document.querySelector(`[data-offer-price="${i}"]`);
    if (priceEl) priceEl.textContent = inr(pkg.price);
    const listEl = document.querySelector(`[data-offer-items="${i}"]`);
    if (listEl) {
      listEl.innerHTML = pkg.items
        .map(item => item.startsWith("FREE") ? `<li><strong>${item}</strong></li>` : `<li>${item}</li>`)
        .join("");
    }
    const btn = document.querySelector(`[data-offer-btn="${i}"]`);
    if (btn) {
      const msg = `Namaste, mujhe ${offer.title} ka ${inr(pkg.price)} package book karna hai.`;
      btn.href = "https://wa.me/91" + data.studio.whatsapp + "?text=" + encodeURIComponent(msg);
    }
  });
})();
