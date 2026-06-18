"use client";

// Client-side providers for the whole app. next-themes toggles both the
// `class` and the `data-theme` attribute on <html>, which are the two
// selectors HeroUI v3 uses to resolve its light/dark theme variables.

import { ThemeProvider } from "next-themes";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute={["class", "data-theme"]}
      defaultTheme="light"
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
}
