document.addEventListener("DOMContentLoaded", () => {
  if (!document.querySelector('link[href="assets/css/mobile.css"]')) {
    const mobileStyles = document.createElement("link");
    mobileStyles.rel = "stylesheet";
    mobileStyles.href = "assets/css/mobile.css";
    document.head.appendChild(mobileStyles);
  }

  const placeholder = document.getElementById("navbar-placeholder");

  if (!placeholder) return;

  placeholder.innerHTML = `
    <header id="header" class="site-header">
      <div class="nav-shell">

        <!-- Logo -->
        <a
          href="index.html"
          class="brand-logo"
          aria-label="Mangat Farms home"
        >
          <img
            src="assets/img/logo.png"
            alt="Mangat Farms"
          >
        </a>

        <!-- Desktop Navigation -->
        <nav
          class="desktop-nav"
          aria-label="Main navigation"
        >
          <ul>

            <li>
              <a
                href="index.html"
                data-page="index"
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="about.html"
                data-page="about"
              >
                About Us
              </a>
            </li>

            <!-- Destinations Dropdown -->
            <li class="nav-dropdown">

              <button
                type="button"
                class="nav-dropdown-toggle"
              >
                Destinations

                <i class="bi bi-chevron-down"></i>
              </button>

              <div class="nav-dropdown-menu destination-menu">

                <a href="kanatal.html" data-page="kanatal">

                  <span class="dropdown-icon">
                    <i class="bi bi-mountains"></i>
                  </span>

                  <span>
                    <strong>Kanatal</strong>
                    <small>Mountain retreat</small>
                  </span>

                </a>

                <a href="meerut.html" data-page="meerut">

                  <span class="dropdown-icon orange">
                    <i class="bi bi-tree"></i>
                  </span>

                  <span>
                    <strong>Meerut</strong>
                    <small>Countryside farm stay</small>
                  </span>

                </a>

              </div>
            </li>

            <!-- Gallery Dropdown -->
            <li class="nav-dropdown">

              <button
                type="button"
                class="nav-dropdown-toggle"
              >
                Gallery

                <i class="bi bi-chevron-down"></i>
              </button>

              <div class="nav-dropdown-menu">

                <a
                  href="gallery.html"
                  data-page="gallery"
                >

                  <span class="dropdown-icon">
                    <i class="bi bi-images"></i>
                  </span>

                  <span>
                    <strong>Photo Gallery</strong>
                    <small>Explore our spaces</small>
                  </span>

                </a>

                <a
                  href="video-gallery.html"
                  data-page="video-gallery"
                >

                  <span class="dropdown-icon orange">
                    <i class="bi bi-play-btn"></i>
                  </span>

                  <span>
                    <strong>Video Gallery</strong>
                    <small>Watch the experience</small>
                  </span>

                </a>

              </div>
            </li>

            <li>
              <a
                href="news.html"
                data-page="news"
              >
                News
              </a>
            </li>

            <li>
              <a
                href="contact.html"
                data-page="contact"
              >
                Contact
              </a>
            </li>

          </ul>
        </nav>

        <!-- Desktop Actions -->
        <div class="nav-actions">

          <!-- Social Media -->
          <div class="nav-socials">

            <a
              href="https://www.facebook.com/Mangat-Farms-Meerut-184463172205531/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <i class="bi bi-facebook"></i>
            </a>

            <a
              href="https://www.instagram.com/mangatfarms"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <i class="bi bi-instagram"></i>
            </a>

          </div>

          <!-- Booking Dropdown -->
          <div class="booking-menu">

            <button
              type="button"
              class="book-toggle"
              aria-expanded="false"
              aria-controls="booking-dropdown"
            >
              Book Your Stay

              <i class="bi bi-chevron-down"></i>
            </button>

            <div
              id="booking-dropdown"
              class="booking-dropdown"
              aria-hidden="true"
            >

              <div class="booking-heading">
                <span>Choose your escape</span>

                <strong>
                  Where would you like to stay?
                </strong>
              </div>

              <!-- Kanatal Booking -->
              <a
                href="https://asiatech.in/booking_engine/index3?token=MTAxNzc="
                target="_blank"
                rel="noopener noreferrer"
                class="booking-card booking-card-kanatal"
              >

                <div>
                  <span>Mountain Retreat</span>
                  <strong>Kanatal</strong>
                  <small>Uttarakhand</small>
                </div>

                <i class="bi bi-arrow-up-right"></i>

              </a>

              <!-- Meerut Booking -->
              <a
                href="https://www.airbnb.co.in/rooms/622867856375178178?viralityEntryPoint=1&s=76"
                target="_blank"
                rel="noopener noreferrer"
                class="booking-card booking-card-meerut"
              >

                <div>
                  <span>Farm Retreat</span>
                  <strong>Meerut</strong>
                  <small>Uttar Pradesh</small>
                </div>

                <i class="bi bi-arrow-up-right"></i>

              </a>

              <a
                href="tel:+918410040300"
                class="booking-help"
              >
                <i class="bi bi-telephone"></i>

                Need help? Call +91 84100 40300
              </a>

            </div>
          </div>

        </div>

        <!-- Mobile Toggle -->
        <button
          type="button"
          class="mobile-menu-toggle"
          aria-label="Open menu"
          aria-expanded="false"
        >
          <i class="bi bi-list"></i>
        </button>

      </div>
    </header>

    <!-- Mobile Backdrop -->
    <div class="mobile-menu-backdrop"></div>

    <!-- Mobile Drawer -->
    <aside
      class="mobile-drawer"
      aria-hidden="true"
    >

      <!-- Mobile Scenic Header -->
      <div class="mobile-drawer-hero">

        <div class="mobile-drawer-overlay"></div>

        <div class="mobile-drawer-top">

          <a
            href="index.html"
            class="mobile-logo"
          >
            <img
              src="assets/img/logo.png"
              alt="Mangat Farms"
            >
          </a>

          <button
            type="button"
            class="mobile-close"
            aria-label="Close menu"
          >
            <i class="bi bi-x-lg"></i>
          </button>

        </div>

        <div class="mobile-drawer-title">
          <span>Meerut · Kanatal</span>

          <strong>
            Stay close to nature
          </strong>
        </div>

      </div>

      <!-- Mobile Body -->
      <div class="mobile-drawer-body">

        <nav
          class="mobile-nav"
          aria-label="Mobile navigation"
        >

          <a
            href="index.html"
            data-page="index"
          >
            <span>
              <i class="bi bi-house"></i>
              Home
            </span>

            <i class="bi bi-chevron-right"></i>
          </a>

          <a
            href="about.html"
            data-page="about"
          >
            <span>
              <i class="bi bi-info-circle"></i>
              About Us
            </span>

            <i class="bi bi-chevron-right"></i>
          </a>

          <!-- Mobile Destinations -->
          <div class="mobile-nav-dropdown">

            <button
              type="button"
              class="mobile-dropdown-toggle"
            >
              <span>
                <i class="bi bi-geo-alt"></i>
                Destinations
              </span>

              <i class="bi bi-chevron-down"></i>
            </button>

            <div class="mobile-submenu">
              <a href="kanatal.html" data-page="kanatal">
                Kanatal
              </a>

              <a href="meerut.html" data-page="meerut">
                Meerut
              </a>
            </div>

          </div>

          <!-- Mobile Gallery -->
          <div class="mobile-nav-dropdown">

            <button
              type="button"
              class="mobile-dropdown-toggle"
            >
              <span>
                <i class="bi bi-images"></i>
                Gallery
              </span>

              <i class="bi bi-chevron-down"></i>
            </button>

            <div class="mobile-submenu">
              <a href="gallery.html">
                Photo Gallery
              </a>

              <a href="video-gallery.html">
                Video Gallery
              </a>
            </div>

          </div>

          <a
            href="news.html"
            data-page="news"
          >
            <span>
              <i class="bi bi-newspaper"></i>
              News
            </span>

            <i class="bi bi-chevron-right"></i>
          </a>

          <a
            href="contact.html"
            data-page="contact"
          >
            <span>
              <i class="bi bi-envelope"></i>
              Contact
            </span>

            <i class="bi bi-chevron-right"></i>
          </a>

        </nav>

        <!-- Mobile Booking Cards -->
        <div class="mobile-booking">

          <span class="mobile-booking-label">
            Book your stay
          </span>

          <a
            href="https://asiatech.in/booking_engine/index3?token=MTAxNzc="
            target="_blank"
            rel="noopener noreferrer"
            class="mobile-stay-card mobile-kanatal"
          >

            <div>
              <small>Mountain retreat</small>
              <strong>Kanatal</strong>
            </div>

            <i class="bi bi-arrow-up-right"></i>

          </a>

          <a
            href="https://www.airbnb.co.in/rooms/622867856375178178?viralityEntryPoint=1&s=76"
            target="_blank"
            rel="noopener noreferrer"
            class="mobile-stay-card mobile-meerut"
          >

            <div>
              <small>Farm retreat</small>
              <strong>Meerut</strong>
            </div>

            <i class="bi bi-arrow-up-right"></i>

          </a>

        </div>

        <!-- Mobile Footer -->
        <div class="mobile-drawer-footer">

          <a href="tel:+918410040300">
            <i class="bi bi-telephone"></i>
            +91 84100 40300
          </a>

          <div>

            <a
              href="https://www.facebook.com/Mangat-Farms-Meerut-184463172205531/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <i class="bi bi-facebook"></i>
            </a>

            <a
              href="https://www.instagram.com/mangatfarms"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <i class="bi bi-instagram"></i>
            </a>

          </div>

        </div>

      </div>

    </aside>
  `;

  initialiseNavbar();
});


function initialiseNavbar() {
  const header =
    document.getElementById("header");

  const bookingMenu =
    document.querySelector(".booking-menu");

  const bookingToggle =
    document.querySelector(".book-toggle");

  const bookingDropdown =
    document.querySelector(".booking-dropdown");

  const mobileDrawer =
    document.querySelector(".mobile-drawer");

  const mobileBackdrop =
    document.querySelector(".mobile-menu-backdrop");

  const mobileToggle =
    document.querySelector(".mobile-menu-toggle");

  const mobileClose =
    document.querySelector(".mobile-close");

  const currentFile =
    window.location.pathname
      .split("/")
      .pop()
      .replace(".html", "") || "index";


  /*--------------------------------------------------------------
  # Active Page
  --------------------------------------------------------------*/

  function setActivePage() {
    document
      .querySelectorAll("[data-page]")
      .forEach((link) => {
        const page = link.dataset.page;

        link.classList.toggle(
          "active",
          page === currentFile
        );
      });
  }


  /*--------------------------------------------------------------
  # Header Scroll
  --------------------------------------------------------------*/

  function updateHeader() {
    if (!header) return;

    header.classList.toggle(
      "header-scrolled",
      window.scrollY > 35
    );
  }


  /*--------------------------------------------------------------
  # Booking Dropdown
  --------------------------------------------------------------*/

  function openBooking() {
    if (
      !bookingMenu ||
      !bookingToggle ||
      !bookingDropdown
    ) {
      return;
    }

    bookingMenu.classList.add("open");

    bookingToggle.setAttribute(
      "aria-expanded",
      "true"
    );

    bookingDropdown.setAttribute(
      "aria-hidden",
      "false"
    );
  }


  function closeBooking() {
    if (
      !bookingMenu ||
      !bookingToggle ||
      !bookingDropdown
    ) {
      return;
    }

    bookingMenu.classList.remove("open");

    bookingToggle.setAttribute(
      "aria-expanded",
      "false"
    );

    bookingDropdown.setAttribute(
      "aria-hidden",
      "true"
    );
  }


  /*--------------------------------------------------------------
  # Mobile Menu
  --------------------------------------------------------------*/

  function openMobileMenu() {
    if (
      !mobileDrawer ||
      !mobileBackdrop ||
      !mobileToggle
    ) {
      return;
    }

    closeBooking();

    mobileDrawer.classList.add("open");
    mobileBackdrop.classList.add("active");
    document.body.classList.add("mobile-menu-open");

    mobileDrawer.setAttribute(
      "aria-hidden",
      "false"
    );

    mobileToggle.setAttribute(
      "aria-expanded",
      "true"
    );
  }


  function closeMobileMenu() {
    if (
      !mobileDrawer ||
      !mobileBackdrop ||
      !mobileToggle
    ) {
      return;
    }

    mobileDrawer.classList.remove("open");
    mobileBackdrop.classList.remove("active");
    document.body.classList.remove("mobile-menu-open");

    mobileDrawer.setAttribute(
      "aria-hidden",
      "true"
    );

    mobileToggle.setAttribute(
      "aria-expanded",
      "false"
    );

    document
      .querySelectorAll(".mobile-nav-dropdown.open")
      .forEach((item) => {
        item.classList.remove("open");
      });
  }


  /*--------------------------------------------------------------
  # Booking Button Event
  --------------------------------------------------------------*/

  if (bookingToggle) {
    bookingToggle.addEventListener(
      "click",
      (event) => {
        event.stopPropagation();

        if (bookingMenu?.classList.contains("open")) {
          closeBooking();
        } else {
          openBooking();
        }
      }
    );
  }


  if (bookingMenu) {
    bookingMenu.addEventListener(
      "click",
      (event) => {
        event.stopPropagation();
      }
    );
  }


  /*--------------------------------------------------------------
  # Mobile Toggle Events
  --------------------------------------------------------------*/

  if (mobileToggle) {
    mobileToggle.addEventListener(
      "click",
      openMobileMenu
    );
  }


  if (mobileClose) {
    mobileClose.addEventListener(
      "click",
      closeMobileMenu
    );
  }


  if (mobileBackdrop) {
    mobileBackdrop.addEventListener(
      "click",
      closeMobileMenu
    );
  }


  /*--------------------------------------------------------------
  # Mobile Dropdowns
  --------------------------------------------------------------*/

  document
    .querySelectorAll(".mobile-dropdown-toggle")
    .forEach((toggle) => {
      toggle.addEventListener("click", () => {
        const parent =
          toggle.closest(".mobile-nav-dropdown");

        document
          .querySelectorAll(
            ".mobile-nav-dropdown.open"
          )
          .forEach((item) => {
            if (item !== parent) {
              item.classList.remove("open");
            }
          });

        if (parent) {
          parent.classList.toggle("open");
        }
      });
    });


  /*--------------------------------------------------------------
  # Smooth Scroll
  --------------------------------------------------------------*/

  document
    .querySelectorAll('a[href*="#"]')
    .forEach((link) => {
      link.addEventListener("click", (event) => {
        const href =
          link.getAttribute("href");

        if (!href) return;

        const url =
          new URL(href, window.location.href);

        const target =
          url.hash
            ? document.querySelector(url.hash)
            : null;

        if (
          url.pathname === window.location.pathname &&
          url.hash &&
          target
        ) {
          event.preventDefault();

          closeMobileMenu();
          closeBooking();

          const targetTop =
            target.getBoundingClientRect().top +
            window.scrollY -
            90;

          window.scrollTo({
            top: targetTop,
            behavior: "smooth"
          });
        }
      });
    });


  /*--------------------------------------------------------------
  # Outside Click
  --------------------------------------------------------------*/

  document.addEventListener(
    "click",
    closeBooking
  );


  /*--------------------------------------------------------------
  # Escape Key
  --------------------------------------------------------------*/

  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape") {
        closeBooking();
        closeMobileMenu();
      }
    }
  );


  /*--------------------------------------------------------------
  # Header Scroll Listener
  --------------------------------------------------------------*/

  window.addEventListener(
    "scroll",
    updateHeader,
    {
      passive: true
    }
  );


  /*--------------------------------------------------------------
  # Reset Mobile Menu on Desktop
  --------------------------------------------------------------*/

  window.addEventListener(
    "resize",
    () => {
      if (window.innerWidth > 991) {
        closeMobileMenu();
      }
    }
  );


  /*--------------------------------------------------------------
  # Initial Setup
  --------------------------------------------------------------*/

  setActivePage();
  updateHeader();
}
