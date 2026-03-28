import { createContext, ReactNode, useContext, useState } from "react";

type ThemeName = "studio" | "aurora" | "ember";

type ThemeOption = {
  label: string;
  value: ThemeName;
};

type ThemeContextValue = {
  theme: ThemeName;
  themes: ThemeOption[];
  setTheme: (theme: ThemeName) => void;
};

const themeOptions: ThemeOption[] = [
  { label: "Studio Ink", value: "studio" },
  { label: "Aurora Mint", value: "aurora" },
  { label: "Ember Sand", value: "ember" },
];

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeName>("studio");

  return (
    <ThemeContext.Provider value={{ theme, themes: themeOptions, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider.");
  }

  return context;
}
