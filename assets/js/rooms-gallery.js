document.addEventListener("DOMContentLoaded", function () {
  const photoModal = document.querySelector("#room-photo-modal");
  const modalImage = photoModal && photoModal.querySelector("[data-room-modal-image]");
  const modalTitle = photoModal && photoModal.querySelector("[data-room-modal-title]");
  const modalCount = photoModal && photoModal.querySelector("[data-room-modal-count]");
  const modalThumbnails = photoModal && photoModal.querySelector("[data-room-modal-thumbs]");
  const modalClose = photoModal && photoModal.querySelector("[data-room-modal-close]");
  const modalPrevious = photoModal && photoModal.querySelector("[data-room-modal-previous]");
  const modalNext = photoModal && photoModal.querySelector("[data-room-modal-next]");

  let activeGallery = null;
  let activePhotos = [];
  let activePhotoIndex = 0;
  let previousFocus = null;

  function getThumbnailButtons(gallery) {
    return Array.from(gallery.querySelectorAll("[data-room-image]"));
  }

  function setCardPhoto(gallery, index) {
    const mainImage = gallery.querySelector(".room-gallery-main");
    const thumbnails = getThumbnailButtons(gallery);
    const thumbnail = thumbnails[index];

    if (!mainImage || !thumbnail || !thumbnail.dataset.roomImage) return;

    mainImage.src = thumbnail.dataset.roomImage;
    mainImage.alt = thumbnail.dataset.roomAlt || "Room photo";

    thumbnails.forEach(function (button, buttonIndex) {
      const isActive = buttonIndex === index;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  function getCurrentPhotoIndex(gallery) {
    const currentIndex = getThumbnailButtons(gallery).findIndex(function (button) {
      return button.classList.contains("active");
    });

    return currentIndex >= 0 ? currentIndex : 0;
  }

  function getGalleryPhotos(gallery) {
    return getThumbnailButtons(gallery).map(function (button, index) {
      const thumbnailImage = button.querySelector("img");

      return {
        alt: button.dataset.roomAlt || "Room photo " + (index + 1),
        source: button.dataset.roomImage,
        thumbnail: thumbnailImage ? (thumbnailImage.currentSrc || thumbnailImage.src) : button.dataset.roomImage
      };
    }).filter(function (photo) {
      return Boolean(photo.source);
    });
  }

  function highResolutionSource(source) {
    return source
      .replace(/([?&])im_w=\d+/i, "$1im_w=1440")
      .replace(/([?&])width=\d+/i, "$1width=1440")
      .replace(/([?&])quality=\d+/i, "$1quality=85");
  }

  function renderModalPhoto() {
    if (!activePhotos.length || !modalImage || !modalCount || !modalThumbnails) return;

    const photo = activePhotos[activePhotoIndex];
    modalImage.src = highResolutionSource(photo.source);
    modalImage.alt = photo.alt;
    modalCount.textContent = "Photo " + (activePhotoIndex + 1) + " of " + activePhotos.length;

    modalThumbnails.replaceChildren();
    activePhotos.forEach(function (modalPhoto, index) {
      const button = document.createElement("button");
      const image = document.createElement("img");
      const isActive = index === activePhotoIndex;

      button.type = "button";
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-label", "Show " + modalPhoto.alt);
      button.setAttribute("aria-pressed", String(isActive));
      image.src = modalPhoto.thumbnail;
      image.alt = "";
      image.loading = "lazy";
      button.appendChild(image);
      button.addEventListener("click", function () {
        changeModalPhoto(index);
      });
      modalThumbnails.appendChild(button);
    });

    if (modalPrevious) modalPrevious.disabled = activePhotos.length < 2;
    if (modalNext) modalNext.disabled = activePhotos.length < 2;
  }

  function changeModalPhoto(index) {
    if (!activeGallery || !activePhotos.length) return;

    activePhotoIndex = (index + activePhotos.length) % activePhotos.length;
    setCardPhoto(activeGallery, activePhotoIndex);
    renderModalPhoto();
  }

  function openPhotoModal(gallery, index, opener) {
    if (!photoModal || typeof photoModal.showModal !== "function") return;

    activeGallery = gallery;
    activePhotos = getGalleryPhotos(gallery);
    activePhotoIndex = Math.min(Math.max(index, 0), activePhotos.length - 1);
    previousFocus = opener || document.activeElement;

    if (!activePhotos.length) return;

    const roomTitle = gallery.closest(".room-card").querySelector("h3").textContent.trim();
    if (modalTitle) modalTitle.textContent = roomTitle + " photos";

    renderModalPhoto();
    photoModal.showModal();
    if (modalClose) modalClose.focus();
  }

  document.querySelectorAll("[data-room-gallery]").forEach(function (gallery) {
    const mainPhotoButton = gallery.querySelector(".room-gallery-view");
    const thumbnails = getThumbnailButtons(gallery);

    thumbnails.forEach(function (thumbnail, index) {
      const photoLabel = thumbnail.dataset.roomAlt || "room photo " + (index + 1);
      thumbnail.setAttribute("aria-label", "Show " + photoLabel);
      thumbnail.addEventListener("click", function () {
        setCardPhoto(gallery, index);
      });
    });

    if (mainPhotoButton) {
      mainPhotoButton.addEventListener("click", function () {
        openPhotoModal(gallery, getCurrentPhotoIndex(gallery), mainPhotoButton);
      });
    }
  });

  if (!photoModal) return;

  if (modalClose) {
    modalClose.addEventListener("click", function () {
      photoModal.close();
    });
  }

  if (modalPrevious) {
    modalPrevious.addEventListener("click", function () {
      changeModalPhoto(activePhotoIndex - 1);
    });
  }

  if (modalNext) {
    modalNext.addEventListener("click", function () {
      changeModalPhoto(activePhotoIndex + 1);
    });
  }

  photoModal.addEventListener("click", function (event) {
    if (event.target === photoModal) photoModal.close();
  });

  photoModal.addEventListener("close", function () {
    if (previousFocus && document.contains(previousFocus)) previousFocus.focus();
  });

  document.addEventListener("keydown", function (event) {
    if (!photoModal.open) return;

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      changeModalPhoto(activePhotoIndex - 1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      changeModalPhoto(activePhotoIndex + 1);
    }
  });
});
