document.addEventListener("DOMContentLoaded", function () {
  let footerPlaceholder = document.getElementById("footer-placeholder");

  if (!footerPlaceholder) {
    footerPlaceholder = document.createElement("div");
    footerPlaceholder.id = "footer-placeholder";
    document.body.appendChild(footerPlaceholder);
  }

  if (footerPlaceholder.dataset.footerLoaded === "true") return;

  const currentYear = new Date().getFullYear();

  footerPlaceholder.innerHTML = `
    <footer id="footer" class="mf-footer">
      <div class="container">
        <div class="mf-footer-grid">
          <div class="mf-footer-brand">
            <a href="index.html" class="mf-footer-logo">
              <img src="assets/img/logo.png" alt="Mangat Farms">
            </a>
            <p>
              Peaceful farm stays in Meerut and Kanatal, surrounded by nature
              and warm hospitality.
            </p>
          </div>

          <nav class="mf-footer-column" aria-label="Footer navigation">
            <h2>Explore</h2>
            <a href="index.html">Home</a>
            <a href="about.html">About Us</a>
            <a href="gallery.html">Gallery</a>
            <a href="contact.html">Contact</a>
          </nav>

          <div class="mf-footer-column">
            <h2>Book a Stay</h2>
            <a href="https://asiatech.in/booking_engine/index3?token=MTAxNzc="
              target="_blank" rel="noopener noreferrer">Kanatal</a>
            <a href="https://www.airbnb.co.in/rooms/622867856375178178?viralityEntryPoint=1&s=76"
              target="_blank" rel="noopener noreferrer">Meerut</a>
          </div>

          <div class="mf-footer-column mf-footer-contact">
            <h2>Contact</h2>
            <a href="tel:+918410040300">
              <i class="bi bi-telephone"></i>
              +91 84100 40300
            </a>
            <a href="mailto:leojairan@gmail.com">
              <i class="bi bi-envelope"></i>
              leojairan@gmail.com
            </a>
            <p>
              <i class="bi bi-geo-alt"></i>
              Meerut, Uttar Pradesh · Kanatal, Uttarakhand
            </p>
          </div>
        </div>

        <div class="mf-footer-bottom">
          <p>&copy; ${currentYear} Mangat Farms. All rights reserved.</p>

          <div class="mf-footer-socials">
            <a href="https://www.facebook.com/Mangat-Farms-Meerut-184463172205531/"
              target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <i class="bi bi-facebook"></i>
            </a>
            <a href="https://www.instagram.com/mangatfarms"
              target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i class="bi bi-instagram"></i>
            </a>
            <a href="https://wa.me/918410040300"
              target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <i class="bi bi-whatsapp"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  `;

  footerPlaceholder.dataset.footerLoaded = "true";
});
