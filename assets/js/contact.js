document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");

  if (!form) return;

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
});
