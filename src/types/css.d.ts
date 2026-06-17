import "react";

// Allow CSS custom properties (e.g. style={{ "--accent": "..." }}) on style objects.
declare module "react" {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
