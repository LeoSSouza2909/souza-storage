import React, { useEffect, useState } from "react";

export default function AuthThemeToggle() {
  const [tema, setTema] = useState(
    () => localStorage.getItem("souza-storage-tema") || "dark",
  );

  useEffect(() => {
    document.documentElement.dataset.theme = tema;
    document.documentElement.style.colorScheme = tema;
    localStorage.setItem("souza-storage-tema", tema);
  }, [tema]);

  return (
    <button
      type="button"
      className="auth-theme-toggle"
      onClick={() => setTema((atual) => (atual === "dark" ? "light" : "dark"))}
      aria-label="Alternar tema"
      title="Alternar tema"
    >
      {tema === "dark" ? (
        <svg viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24">
          <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" />
        </svg>
      )}
    </button>
  );
}
