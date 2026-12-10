
/*
 Лабораторна робота №4
 Робота з JavaScript
 Варіант 12
 Мартинюк Софія
*/

// 1. Збереження системної інформації

function showSystemInfo() {
  const info = {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
    languages: navigator.languages.join(", "),
    vendor: navigator.vendor || "Невідомо",
    cookies: navigator.cookieEnabled ? "Так" : "Ні",
    online: navigator.onLine ? "Так" : "Ні",
    screen: `${screen.width} x ${screen.height}`,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
  };

  localStorage.setItem(
    "systemInfoHTML",
    JSON.stringify(info)
  );

  const savedInfo = JSON.parse(
    localStorage.getItem("systemInfoHTML")
  );

  const container = document.getElementById("system-info");

  const labels = {
    userAgent: "Браузер",
    platform: "Платформа",
    language: "Мова",
    languages: "Доступні мови",
    vendor: "Виробник",
    cookies: "Cookies",
    online: "Інтернет",
    screen: "Роздільна здатність",
    timezone: "Часовий пояс"
  };

  Object.entries(savedInfo).forEach(([key, value]) => {
    const paragraph = document.createElement("p");
    const strong = document.createElement("strong");

    strong.textContent = `${labels[key]}: `;

    paragraph.append(
      strong,
      document.createTextNode(value)
    );

    container.appendChild(paragraph);
  });
}

// 2. Завантаження відгуків

async function loadReviews() {
  const container = document.getElementById("reviews-list");
  const status = document.getElementById("reviews-status");

  try {
    const response = await fetch(
      "/reviews-sample.json"
    );

    if (!response.ok) {
      throw new Error("Не вдалося завантажити відгуки");
    }

    const reviews = await response.json();

    status.textContent = "";

    reviews.forEach((review) => {
      const card = document.createElement("article");
      card.className = "review";

      const title = document.createElement("h3");
      title.textContent = review.name;

      const email = document.createElement("p");
      email.className = "review-email";
      email.textContent = review.email;

      const body = document.createElement("p");
      body.textContent = review.body;

      card.append(title, email, body);
      container.appendChild(card);
    });

  } catch (error) {
    status.textContent = error.message;
  }
}

// 3. Модальна форма зворотного зв'язку

function setupContactForm() {
  const modal = document.getElementById("contact-modal");
  const openButton = document.getElementById("open-contact");
  const closeButton = document.getElementById("close-contact");
  const cancelButton = document.getElementById("cancel-contact");
  const form = document.getElementById("legacy-contact-form");
  const status = document.getElementById("legacy-contact-status");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const fields = new FormData(form);
    const payload = {
      name: String(fields.get("name") || "").trim(),
      email: String(fields.get("email") || "").trim(),
      phone: String(fields.get("phone") || "").trim(),
      subject: String(fields.get("subject") || "").trim(),
      message: String(fields.get("message") || "").trim(),
      rating: Number(fields.get("rating")),
    };
    status.textContent = "";
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      status.textContent = response.ok && result.ok
        ? "Звернення збережено локально."
        : (result.error || "Звернення не прийнято.");
      if (response.ok && result.ok) form.reset();
    } catch {
      status.textContent = "Локальний сервер недоступний.";
    }
  });

  function openModal() {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("contact-name").focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";

    sessionStorage.setItem(
      "contactFormClosedHTML",
      "true"
    );

    openButton.focus();
  }

  openButton.addEventListener("click", openModal);
  closeButton.addEventListener("click", closeModal);
  cancelButton.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  // Відкриття через 60 секунд

  setTimeout(() => {
    const wasClosed = sessionStorage.getItem(
      "contactFormClosedHTML"
    );

    if (wasClosed !== "true") {
      openModal();
    }
  }, 60000);
}

// 4. Автоматичне та ручне перемикання теми

function setupTheme() {
  const header = document.querySelector(".header");

  const themeButton = document.createElement("button");
  themeButton.type = "button";
  themeButton.className = "theme-switcher";

  let manualTheme = false;

  header.appendChild(themeButton);

  // Визначення теми за поточним часом

  function getAutomaticTheme() {
    const hour = new Date().getHours();

    if (hour >= 7 && hour < 21) {
      return "light";
    }

    return "dark";
  }

  // Застосування теми

  function applyTheme(theme) {
    document.documentElement.setAttribute(
      "data-theme",
      theme
    );

    if (theme === "light") {
      themeButton.textContent = "🌙 Увімкнути нічну тему";
    } else {
      themeButton.textContent = "☀️ Увімкнути денну тему";
    }

    themeButton.setAttribute(
      "aria-pressed",
      String(theme === "dark")
    );
  }

  // Автоматична тема при відкритті сайту

  applyTheme(getAutomaticTheme());

  // Ручне перемикання

  themeButton.addEventListener("click", () => {
    manualTheme = true;

    const currentTheme =
      document.documentElement.getAttribute("data-theme");

    const newTheme =
      currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);
  });

  // Автоматична перевірка часу щохвилини

  setInterval(() => {
    if (!manualTheme) {
      applyTheme(getAutomaticTheme());
    }
  }, 60000);
}

// Запуск після завантаження сторінки

document.addEventListener("DOMContentLoaded", () => {
  showSystemInfo();
  loadReviews();
  setupContactForm();
  setupTheme();
});
