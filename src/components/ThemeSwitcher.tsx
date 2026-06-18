"use client";

// Dark / light mode toggle. next-themes persists the choice in localStorage
// and applies the .dark class + data-theme attribute that HeroUI v3 themes use.

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Button } from "@heroui/react";

// Hydration-safe "is mounted" detector: returns false during SSR/hydration
// and true on the client, without an extra setState render cycle.
const emptySubscribe = () => () => {};
const useMounted = () =>
  useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

export const ThemeSwitcher = () => {
  const mounted = useMounted();
  const { resolvedTheme, setTheme } = useTheme();

  // The theme is only known on the client; rendering it on the server
  // would cause a hydration mismatch.
  if (!mounted) return null;

  const isDark = resolvedTheme === "dark";

  return (
    <Button
      isIconOnly
      variant="ghost"
      aria-label={isDark ? "Activar modo claro" : "Activar modo oscuro"}
      onPress={() => setTheme(isDark ? "light" : "dark")}
    >
      {isDark ? "🌙" : "☀️"}
    </Button>
  );
};

export default ThemeSwitcher;
