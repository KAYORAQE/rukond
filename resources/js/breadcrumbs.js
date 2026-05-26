// Centralized breadcrumb images store (client-side, persisted in localStorage)
const DEFAULT = '/assets/images/inner-pages/breadcum-bg.png';

const DEFAULTS = {
  About: DEFAULT,
  'Auth/Login': DEFAULT,
  'Auth/Register': DEFAULT,
  'Main/Products': '/assets/images/inner-pages/breadcum-bg.png',
  'Policy/PersonalDataPolicy': DEFAULT,
  'Policy/PrivacyPolicy': DEFAULT,
  'Profile/Index': DEFAULT,
  'Wishlist/Index': DEFAULT,
  'Cart/Empty': DEFAULT,
  'Main/Faq': DEFAULT,
};

function storageKey() { return 'site:breadcrumb:images'; }

function readStore() {
  try {
    const raw = localStorage.getItem(storageKey());
    return raw ? JSON.parse(raw) : {};
  } catch (e) { return {}; }
}

function writeStore(obj) {
  try { localStorage.setItem(storageKey(), JSON.stringify(obj || {})); } catch (e) {}
}

export function listPages() {
  return Object.keys(DEFAULTS).map(k => ({ key: k, label: k }));
}

export function getBreadcrumbImage(key) {
  try {
    // Prefer server-provided breadcrumbs if available via Inertia props
    try {
      if (typeof window !== 'undefined' && window.page && window.page.props && window.page.props.breadcrumbs) {
        const server = window.page.props.breadcrumbs;
        if (server && server[key]) return server[key];
      }
    } catch (e) {}

    const s = readStore();
    if (s && s[key]) return s[key];
  } catch (e) {}
  return DEFAULTS[key] || DEFAULT;
}

export function setBreadcrumbImage(key, url) {
  if (!key) return;
  try {
    const s = readStore();
    s[key] = url;
    writeStore(s);
    return true;
  } catch (e) { return false; }
}

export function getAll() {
  // Merge server-provided breadcrumbs (if present) with defaults and local store
  const server = (typeof window !== 'undefined' && window.page && window.page.props && window.page.props.breadcrumbs) ? window.page.props.breadcrumbs : {};
  const s = readStore();
  const out = {};
  Object.keys(DEFAULTS).forEach(k => { out[k] = (server && server[k]) || (s && s[k]) || DEFAULTS[k]; });
  return out;
}

export default {
  listPages, getBreadcrumbImage, setBreadcrumbImage, getAll
};
