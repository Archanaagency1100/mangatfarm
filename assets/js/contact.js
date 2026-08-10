document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");

  if (form) {
    const loading = form.querySelector(".loading");
    const errorMessage = form.querySelector(".error-message");
    const sentMessage = form.querySelector(".sent-message");
    const submitButton = form.querySelector('button[type="submit"]');

    form.addEventListener("submit", async function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      loading.style.display = "block";
      errorMessage.style.display = "none";
      sentMessage.style.display = "none";
      submitButton.disabled = true;

      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form)
        });

        if (!response.ok) throw new Error("Unable to send your message.");

        const result = await response.json();

        if (!result.status || result.status === "Please try again") {
          throw new Error("Please check your details and try again.");
        }

        sentMessage.textContent = "Your message has been sent. Thank you!";
        sentMessage.style.display = "block";
        form.reset();
      } catch (error) {
        errorMessage.textContent =
          error.message || "Something went wrong. Please try again or call us.";
        errorMessage.style.display = "block";
      } finally {
        loading.style.display = "none";
        submitButton.disabled = false;
      }
    });
  }

  const locationButtons = Array.from(
    document.querySelectorAll("[data-contact-location]")
  );
  const locationMap = document.getElementById("mf-contact-map");
  const locationPanel = document.getElementById("mf-contact-map-panel");
  const locationKicker = document.getElementById("mf-contact-map-kicker");
  const locationTitle = document.getElementById("mf-contact-map-title");
  const locationAddress = document.getElementById("mf-contact-map-address");
  const directionsLink = document.getElementById("mf-contact-directions");

  if (
    !locationButtons.length ||
    !locationMap ||
    !locationKicker ||
    !locationTitle ||
    !locationAddress ||
    !directionsLink
  ) {
    return;
  }

  const locations = {
    kanatal: {
      kicker: "Mountain orchard stay",
      title: "Kanatal, Uttarakhand",
      address: "Mangat Farm Apple Orchard, Chamba–Mussoorie Road, Kanatal",
      mapTitle: "Google Map showing Mangat Farms, Kanatal",
      mapUrl:
        "https://www.google.com/maps?q=Mangat%20Farm%20Apple%20Orchard%2C%20Chamba-Mussoorie%20Road%2C%20Kanatal&output=embed",
      directionsUrl:
        "https://www.google.com/maps/search/?api=1&query=Mangat%20Farm%20Apple%20Orchard%2C%20Chamba-Mussoorie%20Road%2C%20Kanatal"
    },
    meerut: {
      kicker: "Countryside farm stay",
      title: "Meerut, Uttar Pradesh",
      address:
        "Behind Jawharnagar, Rotha Road, Meerut City, Uttar Pradesh, India 250001",
      mapTitle: "Google Map showing Mangat Farms, Meerut",
      mapUrl:
        "https://www.google.com/maps?q=Behind%20Jawharnagar%2C%20Rotha%20Road%2C%20Meerut%20City%2C%20Uttar%20Pradesh%20250001%2C%20India&output=embed",
      directionsUrl:
        "https://www.google.com/maps/search/?api=1&query=Behind%20Jawharnagar%2C%20Rotha%20Road%2C%20Meerut%20City%2C%20Uttar%20Pradesh%20250001%2C%20India"
    }
  };

  function updateLocation(locationKey) {
    const location = locations[locationKey];

    if (!location) return;

    locationKicker.textContent = location.kicker;
    locationTitle.textContent = location.title;
    locationAddress.textContent = location.address;
    locationMap.title = location.mapTitle;
    locationMap.src = location.mapUrl;
    directionsLink.href = location.directionsUrl;

    if (locationPanel) {
      locationPanel.setAttribute("aria-label", location.title + " location map");
    }

    locationButtons.forEach(function (button) {
      const isActive = button.dataset.contactLocation === locationKey;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-selected", String(isActive));
    });
  }

  locationButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      updateLocation(this.dataset.contactLocation);
    });
  });
});
