import type { Theme } from "#/types/theme.ts";

const keys = {
  theme: "theme",
  username: "username"
};

export const storage = {
  setTheme(theme: Theme) {
    localStorage.setItem(keys.theme, theme);
  },

  getTheme(): Theme | null {
    const value = localStorage.getItem(keys.theme);

    return value === "light" || value === "dark" ? value : null;
  },

  setUsername(username: string) {
    localStorage.setItem(keys.username, username);
  },

  getUsername(): string | null {
    return localStorage.getItem(keys.username);
  }
};
