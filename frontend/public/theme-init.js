(() => {
  const value = localStorage.getItem("theme");
  const theme = value === "light" ? "light" : "dark";

  document.documentElement.setAttribute("data-theme", theme);
})();
