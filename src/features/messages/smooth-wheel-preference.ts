import { devicePreference } from "./device-preference";

/** Device-local choice to glide mouse-wheel notches on Mac WebKit, in every
 * scrolling surface. On by default: it never changes trackpad scrolling, and
 * Reduce motion turns it off. */
export const smoothWheelPreference = devicePreference(
  "buzz-smooth-mouse-wheel.v1",
  "buzz-smooth-mouse-wheel-changed",
  true,
);
