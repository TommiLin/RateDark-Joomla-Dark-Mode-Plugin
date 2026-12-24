# Changelog

All notable changes to RateDark are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project adheres to [Semantic Versioning](https://semver.org/).

## [1.20.0] — 2026-12-24

### Added

- New setting **Dark theme color scheme** (main plugin tab, right after **Default mode**) with eight palettes: **Classic (current)** (default, preserves the existing dark theme), **JReviews demo**, **GitHub Dark**, **Dracula**, **Nord**, **One Dark**, **Tokyo Night** and **Catppuccin Mocha**. Each palette recolors the entire dark theme — site and YOOtheme Pro, forms, Community Builder, Google Sign-In, JReviews info icons and ratings, action buttons, Manage/More menus, review action bar and reply/report dialogs — including hover and focus states. Light mode stays visually unchanged in every scheme, and the selected scheme is preserved when toggling between day and night. Localized in English, Russian and Ukrainian.
- Redrawn outline info icons for JReviews listings and rating rows: eye (views), video camera (videos), image (photos), heart (favorites) and outline users label.
- Icons enlarged to 20 px with 16 px counters, 1.5 px stroke and demo-matched spacing (4 px icon-to-counter, 12 px between media counters, 16 px between meta groups), matching the JReviews 5.x demo in light and dark themes.
- Muted gray outline icons with regular text-color counters; in dark mode icons are gray (`#9ca3af`) and counters are white (`#ffffff`).
- New setting **Card info icons layout**: **Inline with the stars** (default) or **Below the stars** for listing detail/card pages.
- Listing list layout is unchanged: icons stay in the metadata row next to the author and date, vertically centered with their counters.
- On detail and card pages with the inline layout, info icons are placed inline with the overall rating row.
- Empty info containers are hidden automatically; category/author information remains untouched.
- New screenshot in the README showing the outline icons in light and dark themes.
- New setting **Action buttons style** for JReviews action buttons with four variants:
  - **Single row** — one primary button and secondary buttons at a uniform 33 px height with outline icons.
  - **Primary + compact icons + More** — primary action with label, 33×33 icon buttons with tooltips, overflow actions in a More dropdown.
  - **Ghost / tonal toolbar** — translucent buttons with a soft blue primary tint.
  - **Two-row grid** — even 3×2 grid of equal 33 px buttons with labels.
- Action button styling now covers listing detail bars, listing list/card rows, review action buttons (reply, add media, photos, videos, edit, delete) and the standalone **Add new review** button in the user/editor reviews tabs.
- All action buttons match the native JReviews small-button height (33 px) instead of 40/44 px; compact icon buttons are 33×33 px. Action bars keep natural wrapping and stay inside their column on narrow layouts.
- Manage dropdown icons redrawn as outline icons: edit listing, edit media, add media, published (green), unpublished/not featured (red) and delete. Review action icons use the same outline set: reply, folder-plus, image, video, edit (square-pen) and trash.
- Favorites show a heart for **Add to favorites** and a broken heart for **Remove from favorites**; the compact **More** button now uses the same fill, 1 px border and 33 px height as the other action buttons and is unaffected by JReviews’ `fwd-` button reset.
- Discussion reply footer (**Manage** gear and **Reply to this comment**) and the owner's reply card (**Delete Reply**) now use the same unified button style, 33 px height and outline icons.
- Redesigned JReviews review action row: helpful / not helpful votes are a compact segmented control with outline thumb icons and counters, the reply link uses an outline speech-bubble icon, the report action is a right-aligned outline flag, and legacy helpful title/separator text is hidden. Light-theme overrides switch the row to white surfaces with slate borders and muted icons.
- Unified modern design for JReviews reply and report dialogs (reply to review/comment, report review/comment/media), replacing the earlier dialog variants: zinc surface (`#27272a`) in dark mode or white in light mode, thin border, 18 px semibold title, 32×32 outline close button, labeled fields with a red required asterisk, rounded textarea, plain text **Cancel** and blue **Submit** buttons, and a semibold title with compact success message. The same styling applies while the form is open and after successful submission.
- All JReviews-related settings (action buttons style, reply/report auto-close, rating stars, card info layout and rating colors) are grouped in a dedicated **JReviews** tab; general toggle settings and **Custom CSS** remain in the main plugin tab.
- Light theme fix: action buttons, compact More button and menu, Manage dropdown icon accents, discussion/owner reply buttons, review action bar and reply/report dialogs now use light surfaces, borders and text in light mode instead of staying dark. The light ghost variant uses subtle dark-translucent fills, and success/report icons use darker green/red/blue accents for contrast on white.
- Fixed reply dialog close button: the window no longer stays visible after clicking the **X** (jQuery UI can hide the wrapper again).
- New setting **Auto-close reply/report window (seconds)** — automatically closes the reply or report dialog after a successful submission when set above 0; the form state is never closed automatically, and 0 disables auto-close.
- Plugin settings reordered into logical groups: toggle behaviour, mobile menu, action buttons, JReviews ratings/icons, custom CSS.
- New **Button position → Off** option: hides the toggle switch and skips loading the plugin styles and script, so the site stays in its default color scheme.

### Upgrade notes

- If you installed an earlier build of **1.20.0** from GitHub before the dark theme color schemes were added, reinstall the updated `plg_system_ratedark_1.20.0.zip` manually: the version number is unchanged, so Joomla’s updater does not re-offer it automatically. The new **Dark theme color scheme** setting appears in the main plugin tab and defaults to **Classic (current)**.

## [1.19.0] — 2026-12-24

### Added

- Native automatic updates through Joomla’s built-in extension updater.
- The plugin manifest now registers the public update feed at `updates.xml` on the `main` branch.
- `updates.xml` publishes the current version, GitHub release page, installable ZIP download URL, SHA-256 checksum and Joomla/PHP compatibility constraints.

### Upgrade notes

- Install **1.19.0** manually once: releases 1.18.0 and older do not contain an update server URL, so Joomla cannot discover updates for them automatically.
- After 1.19.0 is installed, future releases are offered in **System → Update → Extensions** (or **Extensions → Update**) with no manual reinstall required.
- Settings and existing customizations are preserved during updater-driven upgrades.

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

[1.20.0]: https://github.com/TommiLin/RateDark-Joomla-Dark-Mode-Plugin/releases/tag/v1.20.0
[1.19.0]: https://github.com/TommiLin/RateDark-Joomla-Dark-Mode-Plugin/releases/tag/v1.19.0
[1.18.0]: https://github.com/TommiLin/RateDark-Joomla-Dark-Mode-Plugin/releases/tag/v1.18.0
