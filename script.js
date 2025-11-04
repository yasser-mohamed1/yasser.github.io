document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer
  document.getElementById("current-year").textContent =
    new Date().getFullYear();

  // Mobile menu toggle
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const iconMenu = document.getElementById("icon-menu");
  const iconClose = document.getElementById("icon-close");

  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
    iconMenu.classList.toggle("hidden");
    iconMenu.classList.toggle("block");
    iconClose.classList.toggle("hidden");
    iconClose.classList.toggle("block");
  });

  // Close mobile menu when a link is clicked
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");
  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      iconMenu.classList.remove("hidden");
      iconMenu.classList.add("block");
      iconClose.classList.add("hidden");
      iconClose.classList.remove("block");
    });
  });

  // Scroll animations
  const animatedElements = document.querySelectorAll(".scroll-animate");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1, // Trigger when 10% of the element is visible
      }
    );

    animatedElements.forEach((el) => {
      observer.observe(el);
    });
  } else {
    // Fallback for older browsers
    animatedElements.forEach((el) => {
      el.classList.add("is-visible");
    });
  }

  // Header scroll effect
  const header = document.querySelector("header.glass-nav");
  if (header) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    });
  }

  // Contact Form Handler
  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("form-message");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const formData = new FormData(contactForm);
      const action = contactForm.getAttribute("action");
      const submitButton = contactForm.querySelector('button[type="submit"]');
      const originalButtonText = submitButton.textContent;

      submitButton.textContent = "Sending...";
      submitButton.disabled = true;

      fetch(action, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      })
        .then((response) => {
          if (response.ok) {
            formMessage.textContent =
              "Thank you for your message! I will get back to you soon.";
            formMessage.classList.remove(
              "hidden",
              "bg-red-200",
              "text-red-800"
            );
            formMessage.classList.add("bg-green-200", "text-green-800");
            contactForm.reset();
          } else {
            response
              .json()
              .then((data) => {
                let errorMessage =
                  "Oops! There was a problem submitting your form.";
                if (data && data.errors) {
                  errorMessage = data.errors
                    .map((error) => error.message)
                    .join(", ");
                }
                throw new Error(errorMessage);
              })
              .catch(() => {
                // Fallback error message if response.json() fails
                throw new Error(
                  "Oops! There was a problem submitting your form."
                );
              });
          }
        })
        .catch((error) => {
          formMessage.textContent =
            error.message || "Oops! There was a problem. Please try again.";
          formMessage.classList.remove(
            "hidden",
            "bg-green-200",
            "text-green-800"
          );
          formMessage.classList.add("bg-red-200", "text-red-800");
        })
        .finally(() => {
          submitButton.textContent = originalButtonText;
          submitButton.disabled = false;
          // Hide message after 5 seconds
          setTimeout(() => {
            formMessage.classList.add("hidden");
          }, 5000);
        });
    });
  }
});
