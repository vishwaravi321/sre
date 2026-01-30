"use client";

import { useTheme } from "@/contexts/ThemeContext";
import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative inline-flex items-center h-8 w-14 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
      aria-label="Toggle theme"
      role="switch"
      aria-checked={theme === "dark"}
    >
      {/* Track */}
      <span
        className={`block h-8 w-14 rounded-full transition-colors duration-300 ${
          theme === "dark"
            ? "bg-primary-600 dark:bg-primary-500"
            : "bg-gray-300 dark:bg-gray-600"
        }`}
      >
        {/* Thumb */}
        <span
          className={`absolute top-1 left-1 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-lg transform transition-transform duration-300 ${
            theme === "dark" ? "translate-x-6" : "translate-x-0"
          }`}
        >
          {theme === "light" ? (
            <SunIcon className="h-4 w-4 text-yellow-500" />
          ) : (
            <MoonIcon className="h-4 w-4 text-gray-700" />
          )}
        </span>
      </span>
    </button>
  );
}

