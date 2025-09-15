const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  if (mainNav.style.display === "flex") {
    mainNav.style.display = "none";
  } else {
    mainNav.style.display = "flex";
    mainNav.style.flexDirection = "column";
  }
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");

    if (href === "#") return;
    e.preventDefault();
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    if (window.innerWidth <= 768 && mainNav.style.display === "flex") {
      mainNav.style.display = "none";
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
});

const form = document.getElementById("enrollForm");
const msg = document.getElementById("formMsg");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const program = form.program.value;

  if (!name || !email || !program) {
    msg.style.color = "crimson";
    msg.textContent = "Please complete your name, email, and chosen program.";
    return;
  }

  const data = new FormData(form);

  try {
    const response = await fetch(form.action, {
      method: form.method,
      body: data,
      headers: { Accept: "application/json" },
    });

    if (response.ok) {
      msg.style.color = "green";
      msg.textContent = `✅ Thanks ${
        name.split(" ")[0]
      }! Your application for "${program}" has been received. We'll contact you soon.`;
      form.reset();
    } else {
      msg.style.color = "crimson";
      msg.textContent = "❌ Submission failed. Try again.";
    }
  } catch (error) {
    msg.style.color = "crimson";
    msg.textContent = "⚠️ Network error. Please try again.";
  }
});

menuToggle.addEventListener("keydown", (e) => {
  if (e.key === "Enter") menuToggle.click();
});
