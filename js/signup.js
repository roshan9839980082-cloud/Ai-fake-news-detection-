document.addEventListener("DOMContentLoaded", function () {
  const signupForm = document.getElementById("signupForm");
  const googleBtn = document.querySelector(".google-btn");
  const guestBtn = document.getElementById("guestBtn");

  // Guest Button -> Flask /guest-login session set karke home open karega
  if (guestBtn) {
    guestBtn.addEventListener("click", async function () {
      guestBtn.disabled = true;
      try {
        const res = await fetch("/guest-login", {
          method: "POST",
          credentials: "same-origin"
        });
        const data = await res.json();
        if (res.ok && data.success) {
          localStorage.setItem("isGuest", "true");
          localStorage.setItem("userName", "Guest");
          window.location.href = data.redirect || "/";
          return;
        }
        alert(data.error || "Guest login failed.");
      } catch (err) {
        console.error("Guest login failed:", err);
        alert("Could not connect to server for guest login.");
      } finally {
        guestBtn.disabled = false;
      }
    });
  }

  // Google Sign Up Button
  if (googleBtn) {
    googleBtn.addEventListener("click", function () {
      alert("Google Sign-In is not connected yet.");
    });
  }

  // Form Validation + Normal Submit
  if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
      const fullNameEl = document.getElementById("fullName");
      const emailEl = document.getElementById("email");
      const passwordEl = document.getElementById("password");

      const fullName = fullNameEl ? fullNameEl.value.trim() : "";
      const email = emailEl ? emailEl.value.trim().toLowerCase() : "";
      const password = passwordEl ? passwordEl.value : "";

      if (emailEl) emailEl.value = email;

      if (fullName.length < 2) {
        e.preventDefault();
        alert("Please enter a valid full name.");
        return;
      }

      if (!email.includes("@") || !email.includes(".")) {
        e.preventDefault();
        alert("Please enter a valid email address.");
        return;
      }

      if (password.length < 8) {
        e.preventDefault();
        alert("Password must be at least 8 characters long.");
        return;
      }

      localStorage.removeItem("isGuest");
    });
  }
});