/* =====================================================
   AARVI FOODS: CONTACT DETAILS
   Change these values and the whole website updates.
   ===================================================== */
const CONFIG = {
  // WhatsApp number: country code 91 + 10-digit mobile, digits only
  whatsapp: "919898752434",
  // Phone 1 (calls + WhatsApp)
  phoneDisplay: "+91 98987 52434",
  phoneLink: "+919898752434",
  // Phone 2 (calls + WhatsApp)
  phone2Display: "+91 79902 39640",
  phone2Link: "+917990239640",
  whatsapp2: "917990239640",
  email: "rvfoods24@gmail.com",
  instagram: "https://www.instagram.com/aarvifoods24/",
  instagramHandle: "@aarvifoods24",
  address: "Shop No. 5-6, Namo Residency, Gandhi Fatak Road, Near Dhorajiya Park, Gokulpura, Vejalpore, Navsari, Gujarat 396450",
  hoursEn: "Monday – Saturday, 9:00 AM – 6:00 PM",
  hoursGu: "સોમવાર થી શનિવાર, સવારે 9:00 થી સાંજે 6:00",
  // Your Google Maps link (used by the "Get directions" button)
  mapLink: "https://maps.app.goo.gl/zdRKVUD5kCutT2Hp6",
  // Google Maps "Embed a map" link for Aarvi Foods
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d226.7308505303498!2d72.92303002363462!3d20.927088289218606!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be0f7d3c887571f%3A0x1271e889cebc6cf1!2sAarvi%20Foods!5e1!3m2!1sen!2sin!4v1797451116472!5m2!1sen!2sin",
};

/* ---------- Fill contact details ---------- */
document.querySelectorAll("[data-fill]").forEach((el) => {
  const key = el.getAttribute("data-fill");
  if (CONFIG[key]) el.textContent = CONFIG[key];
});
document.querySelectorAll(".js-phone").forEach((a) => (a.href = "tel:" + CONFIG.phoneLink));
document.querySelectorAll(".js-phone2").forEach((a) => (a.href = "tel:" + CONFIG.phone2Link));
document.querySelectorAll(".js-maplink").forEach((a) => (a.href = CONFIG.mapLink));
document.querySelectorAll(".js-email").forEach((a) => (a.href = "mailto:" + CONFIG.email));

const waGreeting = "Hello Aarvi Foods, I would like to know more about your products.";
document.querySelectorAll(".js-whatsapp").forEach((a) => {
  a.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(waGreeting);
});

document.querySelectorAll(".js-whatsapp2").forEach((a) => {
  a.href = "https://wa.me/" + CONFIG.whatsapp2 + "?text=" + encodeURIComponent(waGreeting);
});
document.querySelectorAll(".js-instagram").forEach((a) => (a.href = CONFIG.instagram));

const map = document.getElementById("mapFrame");
if (map) map.src = CONFIG.mapEmbed;

document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Language toggle (EN / ગુજરાતી) ---------- */
const root = document.documentElement;
function setLang(lang) {
  root.setAttribute("lang", lang);
  root.dataset.lang = lang;
  try { localStorage.setItem("aarvi-lang", lang); } catch (e) {}
}
let savedLang = "en";
try { savedLang = localStorage.getItem("aarvi-lang") || "en"; } catch (e) {}
setLang(savedLang);
document.getElementById("langToggle").addEventListener("click", () => {
  setLang(root.dataset.lang === "gu" ? "en" : "gu");
});

/* ---------- Mobile menu ---------- */
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

/* ---------- Header shadow on scroll ---------- */
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Enquiry form: sends via WhatsApp or email ---------- */
const form = document.getElementById("enquiryForm");
let sendVia = "whatsapp";
form.querySelectorAll("[data-send]").forEach((btn) =>
  btn.addEventListener("click", () => (sendVia = btn.dataset.send))
);
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  const error = document.getElementById("formError");
  if (!d.name.trim() || !d.phone.trim()) {
    error.hidden = false;
    return;
  }
  error.hidden = true;
  const lines = [
    "New enquiry from the Aarvi Foods website",
    "Name: " + d.name,
    d.company ? "Company: " + d.company : "",
    "Phone: " + d.phone,
    d.city ? "City: " + d.city : "",
    "Interested in: " + d.interest,
    d.message ? "Message: " + d.message : "",
  ].filter(Boolean);
  const text = lines.join("\n");
  if (sendVia === "email") {
    window.location.href =
      "mailto:" + CONFIG.email +
      "?subject=" + encodeURIComponent("Enquiry: " + d.interest) +
      "&body=" + encodeURIComponent(text);
  } else {
    window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(text), "_blank", "noopener");
  }
});

/* ---------- Product photos: enquire buttons + filters ---------- */
document.querySelectorAll(".photo-card").forEach((card) => {
  const a = document.createElement("a");
  a.className = "enquire";
  a.target = "_blank";
  a.rel = "noopener";
  a.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" +
    encodeURIComponent("Hello Aarvi Foods, I would like details and price for: " + card.dataset.product);
  a.innerHTML = '<span class="en">Enquire</span><span class="gu">પૂછપરછ</span>';
  card.querySelector("figcaption").appendChild(a);
});
document.querySelectorAll(".filter").forEach((btn) =>
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((b) => b.classList.toggle("active", b === btn));
    const f = btn.dataset.filter;
    document.querySelectorAll(".photo-card").forEach((c) => {
      c.hidden = f !== "all" && c.dataset.cat !== f;
    });
  })
);

/* ---------- Reveal on scroll ---------- */
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".product-card, .service, .steps li, .about-grid > *, .contact-grid > *")
    .forEach((el) => { el.classList.add("reveal"); io.observe(el); });
}
