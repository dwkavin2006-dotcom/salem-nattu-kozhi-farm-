// முக்கியம்: கீழே உள்ள எண்ணை உங்கள் வணிக WhatsApp எண்ணாக மாற்றவும்.
// நாட்டுக் குறியீடு 91 உடன், + குறியீடு இல்லாமல் எழுதவும். உதா: 919876543210
const WHATSAPP_NUMBER = "91XXXXXXXXXX";

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");
menuButton.addEventListener("click", () => {
  const opened = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(opened));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll(".choose-product").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("product").value = button.dataset.product;
    document.getElementById("order").scrollIntoView({behavior:"smooth"});
  });
});

document.getElementById("orderForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const product = document.getElementById("product").value;
  const quantity = document.getElementById("quantity").value.trim();
  const area = document.getElementById("area").value.trim();
  const notes = document.getElementById("notes").value.trim();

  if (!name || !phone || !quantity || !area) {
    alert("தயவுசெய்து தேவையான விவரங்களை நிரப்பவும்.");
    return;
  }
  if (WHATSAPP_NUMBER.includes("X")) {
    alert("முதலில் app.js கோப்பில் உங்கள் வணிக WhatsApp எண்ணைச் சேர்க்க வேண்டும்.");
    return;
  }
  const message = [
    "வணக்கம், Salem Nattu Kozhi Farm.",
    "பெயர்: " + name,
    "தொடர்பு எண்: " + phone,
    "பொருள்: " + product,
    "அளவு: " + quantity,
    "ஊர்: " + area,
    "குறிப்பு: " + (notes || "இல்லை"),
    "விலை மற்றும் கிடைக்கும் அளவை உறுதி செய்யவும்."
  ].join("\\n");
  const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  window.open(url, "_blank", "noopener,noreferrer");
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(error => {
      console.warn("Service worker registration failed:", error);
    });
  });
}
