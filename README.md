# Nutan Gupta — profile card

A responsive, single-page profile card built with plain HTML, CSS, and JavaScript.

## Files

- `index.html` — profile content and semantic structure
- `style.css` — layout, theme colors, responsive styling, and transitions
- `script.js` — theme preference, copy-to-clipboard behavior, and avatar fallback

## Features

- Nutan’s role, one-line bio, and seven technical skills
- GitHub avatar with an `NG` initials fallback when the image cannot load
- GitHub, LinkedIn, and email links
- Light/dark theme that follows the system preference until a choice is saved in `localStorage`
- Keyboard-operable theme and copy buttons with visible focus styles
- Copy email button with Clipboard API support, a textarea fallback, and an “Email copied” toast
- Responsive card layout with hover and theme transitions

## Open the page

Open `index.html` in a browser. You can double-click the file in File Explorer, or open it with VS Code Live Server. A local server is recommended for consistent `localStorage` and Clipboard API behavior.

## How to test the features

- **Responsive layout:** Open browser DevTools, enable the responsive device toolbar, and set the viewport to 360, 768, and 1440 CSS pixels. Check that the card and all controls fit without horizontal scrolling.
- **Theme:** Clear the `avefold-theme` key from Local Storage and reload; the page should follow the operating-system preference. Toggle the button with a mouse, Enter, or Space. Reload to confirm your selection persists. If no saved choice exists, change the OS theme to confirm the page follows it.
- **Copy email:** Activate **Copy email** with a click or keyboard and paste into a local text field to check the address. The toast should read “Email copied.” To exercise the fallback, use a browser/context without `navigator.clipboard` and activate the button again.
- **Keyboard and labels:** Use Tab and Shift+Tab to move through the theme button and contact controls; check the visible focus outline. Inspect the page with a screen reader or accessibility tree for the main heading, skill list, image name, link names, and status toast.
- **Avatar fallback:** Block the GitHub avatar request or disconnect from the network; the initials `NG` should remain visible.
- **Social links:** Focus each icon link and check its accessible name and destination before opening it.

## Checks run

- Viewed the page in Chrome DevTools responsive mode at **360 × 900**, **768 × 900**, and **1440 × 900**, in both light and dark themes. The card remained centered, skills wrapped cleanly, and no horizontal overflow appeared.
- Toggled both themes and reloaded after each choice; the selected theme persisted. The light theme’s contrast and dark theme’s contrast were both visually reviewed.
- Tabbed through the contact controls, confirmed the focus ring was visible, and activated **Copy email** with Enter. The “Email copied” toast appeared. Mouse activation also showed the toast.
- Inspected Chrome’s accessibility tree: it exposed a main region and heading, labeled profile/skills sections, a skills list, a named avatar image, labeled social links, and the copy button.
- Calculated foreground/background contrast from the CSS palette. WCAG 2.2 SC 1.4.3 sets a **4.5:1** minimum for normal text and **3:1** for large text ([W3C guidance](https://www.w3.org/TR/wcag/#contrast-minimum)). The light muted text was adjusted from `#777783` to `#6d6d78`; the Copy email hover label now uses the high-contrast text color.
- JavaScript syntax check: `node --check script.js` passed.

| Theme | Ink on card | Muted text on card | Accent text on card | Copy hover text on its background |
| --- | ---: | ---: | ---: | ---: |
| Light | 16.00:1 | 5.11:1 | 4.84:1 | 13.92:1 |
| Dark | 14.54:1 | 6.86:1 | 6.76:1 | 12.08:1 |

The focus outline and contact icons also exceed the 3:1 non-text contrast threshold in their tested states. The system-preference path is present in the CSS and JavaScript; changing the operating-system preference and forcing an unavailable Clipboard API were not simulated during this review.

### Browser console note

Chrome DevTools showed six warnings sourced from the MetaMask extension (`chrome-extension://…/contentscript.js`) and one Issues-panel report that a Content Security Policy blocks `eval`. None of the messages linked to this project’s files, and this page does not declare a CSP or call `eval()`. Recheck in a browser profile without extensions to confirm the CSP report is environment-related.

## Limitation and next improvement

The avatar is loaded from GitHub, so the real image depends on network access. The initials fallback keeps the card usable offline. Next, bundle an optimized local profile image and point the avatar to that file.


