export function isMobileDevice() {
  // Chrome, Edge, and other Chromium browsers
  const uaData = (
    navigator as Navigator & { userAgentData?: { mobile: boolean } }
  ).userAgentData;
  if (uaData) return uaData.mobile;

  // Safari and Firefox: no userAgentData, so check the user agent and the touch screen
  const isMobileUA = /Android|iPhone|iPod/i.test(navigator.userAgent);
  const hasTouchOnly = window.matchMedia("(pointer: coarse)").matches;
  return isMobileUA || (hasTouchOnly && window.innerWidth < 768);
}
