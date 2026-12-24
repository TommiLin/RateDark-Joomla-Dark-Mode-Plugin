<p align="center">
  <img src="docs/images/banner.png" alt="RateDark — dark mode toggle for Joomla, YOOtheme Pro and JReviews" width="100%">
</p>

<p align="center">
  <a href="https://github.com/TommiLin/RateDark-Joomla-Dark-Mode-Plugin/releases/latest"><img src="https://img.shields.io/github/v/release/TommiLin/RateDark-Joomla-Dark-Mode-Plugin?display_name=tag&sort=semver&style=flat-square" alt="Latest release"></a>
  <a href="#requirements"><img src="https://img.shields.io/badge/Joomla-4.4%20%7C%205.x-5091CD?style=flat-square&logo=joomla&logoColor=white" alt="Joomla 4.4 | 5.x"></a>
  <a href="#requirements"><img src="https://img.shields.io/badge/YOOtheme-Pro-1E87F0?style=flat-square" alt="YOOtheme Pro"></a>
  <a href="#jreviews-integration"><img src="https://img.shields.io/badge/JReviews-5.x-EA6A1E?style=flat-square" alt="JReviews 5.x"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-GPL--2.0--or--later-3DA639?style=flat-square" alt="License: GPL-2.0-or-later"></a>
</p>

<p align="center">
  A polished <strong>day / night switch</strong> for Joomla with native <strong>YOOtheme Pro</strong> and <strong>JReviews</strong> integration.<br>
  Zero core overrides · pure CSS &amp; JavaScript · English, Russian and Ukrainian localization.
</p>

<p align="center">
  <a href="https://github.com/TommiLin/RateDark-Joomla-Dark-Mode-Plugin/releases/latest"><strong>⬇ Download latest release</strong></a>
  &nbsp;·&nbsp;
  <a href="#installation">Installation</a>
  &nbsp;·&nbsp;
  <a href="#configuration">Configuration</a>
  &nbsp;·&nbsp;
  <a href="#screenshots">Screenshots</a>
</p>

---

## ✨ Features

- **Light, Dark and Auto mode** — follows `prefers-color-scheme` or starts in a fixed theme.
- **Animated day / night switch** — tactile pill with a sun and moon knob; no text labels, accessible `role="switch"` and keyboard support.
- **Three toggle sizes** — Small, Normal and Big, each with responsive mobile dimensions.
- **Flexible placement** — left or right side, vertically centered with the YOOtheme Pro header row, or **Off** to hide the switch and leave the site in its default color scheme.
- **Optional scroll pinning** — by default the switch scrolls away with the page; enable “Show the button while scrolling” to keep it fixed.
- **Mobile offcanvas menu modes** — place the switch inline with the close button (left or right), in the bottom row of the panel, or hide it while the menu is open.
- **Four action button styles** — restyle JReviews action buttons in listing detail, listing list/card rows, review footers, the review-tab **Add new review** button, the discussion reply footer and the owner's reply card as a single even row, primary + compact icon buttons + More menu, ghost/tonal toolbar, or an explicit two-row grid. Buttons match the native JReviews small-button height (33 px), use one outline icon family, redraw the Manage dropdown icons too, and adapt to the active theme (light surfaces in light mode, dark in dark mode).
- **Modern JReviews review action bar** — helpful / not helpful voting is drawn as a compact segmented outline-thumb control next to the reply bubble link and the right-aligned report flag. The bar follows the active theme: zinc surfaces and muted gray icons in dark mode, white surfaces with slate accents in light mode.
- **Modern JReviews reply & report dialogs** — one unified modern dialog design replaces the legacy pop-ups for reply, report and other JReviews forms. A clean titlebar with an outline close button sits above labeled fields with a red required asterisk, a rounded textarea and plain **Cancel** plus blue **Submit** buttons; success messages are compact and can **auto-close** after a configurable delay. Dialogs switch between the zinc dark palette and white light surfaces automatically.
- **Separate JReviews settings tab** — all JReviews-related options (action buttons, reply/report auto-close, rating stars, card info layout, rating colors) live in their own **JReviews** tab in the plugin settings.
- **Google Sign-In dark styling** — adapts the Google Auth button to Google’s dark scheme automatically.
- **JReviews rating stars** — optional star enlargement in listings, separable **Green / Orange** colors for light and dark themes, theme-aware empty tiles, card/list/review-form support.
- **Outline info icons** — views, videos, photos and favorites are drawn as 20 px thin outline icons (eye, video camera, image and heart) with 16 px counters and muted gray icons / regular counters in both themes. Listing lists keep their original layout; detail/card pages can show the icons **inline with the stars** or **below the stars** via a dedicated setting.
- **Site-wide dark theme polish** — YOOtheme Pro sections, cards, forms, buttons, Community Builder templates, JReviews popups and the Google Auth card.
- **Eight dark theme color schemes** — choose **Classic (current)** (default), **JReviews demo**, **GitHub Dark**, **Dracula**, **Nord**, **One Dark**, **Tokyo Night** or **Catppuccin Mocha** to recolor the entire dark theme: site and YOOtheme Pro, forms, Community Builder, Google Sign-In, JReviews info icons and ratings, action buttons, menus and dialogs. The light theme stays visually unchanged.
- **Custom CSS field** — add your own overrides without touching plugin files.
- **Native Joomla auto-updates** — the manifest registers an update server, so future releases are offered in Joomla’s extension updater.
- **No core file changes** — assets are injected on `onBeforeCompileHead`; the choice is stored in `localStorage`.
- **Localized** — English (`en-GB`), Russian (`ru-RU`) and Ukrainian (`uk-UA`).

---

## 📸 Screenshots

### Day / Night switch

| Light theme | Dark theme |
|:---:|:---:|
| ![Light theme switch in the YOOtheme header](docs/images/toggle-light.png) | ![Dark theme switch in the YOOtheme header](docs/images/toggle-dark.png) |

### Mobile menu placement

The floating switch adapts when the YOOtheme offcanvas menu opens. Choose the behavior in the plugin settings.

![Mobile menu modes: inline left, inline right, bottom row, hidden](docs/images/mobile-menu.png)

### JReviews rating stars

Rating tiles automatically adapt to the active theme. Pick green or orange independently for light and dark themes.

![JReviews rating stars in light and dark themes, green and orange](docs/images/ratings-themes.png)

### Outline info icons

The listing info icons are redrawn as thin outline glyphs matching the JReviews 5.x demo in both light and dark themes: **20 px** icons, **16 px** counters, **1.5 px** stroke, **4 px** between an icon and its counter, **12 px** between media counters and **16 px** between meta groups. Icons are muted gray while counters use the regular text color — in dark mode, gray icons with white numbers. In listing lists the existing layout is preserved — icons stay in the metadata row next to the author and date, vertically centered with their counters. On detail and card pages the **Card info icons layout** setting controls whether the row sits inline with the rating or below the stars.

![Outline info icons in the listing metadata row, light and dark themes](docs/images/inline-icons.png)

### Action button styles

Four selectable styles for JReviews action bars — listing detail, listing list/card rows, review action buttons, the standalone **Add new review** button, the discussion reply footer (gear + **Reply to this comment**) and the owner's reply **Delete Reply** button. All buttons use one outline icon family, keep the native JReviews small-button height (33 px), wrap inside their own column, and the Manage dropdown icons (edit listing, edit media, publish, feature, delete) are redrawn in the same outline style. Edit actions use a square-pen icon, favorites show a heart and removing from favorites shows a broken heart; the compact **More** button uses the same fill and border as the other action buttons. In light mode the buttons, More menu, dropdown icon accents and dialogs switch to light surfaces, borders and text colors; dark mode keeps the dark palette.

![Four action button styles: single row, compact icons with More, ghost toolbar, two-row grid](docs/images/action-buttons.png)

### Review action bar

Each JReviews review footer is rebuilt as a modern action row: helpful / not helpful votes form a compact segmented control with outline thumb icons and counters, the reply link carries an outline speech-bubble icon, and the report action is a right-aligned outline flag. The row sits between subtle dividers in dark mode (zinc surfaces, `#3f3f46` borders, muted `#a1a1aa` icons) and switches to white surfaces with slate borders and text in light mode.

![Modern JReviews review action bar in dark and light themes](docs/images/review-actions.png)

### Modern JReviews dialogs

JReviews reply and report dialogs (reply to review/comment, report review/comment/media) use one unified modern design instead of the legacy jQuery UI boxes: a zinc surface in dark mode or white surface in light mode, 18 px semibold title, thin border, white close button area with an outline X, 14 px semibold field labels with a red required asterisk, rounded textarea and 34 px action buttons. **Cancel** is a plain text button and **Submit** is a blue primary button. The same styling applies to the form state and the success-message state. An optional auto-close delay can dismiss the success window automatically; the form stays open while typing, and the close button always works. Dialogs also follow the active theme: dark zinc surfaces with light text in dark mode and clean white cards with dark text in light mode.

![Modern JReviews dialog in dark and light themes](docs/images/dialogs.png)

### Interactive rating form

The same color scheme is applied to the interactive stars while writing a review — including hover and selected states.

| Light theme | Dark theme |
|:---:|:---:|
| ![Interactive review stars in light theme](docs/images/review-form-light.png) | ![Interactive review stars in dark theme](docs/images/review-form-dark.png) |

---

## 📦 Installation

1. Download the latest installable ZIP from the [Releases page](https://github.com/TommiLin/RateDark-Joomla-Dark-Mode-Plugin/releases/latest)  
   (`plg_system_ratedark_1.20.0.zip`).
2. In Joomla Administrator go to **System → Install → Extensions → Upload Package File** and upload the ZIP.
3. Go to **System → Plugins**, search for **System - Dark Mode** (`plg_system_ratedark`) and enable it.
4. Open the plugin and configure the switch to your liking.

> The plugin is a Joomla **system plugin**; no template or component files are modified. All settings are optional and the defaults work out of the box.

### Updating

#### Automatic updates (Joomla extension updater)

Starting with **1.19.0**, RateDark registers its own update server from the plugin manifest:

```text
https://raw.githubusercontent.com/TommiLin/RateDark-Joomla-Dark-Mode-Plugin/main/updates.xml
```

Joomla checks this feed using the standard update system. When a new release is published:

1. Open **System → Update → Extensions** (or **Extensions → Update** in Joomla 4).
2. Click **Check for Updates**.
3. Select **System - Dark Mode** and click **Update**.

The package is downloaded from the GitHub release, verified against the published SHA-256 checksum, and installed with `method="upgrade"`. Plugin settings, the selected toggle size, menu mode and custom CSS are preserved.

> **Upgrading from 1.18.0 or older:** those releases do not contain an update server URL, so Joomla cannot discover updates for them automatically. Install **1.19.0 or newer** manually once. After that, future releases are delivered through the Joomla updater without reinstalling.

#### Manual update

You can still install any new release ZIP over the existing plugin via **System → Install → Extensions → Upload Package File**. Legacy saved values (`compact`, `normal`, single `rating_color`) are migrated automatically.

---

## ⚙️ Configuration

Open **System → Plugins → System - Dark Mode**.

Plugin settings are grouped into tabs: the main **Plugin** tab contains the plugin description, general toggle settings and **Custom CSS**; all JReviews-related options are in the dedicated **JReviews** tab.

| Setting | Options | Default | Description |
|---|---|---|---|
| **Default mode** | Follow system · Light · Dark | Follow system | Initial theme before the visitor makes a choice. Once toggled, the choice is remembered in `localStorage`. |
| **Dark theme color scheme** | Classic (current) · JReviews demo · GitHub Dark · Dracula · Nord · One Dark · Tokyo Night · Catppuccin Mocha | Classic (current) | Palette applied to the whole dark theme: site and YOOtheme Pro, buttons and forms, Community Builder, Google Sign-In, JReviews info icons/ratings, action buttons, menus and dialogs. Classic keeps the original dark palette; the light theme is not affected. |
| **Button position** | Right · Left · Off | Right | Horizontal placement of the floating switch. **Off** hides the switch and disables the plugin styling, so the site keeps its default color scheme. |
| **Toggle size** | Small · Normal · Big | Normal | Small: 56×26 / 48×22 px; Normal: 72×34 / 64×30 px; Big: 104×48 / 88×42 px (desktop / mobile). |
| **Show the button while scrolling** | No · Yes | No | No — the switch is positioned in the header and scrolls away with the page. Yes — fixed at the top and always visible. |
| **Button when the mobile menu is open** | Inline with the close button (left) · Inline with the close button (right) · Bottom row of the panel · Hide while the menu is open | Inline with the close button (left) | What happens to the switch when the YOOtheme offcanvas menu is open. |
| **Action buttons style** | Single row · Primary + compact icons + More · Ghost / tonal toolbar · Two-row grid | Single row | Visual style and layout of JReviews action buttons in listing detail, list/card rows, review footers, the review-tab Add new review button, the discussion reply footer and the owner's reply card. Matches the native 33 px small-button height. |
| **Auto-close reply/report window** | Seconds (0 = disabled) | 0 | Automatically closes the reply or report dialog after a successful submission. While the form is open it is never closed automatically. |
| **Enlarge stars in listings** | Yes · No | Yes | Adds the `jrRatingsLarge` class to JReviews overall ratings in listings. |
| **Card info icons layout** | Inline with the stars · Below the stars | Inline with the stars | Where to show the views, videos, photos and favorites row on listing detail/card pages. Listing lists are not affected. |
| **Rating star color — light theme** | Green · Orange | Green | Accent color for rating tiles in the light theme. |
| **Rating star color — dark theme** | Green · Orange | Green | Accent color for rating tiles in the dark theme. |
| **Custom CSS** | Textarea | — | Additional CSS appended after the plugin stylesheet. |

### Mobile menu modes

| Mode | Behavior |
|---|---|
| **Inline with the close button (left)** | The switch sits in the top row of the offcanvas panel, aligned with the close button on the left. Content is shifted down so nothing overlaps. |
| **Inline with the close button (right)** | Same as above, but the switch sits just left of the close button with a 12 px hit-area gap so the close button is easy to tap. |
| **Bottom row of the panel** | A separated row at the bottom of the offcanvas panel; the switch is aligned to the right. |
| **Hide while the menu is open** | The switch is hidden until the offcanvas menu is closed. |

The switch is restored to its normal place automatically when the menu closes. All states are synchronized: changing the theme inside the menu updates the whole page and the saved preference.

### JReviews integration

- **Listings** — when enlargement is enabled, overall rating stars use the card geometry: 21×21 px square tiles, 3 px gap, 15×15 px star, 118×23 px row.
- **Action buttons** — unified style for listing/review/discussion action buttons, owner reply and comment reply controls; solid category icons are redrawn as outline SVGs at the native 33 px button height.
- **Review action bar** — the review footer uses the modern segmented helpful voting control with outline thumb icons, reply bubble link and right-aligned report flag; light-theme overrides keep it readable on white surfaces.
- **Reply & report dialogs** — one unified modern design is applied to owner-reply, comment-reply and report dialogs; the outline close button works in every state, required labels get a red asterisk and the success window can auto-close after the configured delay.
- **Owner's reply card** — the **Delete Reply** button uses the same action-button style and outline trash icon.
- **Cards and detail pages** — the same color scheme is applied while keeping the original card size and shape.
- **Interactive review form** — empty, hover and selected states follow the active theme and chosen accent color (21×21 px tile inside a 24×24 px hit cell).
- **Light theme** — colored tile with a white star; empty tile is light gray with a white star.
- **Dark theme** — colored tile with a dark cutout star; empty tile is dark gray with a dark star.
- **Green / Orange** — choose a color for each theme independently. Defaults are green for both themes; switch either one to orange at any time.

---

## 🎨 JReviews Rating Palette

| Element | Light theme | Dark theme |
|---|---|---|
| Green filled tile | `#A3CF68` + white star | `#6F9F3F` + `#1F2419` star |
| Orange filled tile | `#EE7D1E` + white star | `#D95B0B` + `#262626` star |
| Empty tile | `#DEDEDE` + white star | `#585858` + `#262626` star |
| Rating text | inherits theme | `#DDDDDD` |

These values are built into the plugin’s SVG tile backgrounds and work without modifying JReviews templates or sprites.

---

## 🧩 How it works

- **Theme classes:** adds `dm` to `<html>` and sets `data-bs-theme="dark|light"`; JReviews containers receive `data-theme="dark|light"`.
- **Color schemes:** sets `data-dm-scheme` on `<html>` (validated against an allowlist, falling back to `classic`). All dark-theme colors are driven by `--dm-*` custom properties; non-classic schemes override only dark-mode tokens, while **Classic (current)** keeps the original palette and light-mode rules remain unchanged.
- **Persistence:** stores the visitor’s choice in `localStorage` under `rateDark`.
- **YOOtheme header:** measures the visible `.tm-headerbar` / header container and centers the switch vertically on desktop and mobile.
- **Offcanvas menu:** watches `.uk-offcanvas` elements for the `uk-open` class and applies the selected mobile menu mode.
- **JReviews stars:** SVG data-URI tile backgrounds are driven by CSS custom properties; the chosen colors are exposed as `data-dm-rating-light` and `data-dm-rating-dark` on `<html>`.
- **Off:** when **Button position** is set to **Off**, the plugin outputs no CSS or JS at all — no switch is rendered and the site keeps its native default color scheme.
- **No dependencies:** no jQuery, no build step, no external assets.

---

## ✅ Requirements

- **Joomla:** 4.4+ or 5.x (tested on Joomla 5.0.x)
- **PHP:** 8.0+ (recommended 8.1+)
- **YOOtheme Pro** — for header alignment and mobile offcanvas menu integration (optional, but recommended)
- **JReviews 5.x** — for rating star styling and star enlargement (optional)

The switch itself also works with any Joomla template; header alignment and offcanvas-specific behavior are progressive enhancements for YOOtheme Pro.

---

## 🌍 Languages

The plugin ships with:

- English (`en-GB`)
- Russian (`ru-RU`)
- Ukrainian (`uk-UA`)

Translation files live in [`language/`](language). Feel free to open a pull request with another language.

---

## 🗒 Changelog

See [CHANGELOG.md](CHANGELOG.md) for the full history. Highlights of **1.20.0** and the previous releases:

- Eight dark theme color schemes: **Classic (current)**, **JReviews demo**, **GitHub Dark**, **Dracula**, **Nord**, **One Dark**, **Tokyo Night** and **Catppuccin Mocha**; light theme unchanged.
- Redrawn outline info icons (eye, video camera, image, heart, users); listing list layout is preserved, detail/card rows are inline.
- Modern JReviews review action bar and unified dark/light reply & report dialogs with auto-close.
- Native automatic updates through Joomla’s built-in extension updater (`updates.xml`).
- Animated light/dark switch with sun/moon icons.
- Small / Normal / Big sizes.
- Optional pinning while scrolling (off by default).
- Four mobile offcanvas menu modes.
- Google Sign-In dark scheme.
- JReviews rating tiles with per-theme Green / Orange colors for listings, cards and interactive review forms.

---

## 🤝 Contributing & Support

- Found a bug or have an idea? [Open an issue](https://github.com/TommiLin/RateDark-Joomla-Dark-Mode-Plugin/issues).
- Pull requests are welcome — please keep changes consistent with the existing vanilla JS/CSS style.
- If RateDark saves you time, a ⭐ on GitHub is appreciated.

---

## 📄 License

RateDark is free software released under the **GNU General Public License v2 or later**. See [LICENSE](LICENSE).

Author: **Serhii Tomilin** ([@TommiLin](https://github.com/TommiLin))
