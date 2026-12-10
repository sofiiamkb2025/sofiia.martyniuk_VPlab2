
import React, { useEffect, useState } from "react";

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState({ message: "", success: false });

  useEffect(() => {
    const timer = setTimeout(() => {
      if (sessionStorage.getItem("contactFormClosed") !== "true") {
        setIsOpen(true);
      }
    }, 60000);

    return () => clearTimeout(timer);
  }, []);

  const closeModal = () => {
    setIsOpen(false);
    sessionStorage.setItem("contactFormClosed", "true");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formElement = event.currentTarget;
    const fields = new FormData(formElement);
    const payload = {
      name: String(fields.get("name") || "").trim(),
      email: String(fields.get("email") || "").trim(),
      phone: String(fields.get("phone") || "").trim(),
      subject: String(fields.get("subject") || "").trim(),
      rating: Number(fields.get("rating")),
      message: String(fields.get("message") || "").trim(),
    };

    setIsSending(true);
    setStatus({ message: "", success: false });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) {
        setStatus({ message: result.error || "Повідомлення не прийнято.", success: false });
        return;
      }
      setStatus({ message: "Повідомлення успішно збережено на сервері.", success: true });
      formElement.reset();
    } catch {
      setStatus({ message: "Не вдалося з'єднатися з локальним сервером.", success: false });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <div className="text-center">
        <button
          onClick={() => setIsOpen(true)}
          className="rounded-xl bg-[#75162a] px-6 py-3 font-semibold text-white hover:bg-[#9b213c] transition-colors"
        >
          Написати повідомлення
        </button>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-title"
        >
          <div className="relative w-full max-w-lg rounded-3xl border border-[#6b1627] bg-[#28090f] p-6 sm:p-8 shadow-2xl text-left">
            <button
              type="button"
              onClick={closeModal}
              className="absolute right-5 top-4 text-2xl text-gray-400 hover:text-white"
              aria-label="Закрити"
            >
              &times;
            </button>

            <h2
              id="contact-title"
              className="text-2xl font-bold text-[#ff6b81] mb-3"
            >
              Зворотний зв'язок
            </h2>

            <p className="text-gray-300 mb-6">
              Залиште свої контактні дані та повідомлення.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-200 mb-2">
                  Ім'я
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Введіть ім'я"
                  className="w-full rounded-xl border border-[#6b1627] bg-[#1a0508] p-3 text-white outline-none focus:border-[#ff6b81]"
                />
              </div>

              <div>
                <label className="block text-gray-200 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="example@gmail.com"
                  className="w-full rounded-xl border border-[#6b1627] bg-[#1a0508] p-3 text-white outline-none focus:border-[#ff6b81]"
                />
              </div>

              <div>
                <label className="block text-gray-200 mb-2">
                  Номер телефону
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="+380XXXXXXXXX"
                  className="w-full rounded-xl border border-[#6b1627] bg-[#1a0508] p-3 text-white outline-none focus:border-[#ff6b81]"
                />
              </div>

              <div>
                <label className="block text-gray-200 mb-2" htmlFor="contact-subject">
                  Тема звернення
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  maxLength={150}
                  required
                  placeholder="Введіть тему"
                  className="w-full rounded-xl border border-[#6b1627] bg-[#1a0508] p-3 text-white outline-none focus:border-[#ff6b81]"
                />
              </div>

              <div>
                <label className="block text-gray-200 mb-2" htmlFor="contact-rating">
                  Оцінка (від 1 до 5)
                </label>
                <select
                  id="contact-rating"
                  name="rating"
                  defaultValue=""
                  required
                  className="w-full rounded-xl border border-[#6b1627] bg-[#1a0508] p-3 text-white outline-none focus:border-[#ff6b81]"
                >
                  <option value="" disabled>Оберіть оцінку</option>
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <option key={rating} value={rating}>{rating}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-200 mb-2">
                  Повідомлення
                </label>
                <textarea
                  name="message"
                  required
                  rows="4"
                  placeholder="Введіть ваше повідомлення..."
                  className="w-full rounded-xl border border-[#6b1627] bg-[#1a0508] p-3 text-white outline-none focus:border-[#ff6b81] resize-none"
                />
              </div>

              {status.message && (
                <p
                  role={status.success ? "status" : "alert"}
                  className={status.success ? "text-green-400" : "text-red-400"}
                >
                  {status.message}
                </p>
              )}

              <div className="flex gap-3 pt-3">
                <button
                  type="submit"
                  disabled={isSending}
                  className="flex-1 rounded-xl bg-[#75162a] px-5 py-3 font-semibold text-white hover:bg-[#9b213c] transition-colors"
                >
                  {isSending ? "Надсилається..." : "Надіслати"}
                </button>

                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-xl border border-[#6b1627] px-5 py-3 text-gray-300 hover:bg-[#4a121d] transition-colors"
                >
                  Закрити
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default ContactForm;
