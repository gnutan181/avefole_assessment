const page = document.documentElement;
const toggle = document.querySelector("#theme-toggle");
const label = document.querySelector("#theme-label");
const icon = document.querySelector("#theme-icon");
const avatarImage = document.querySelector("#avatar-image");
const themeStorageKey = "avefold-theme";
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

const removeAvatarImage = () => avatarImage.remove();
avatarImage.addEventListener("error", removeAvatarImage);
if (avatarImage.complete && avatarImage.naturalWidth === 0) removeAvatarImage();

function applyTheme(theme) {
  const isDark = theme === "dark";
  page.dataset.theme = theme;
  toggle.setAttribute("aria-pressed", String(isDark));
  toggle.setAttribute("aria-label", "Switch to " + (isDark ? "light" : "dark") + " mode");
  label.textContent = isDark ? "Light mode" : "Dark mode";
  icon.textContent = isDark ? "☀" : "☾";
}

let savedTheme = null;
try {
  const stored = localStorage.getItem(themeStorageKey);
  if (stored === "light" || stored === "dark") savedTheme = stored;
} catch (_) {
  // Storage can be unavailable for some local file browser settings.
}

let hasUserChoice = savedTheme !== null;
applyTheme(savedTheme || (systemTheme.matches ? "dark" : "light"));

const followSystemTheme = (event) => {
  if (!hasUserChoice) applyTheme(event.matches ? "dark" : "light");
};
if (systemTheme.addEventListener) {
  systemTheme.addEventListener("change", followSystemTheme);
} else {
  systemTheme.addListener(followSystemTheme);
}

toggle.addEventListener("click", () => {
  const theme = page.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(theme);
  hasUserChoice = true;
  try {
    localStorage.setItem(themeStorageKey, theme);
  } catch (_) {
    // The selected theme still applies for this page view.
  }
});

const copyEmailButton = document.querySelector("#copy-email");
const emailToast = document.querySelector("#email-toast");
let toastTimeout;

function fallbackCopy(text) {
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.top = "0";
  field.style.left = "0";
  field.style.width = "1px";
  field.style.height = "1px";
  field.style.opacity = "0";
  document.body.appendChild(field);
  field.focus();
  field.select();
  field.setSelectionRange(0, field.value.length);

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch (_) {
    copied = false;
  }
  field.remove();
  copyEmailButton.focus();
  return copied;
}

function showEmailToast(message) {
  emailToast.textContent = message;
  emailToast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => emailToast.classList.remove("is-visible"), 2200);
}

copyEmailButton.addEventListener("click", async () => {
  const email = copyEmailButton.dataset.email;
  let copied = false;

  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(email);
      copied = true;
    } catch (_) {
      copied = fallbackCopy(email);
    }
  } else {
    copied = fallbackCopy(email);
  }

  showEmailToast(copied ? "Email copied" : "Could not copy email");
});


