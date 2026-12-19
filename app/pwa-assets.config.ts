import {
  defineConfig,
  minimal2023Preset,
} from "@vite-pwa/assets-generator/config";

// Generates the PWA icons in public/ from public/icon.svg. The icon has its own
// green background, so the padded variants (maskable, Apple) are filled with
// the same green instead of the preset's white.
const background = "#16a34a";

export default defineConfig({
  headLinkOptions: { preset: "2023" },
  preset: {
    ...minimal2023Preset,
    maskable: { ...minimal2023Preset.maskable, resizeOptions: { background } },
    apple: { ...minimal2023Preset.apple, resizeOptions: { background } },
  },
  images: ["public/icon.svg"],
});
