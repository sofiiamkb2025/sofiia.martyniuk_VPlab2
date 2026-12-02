
import React, { useEffect, useRef, useState } from "react";
import Header from "./components/Header";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Reviews from "./components/Reviews";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import "./theme.css";

function App() {
  const [theme, setTheme] = useState("dark");
  const manualChoice = useRef(false);

  useEffect(() => {
    const updateTheme = () => {
      if (manualChoice.current) {
        return;
      }

      const currentHour = new Date().getHours();

      if (currentHour >= 7 && currentHour < 21) {
        setTheme("light");
      } else {
        setTheme("dark");
      }
    };

    updateTheme();

    const interval = setInterval(updateTheme, 60000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      theme
    );
  }, [theme]);

  const toggleTheme = () => {
    manualChoice.current = true;

    setTheme((previousTheme) =>
      previousTheme === "dark" ? "light" : "dark"
    );
  };

  const isLight = theme === "light";

  return (
    <div
      className={`min-h-screen py-8 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${
        isLight
          ? "theme-light bg-[#fff7f9] text-gray-900"
          : "bg-[#1a0508] text-gray-100"
      }`}
    >
      <div className="max-w-4xl mx-auto space-y-6">

        <nav
          className="flex justify-end"
          aria-label="Налаштування теми"
        >
          <button
            type="button"
            onClick={toggleTheme}
            aria-pressed={theme === "dark"}
            className={`rounded-xl px-5 py-3 font-semibold border transition-colors ${
              isLight
                ? "bg-white text-[#831d3a] border-[#e5a3b7] hover:bg-[#ffe1e9]"
                : "bg-[#28090f] text-[#ff9aae] border-[#6b1627] hover:bg-[#4a121d]"
            }`}
          >
            {isLight
              ? "🌙 Увімкнути нічну тему"
              : "☀️ Увімкнути денну тему"}
          </button>
        </nav>

        <Header />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-6">
            <Education />
            <Skills />
          </div>

          <div className="space-y-6">
            <About />
            <Experience />
          </div>
        </div>

        <Reviews />

        <ContactForm />

        <Footer />

      </div>
    </div>
  );
}

export default App;
