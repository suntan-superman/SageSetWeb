import { getAnalytics, isSupported, logEvent, setAnalyticsCollectionEnabled } from 'firebase/analytics';
import { app } from '../config/firebase.js';
import { CONSENT_CHANGED_EVENT, isAnalyticsAllowed, readConsentPreferences } from './consentPreferences.js';

const SAFE_EVENTS = new Set(['page_view', 'sign_up', 'login', 'begin_checkout', 'onboarding_complete', 'select_content']);
let analyticsPromise;
let lastPageKey = null;
let consentListenerInstalled = false;

function safeParameters(parameters = {}) {
  const safe = {};
  for (const [key, value] of Object.entries(parameters)) {
    if (!/^[a-z][a-z0-9_]{0,39}$/i.test(key)) continue;
    if (!['string', 'number', 'boolean'].includes(typeof value)) continue;
    safe[key] = typeof value === 'string' ? value.slice(0, 100) : value;
  }
  return safe;
}

async function analyticsInstance() {
  if (!isAnalyticsAllowed(readConsentPreferences())) return null;
  analyticsPromise ??= isSupported().then((supported) => supported ? getAnalytics(app) : null).catch(() => null);
  const analytics = await analyticsPromise;
  if (analytics) setAnalyticsCollectionEnabled(analytics, true);
  if (!consentListenerInstalled && typeof window !== 'undefined') {
    consentListenerInstalled = true;
    window.addEventListener(CONSENT_CHANGED_EVENT, async () => {
      const instance = await analyticsPromise;
      if (instance) setAnalyticsCollectionEnabled(instance, isAnalyticsAllowed(readConsentPreferences()));
    });
  }
  return analytics;
}

export async function trackGoogleAnalyticsEvent(eventName, parameters = {}) {
  if (!SAFE_EVENTS.has(eventName)) return { sent: false, reason: 'event_not_allowed' };
  const analytics = await analyticsInstance();
  if (!analytics) return { sent: false, reason: 'analytics_consent_not_granted' };
  logEvent(analytics, eventName, safeParameters(parameters));
  return { sent: true };
}

export async function trackGooglePageView(pathname) {
  const normalized = String(pathname || '/').split(/[?#]/, 1)[0] || '/';
  if (normalized.startsWith('/admin')) return { sent: false, reason: 'admin_route' };
  if (lastPageKey === normalized) return { sent: false, reason: 'duplicate_suppressed' };
  const result = await trackGoogleAnalyticsEvent('page_view', {
    page_path: normalized,
    page_location: `${globalThis.location?.origin ?? 'https://sagesetfitness.com'}${normalized}`,
    page_title: globalThis.document?.title ?? 'SageSet'
  });
  if (result.sent) lastPageKey = normalized;
  return result;
}
