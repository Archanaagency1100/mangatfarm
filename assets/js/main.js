
(function() {
  "use strict";

  /**
   * Easy selector helper function
   */
  const select = (el, all = false) => {
    el = el.trim()
    if (all) {
      return [...document.querySelectorAll(el)]
    } else {
      return document.querySelector(el)
    }
  }

  /**
   * Easy event listener function
   */
  const on = (type, el, listener, all = false) => {
    let selectEl = select(el, all)
    if (selectEl) {
      if (all) {
        selectEl.forEach(e => e.addEventListener(type, listener))
      } else {
        selectEl.addEventListener(type, listener)
      }
    }
  }

  /**
   * Easy on scroll event listener 
   */
  const onscroll = (el, listener) => {
    el.addEventListener('scroll', listener)
  }

  /**
   * Navbar links active state on scroll
   */
  let navbarlinks = select('#navbar .scrollto', true)
  const navbarlinksActive = () => {
    let position = window.scrollY + 200
    navbarlinks.forEach(navbarlink => {
      if (!navbarlink.hash) return
      let section = select(navbarlink.hash)
      if (!section) return
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        navbarlink.classList.add('active')
      } else {
        navbarlink.classList.remove('active')
      }
    })
  }
  window.addEventListener('load', navbarlinksActive)
  onscroll(document, navbarlinksActive)

  /**
   * Scrolls to an element with header offset
   */
  const scrollto = (el) => {
    let header = select('#header')
    let offset = header.offsetHeight

    if (!header.classList.contains('header-scrolled')) {
      offset -= 24
    }

    let elementPos = select(el).offsetTop
    window.scrollTo({
      top: elementPos - offset,
      behavior: 'smooth'
    })
  }

  /**
   * Toggle .header-scrolled class to #header when page is scrolled
   */
  let selectHeader = select('#header')
  if (selectHeader) {
    const headerScrolled = () => {
      if (window.scrollY > 100) {
        selectHeader.classList.add('header-scrolled')
      } else {
        selectHeader.classList.remove('header-scrolled')
      }
    }
    window.addEventListener('load', headerScrolled)
    onscroll(document, headerScrolled)
  }

  /**
   * Back to top button
   */
  let backtotop = select('.back-to-top')
  if (backtotop) {
    const toggleBacktotop = () => {
      if (window.scrollY > 100) {
        backtotop.classList.add('active')
      } else {
        backtotop.classList.remove('active')
      }
    }
    window.addEventListener('load', toggleBacktotop)
    onscroll(document, toggleBacktotop)
  }

  /**
   * Mobile nav toggle
   */
  on('click', '.mobile-nav-toggle', function(e) {
    select('#navbar').classList.toggle('navbar-mobile')
    this.classList.toggle('bi-list')
    this.classList.toggle('bi-x')
  })

  /**
   * Mobile nav dropdowns activate
   */
  on('click', '.navbar .dropdown > a', function(e) {
    if (select('#navbar').classList.contains('navbar-mobile')) {
      e.preventDefault()
      this.nextElementSibling.classList.toggle('dropdown-active')
    }
  }, true)

  /**
   * Scrool with ofset on links with a class name .scrollto
   */
  on('click', '.scrollto', function(e) {
    if (select(this.hash)) {
      e.preventDefault()

      let navbar = select('#navbar')
      if (navbar.classList.contains('navbar-mobile')) {
        navbar.classList.remove('navbar-mobile')
        let navbarToggle = select('.mobile-nav-toggle')
        navbarToggle.classList.toggle('bi-list')
        navbarToggle.classList.toggle('bi-x')
      }
      scrollto(this.hash)
    }
  }, true)

  /**
   * Scroll with ofset on page load with hash links in the url
   */
  window.addEventListener('load', () => {
    if (window.location.hash) {
      if (select(window.location.hash)) {
        scrollto(window.location.hash)
      }
    }
  });

  /**
   * Porfolio isotope and filter
   */
  window.addEventListener('load', () => {
    let portfolioContainer = select('.portfolio-container');
    if (portfolioContainer) {
      let portfolioIsotope = new Isotope(portfolioContainer, {
        itemSelector: '.portfolio-item',
        layoutMode: 'fitRows'
      });

      let portfolioFilters = select('#portfolio-flters li', true);

      on('click', '#portfolio-flters li', function(e) {
        e.preventDefault();
        portfolioFilters.forEach(function(el) {
          el.classList.remove('filter-active');
        });
        this.classList.add('filter-active');

        portfolioIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        portfolioIsotope.on('arrangeComplete', function() {
          AOS.refresh()
        });
      }, true);
    }

  });

  /**
   * Initiate portfolio lightbox 
   */
  const portfolioLightbox = GLightbox({
    selector: '.portfolio-lightbox'
  });

  /**
   * Portfolio details slider
   */
  new Swiper('.portfolio-details-slider', {
    speed: 400,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      clickable: true
    }
  });

  /**
   * Testimonials slider
   */
 
   document.addEventListener("DOMContentLoaded", function () {
    const sliderElement =
      document.querySelector(".testimonial-slider");

    if (!sliderElement || typeof Swiper === "undefined") {
      return;
    }

    const testimonialModalElement =
      document.getElementById("testimonialModal");
    const testimonialWordLimit = 32;

    sliderElement.querySelectorAll(".testimonial-card").forEach(function (card) {
      const review = card.querySelector("p");

      if (!review) return;

      const fullText = review.textContent.replace(/\s+/g, " ").trim();
      const words = fullText.split(" ");

      card.dataset.testimonialText = fullText;

      if (words.length <= testimonialWordLimit) return;

      review.textContent =
        words.slice(0, testimonialWordLimit).join(" ") + "\u2026";

      const readMoreButton = document.createElement("button");
      readMoreButton.type = "button";
      readMoreButton.className = "testimonial-read-more";
      readMoreButton.textContent = "Read more";
      readMoreButton.setAttribute("aria-label", "Read full testimonial");
      review.insertAdjacentElement("afterend", readMoreButton);
    });

    if (testimonialModalElement && typeof bootstrap !== "undefined") {
      const testimonialModal =
        bootstrap.Modal.getOrCreateInstance(testimonialModalElement);

      sliderElement.addEventListener("click", function (event) {
        const readMoreButton = event.target.closest(".testimonial-read-more");

        if (!readMoreButton) return;

        const card = readMoreButton.closest(".testimonial-card");
        const authorImage = card.querySelector(".testimonial-author img");
        const authorName = card.querySelector(".testimonial-author h3");
        const authorDate = card.querySelector(".testimonial-author span");

        testimonialModalElement.querySelector(".testimonial-modal-place").textContent =
          card.querySelector(".testimonial-place").textContent.trim();
        testimonialModalElement.querySelector(".testimonial-modal-text").textContent =
          card.dataset.testimonialText;
        testimonialModalElement.querySelector(".testimonial-modal-author h3").textContent =
          authorName.textContent.trim();
        testimonialModalElement.querySelector(".testimonial-modal-author span").textContent =
          authorDate.textContent.trim();

        const modalImage =
          testimonialModalElement.querySelector(".testimonial-modal-author img");
        modalImage.src = authorImage.src;
        modalImage.alt = authorImage.alt;

        testimonialModal.show();
      });
    }

    if (
      window.mfTestimonialSwiper &&
      typeof window.mfTestimonialSwiper.destroy === "function"
    ) {
      window.mfTestimonialSwiper.destroy(true, true);
    }

    if (
      sliderElement.swiper &&
      typeof sliderElement.swiper.destroy === "function"
    ) {
      sliderElement.swiper.destroy(true, true);
    }

    const currentElement =
      document.querySelector(".testimonial-current");

    const totalElement =
      document.querySelector(".testimonial-total");

    const totalSlides =
      sliderElement.querySelectorAll(
        ".swiper-slide:not(.swiper-slide-duplicate)"
      ).length;

    if (totalElement) {
      totalElement.textContent =
        String(totalSlides).padStart(2, "0");
    }

    window.mfTestimonialSwiper = new Swiper(sliderElement, {
      loop: true,
      speed: 5000,
      centeredSlides: false,
      grabCursor: true,
      slidesPerView: 1.15,
      slidesPerGroup: 1,
      spaceBetween: 16,
      watchSlidesProgress: true,
      observer: true,
      observeParents: true,
      loopAdditionalSlides: 8,
      allowTouchMove: true,
      freeMode: {
        enabled: true,
        momentum: false
      },

      breakpoints: {
        576: {
          slidesPerView: 2,
          spaceBetween: 16
        },
        768: {
          slidesPerView: 3,
          spaceBetween: 18
        },
        992: {
          slidesPerView: 4,
          spaceBetween: 18
        },
        1200: {
          slidesPerView: 5,
          spaceBetween: 20
        },
        1600: {
          slidesPerView: 6,
          spaceBetween: 22
        }
      },

      autoplay: {
        delay: 0,
        disableOnInteraction: false,
        pauseOnMouseEnter: false,
        waitForTransition: false
      },

      navigation: {
        nextEl: ".testimonial-next",
        prevEl: ".testimonial-prev"
      },

      pagination: {
        el: ".testimonial-pagination",
        clickable: true
      },

      keyboard: {
        enabled: true
      },

      on: {
        init: function () {
          updateCounter(this);

          setTimeout(() => {
            this.update();
            this.updateSlidesClasses();
          }, 150);
        },

        slideChange: function () {
          updateCounter(this);
        },

        slideChangeTransitionEnd: function () {
          this.update();
          this.updateSlidesClasses();
        },

        resize: function () {
          this.update();
          this.updateSlidesClasses();
        }
      }
    });

    function updateCounter(swiper) {
      if (!currentElement) return;

      currentElement.textContent =
        String(swiper.realIndex + 1).padStart(2, "0");
    }
  });


  /**
   * Animation on scroll
   */
  window.addEventListener('load', () => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
      mirror: false
    });
  });

  /**
   * Initiate Pure Counter 
   */
  new PureCounter();

})()

// -------------kanatal Glimpse js from index page ------------

 document.addEventListener("DOMContentLoaded", function () {
    const section = document.querySelector(".kanatal-reels-section");
    const container = document.querySelector(".kanatal-reels-container");
    const track = document.querySelector(".kanatal-reels-track");
    const progress = document.querySelector(".reels-progress span");
    const cards = document.querySelectorAll(".kanatal-reel-card");

    if (!section || !container || !track) return;

    let maxMove = 0;
    let sectionStart = 0;
    let sectionHeight = 0;
    let ticking = false;

    /*--------------------------------------------------------------
    # Video autoplay + mute/unmute
    --------------------------------------------------------------*/

    cards.forEach(function (card) {
      const video = card.querySelector("video");
      const soundButton = card.querySelector(".reel-sound-btn");
      const soundIcon = soundButton ? soundButton.querySelector("i") : null;

      if (!video) return;

      video.muted = true;
      video.playsInline = true;

      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              video.play().catch(function () {});
            } else {
              video.pause();
            }
          });
        },
        {
          threshold: 0.25
        }
      );

      observer.observe(card);

      if (soundButton && soundIcon) {
        soundButton.addEventListener("click", function (event) {
          event.preventDefault();
          event.stopPropagation();

          video.muted = !video.muted;

          if (video.muted) {
            soundIcon.className = "bi bi-volume-mute-fill";
            soundButton.setAttribute("aria-label", "Unmute video");
          } else {
            soundIcon.className = "bi bi-volume-up-fill";
            soundButton.setAttribute("aria-label", "Mute video");
          }

          video.play().catch(function () {});
        });
      }
    });

    /*--------------------------------------------------------------
    # Desktop/Laptop sticky scroll calculation
    --------------------------------------------------------------*/

    function isDesktopMode() {
      return window.innerWidth > 991;
    }

    function calculateScrollValues() {
      if (!isDesktopMode()) {
        section.style.height = "";
        track.style.transform = "translate3d(0, 0, 0)";
        updateNativeProgress();
        return;
      }

      const viewportWidth = container.clientWidth;
      const trackWidth = track.scrollWidth;

      maxMove = Math.max(0, trackWidth - viewportWidth);

      /*
        Extra scroll height = horizontal distance.
        This makes normal vertical scroll move the cards horizontally.
      */
      const scrollBuffer =
        window.innerWidth <= 1440 ? 80 : 180;

      sectionHeight =
        window.innerHeight + maxMove + scrollBuffer;
      section.style.height = sectionHeight + "px";

      sectionStart =
        section.getBoundingClientRect().top + window.scrollY;

      updateStickyScroll();
    }

    function updateStickyScroll() {
      if (!isDesktopMode()) return;

      const scrollY = window.scrollY;
      const rawProgress =
        (scrollY - sectionStart) /
        (sectionHeight - window.innerHeight);

      const clampedProgress =
        Math.min(Math.max(rawProgress, 0), 1);

      const moveX = maxMove * clampedProgress;

      track.style.transform =
        "translate3d(" + -moveX + "px, 0, 0)";

      if (progress) {
        progress.style.width =
          clampedProgress * 100 + "%";
      }
    }

    function requestUpdate() {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(function () {
        updateStickyScroll();
        ticking = false;
      });
    }

    /*--------------------------------------------------------------
    # Tablet/Mobile native scroll progress
    --------------------------------------------------------------*/

    function updateNativeProgress() {
      if (!progress || isDesktopMode()) return;

      const maxScroll = track.scrollWidth - track.clientWidth;

      const percent =
        maxScroll > 0
          ? (track.scrollLeft / maxScroll) * 100
          : 0;

      progress.style.width = percent + "%";
    }

    track.addEventListener(
      "scroll",
      updateNativeProgress,
      {
        passive: true
      }
    );

    /*--------------------------------------------------------------
    # Events
    --------------------------------------------------------------*/

    window.addEventListener(
      "scroll",
      requestUpdate,
      {
        passive: true
      }
    );

    window.addEventListener(
      "resize",
      function () {
        setTimeout(calculateScrollValues, 150);
      }
    );

    window.addEventListener(
      "load",
      function () {
        setTimeout(calculateScrollValues, 250);
      }
    );

    calculateScrollValues();
  });
  // ------herosection----
  
  document.addEventListener("DOMContentLoaded", function () {
    const hero = document.querySelector(".kanatal-main-hero");
    const video = document.querySelector(".kanatal-hero-video");

    if (!hero || !video) return;

    function showVideo() {
      hero.classList.add("video-ready");
    }

    function keepFallbackImage() {
      hero.classList.remove("video-ready");
    }

    video.addEventListener("canplay", function () {
      showVideo();
    });

    video.addEventListener("loadeddata", function () {
      showVideo();
    });

    video.addEventListener("error", function () {
      keepFallbackImage();
    });

    video.play().catch(function () {
      keepFallbackImage();
    });
  });

  document.addEventListener("DOMContentLoaded", function () {
    const carousel = document.querySelector(".hero-stay-carousel");

    if (!carousel) return;

    const cards = Array.from(carousel.querySelectorAll("[data-stay-card]"));
    const controls = Array.from(carousel.querySelectorAll("[data-stay-slide]"));

    if (!cards.length) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let activeIndex = 0;
    let autoplayTimer = null;

    function showCard(nextIndex) {
      activeIndex = (nextIndex + cards.length) % cards.length;

      cards.forEach(function (card, index) {
        const isActive = index === activeIndex;
        const link = card.querySelector("a");

        card.classList.toggle("active", isActive);
        card.setAttribute("aria-hidden", String(!isActive));
        if (link) link.tabIndex = isActive ? 0 : -1;
      });

      controls.forEach(function (control, index) {
        const isActive = index === activeIndex;
        control.classList.toggle("active", isActive);
        control.setAttribute("aria-current", String(isActive));
      });
    }

    function stopAutoplay() {
      if (!autoplayTimer) return;
      window.clearInterval(autoplayTimer);
      autoplayTimer = null;
    }

    function startAutoplay() {
      if (reduceMotion || cards.length < 2 || autoplayTimer) return;

      autoplayTimer = window.setInterval(function () {
        showCard(activeIndex + 1);
      }, 5000);
    }

    controls.forEach(function (control) {
      control.addEventListener("click", function () {
        showCard(Number(this.dataset.staySlide));
        stopAutoplay();
        startAutoplay();
      });
    });

    carousel.addEventListener("mouseenter", stopAutoplay);
    carousel.addEventListener("mouseleave", startAutoplay);
    carousel.addEventListener("focusin", stopAutoplay);
    carousel.addEventListener("focusout", function (event) {
      if (!carousel.contains(event.relatedTarget)) startAutoplay();
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stopAutoplay();
      } else {
        startAutoplay();
      }
    });

    showCard(0);
    startAutoplay();
  });
