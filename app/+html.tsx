import { ScrollViewStyleReset } from "expo-router/html";
import type { PropsWithChildren } from "react";

/**
 * Grow the whole page with the window, so a very wide screen (or a browser that
 * is zoomed far out) gets a larger page instead of a small one in empty space.
 * Each step keeps the layout at roughly 1300 to 1500 units across.
 */
const WIDE_SCREENS = [
  [1500, 1.15],
  [1700, 1.3],
  [1950, 1.5],
  [2300, 1.75],
  [2700, 2.05],
  [3100, 2.4],
  [3500, 2.7],
  [4000, 3.1],
]
  .map(([width, zoom]) => `@media (min-width: ${width}px) { html { zoom: ${zoom}; } }`)
  .join("\n");

export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="vi">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no"
        />
        <ScrollViewStyleReset />
        <style dangerouslySetInnerHTML={{ __html: WIDE_SCREENS }} />

        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#176b68" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-title" content="Hue Guide" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body>
        {children}
        <script
          dangerouslySetInnerHTML={{
            __html: `if ("serviceWorker" in navigator) {
              window.addEventListener("load", function () {
                navigator.serviceWorker.register("/sw.js");
              });
            }`,
          }}
        />
      </body>
    </html>
  );
}
