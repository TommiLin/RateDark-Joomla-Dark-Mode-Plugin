# Changelog

All notable changes to RateDark are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project adheres to [Semantic Versioning](https://semver.org/).

## [1.18.0] — 2026-12-24 · First public release

### Added

- Animated day / night pill switch with sun and moon icons, accessible `role="switch"`, keyboard focus styles and reduced-motion support.
- Three toggle sizes: **Small**, **Normal** and **Big**, with responsive mobile dimensions.
- Left / right placement and automatic vertical centering inside the YOOtheme Pro header bar.
- Optional “Show the button while scrolling” pinning (off by default — the switch scrolls away with the page).
- Four mobile offcanvas menu modes:
  - inline with the close button on the left;
  - inline with the close button on the right (with a safe gap between hit areas);
  - bottom row of the panel;
  - hidden while the menu is open.
- Per-theme JReviews rating colors: **Green** or **Orange** independently for light and dark themes.
- Theme-aware JReviews rating tiles for listings, cards/detail pages and interactive review forms:
  - light theme: colored or light-gray tile with a white star;
  - dark theme: colored or dark-gray tile with a dark cutout star;
  - card geometry preserved: 21×21 px tiles, 3 px gap, 15 px star, 118×23 px overall row.
- Dark scheme for the Google Sign-In button and Google Auth card.
- Dark styling for YOOtheme Pro, Community Builder templates, JReviews dialogs, buttons, forms and images.
- Custom CSS field for per-site overrides.
- English, Russian and Ukrainian localization.
- Automatic migration of legacy settings (`compact` → Normal, `normal` → Big, single `rating_color` → both theme colors).

### Compatibility

- Joomla 4.4+ / 5.x (tested on Joomla 5.0.x).
- YOOtheme Pro header and offcanvas menu integration.
- JReviews 5.x rating markup and interactive review forms.

[1.18.0]: https://github.com/TommiLin/RateDark-Joomla-Dark-Mode-Plugin/releases/tag/v1.18.0
