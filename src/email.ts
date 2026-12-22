// =====================================================================
// EMAIL ADDRESS, away from simple spam bots.
// The address is never written in plain text, neither in the code nor in the prerendered pages:
// the browser decodes it, and visitors see a normal link they can click and copy.
// This stops bots that only read the source, not those that run JavaScript.
// =====================================================================
import { profile } from './data/profile';
import { isPrerender } from './prerender';

export const decodeEmail = () => atob(profile.emailEncoded);

// Undefined while pages are being prerendered: the saved HTML gets a link without address
export const email = isPrerender ? undefined : decodeEmail();
export const emailHref = email && `mailto:${email}`;
