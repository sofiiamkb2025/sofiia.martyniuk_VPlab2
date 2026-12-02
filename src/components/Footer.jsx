
import React, { useEffect, useState } from "react";

function Footer() {
  const [systemInfo, setSystemInfo] = useState(null);

  useEffect(() => {
    const info = {
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      language: navigator.language,
      languages: navigator.languages.join(", "),
      vendor: navigator.vendor || "Невідомо",
      cookies: navigator.cookieEnabled ? "Увімкнено" : "Вимкнено",
      online: navigator.onLine ? "Так" : "Ні",
      screen: `${window.screen.width} x ${window.screen.height}`,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    };

    localStorage.setItem("systemInfo", JSON.stringify(info));

    const savedInfo = JSON.parse(
      localStorage.getItem("systemInfo")
    );

    setSystemInfo(savedInfo);
  }, []);

  return (
    <footer className="relative mt-8 overflow-hidden rounded-[2.5rem] bg-[#28090f] border border-[#4a121d] px-6 py-8 text-sm text-gray-400 shadow-xl">
      <h2 className="text-xl font-bold text-[#ff6b81] mb-5 text-center">
        Інформація про систему
      </h2>

      {systemInfo && (
        <div className="space-y-2 text-left break-words">
          <p><strong>Браузер:</strong> {systemInfo.userAgent}</p>
          <p><strong>Платформа:</strong> {systemInfo.platform}</p>
          <p><strong>Мова:</strong> {systemInfo.language}</p>
          <p><strong>Доступні мови:</strong> {systemInfo.languages}</p>
          <p><strong>Виробник браузера:</strong> {systemInfo.vendor}</p>
          <p><strong>Cookies:</strong> {systemInfo.cookies}</p>
          <p><strong>Підключення до інтернету:</strong> {systemInfo.online}</p>
          <p><strong>Роздільна здатність екрана:</strong> {systemInfo.screen}</p>
          <p><strong>Часовий пояс:</strong> {systemInfo.timezone}</p>
        </div>
      )}

      <div className="border-t border-[#4a121d] mt-6 pt-5 text-center">
        <p>© 2026 Мартинюк Софія. Усі права захищені.</p>
      </div>
    </footer>
  );
}

export default Footer;
