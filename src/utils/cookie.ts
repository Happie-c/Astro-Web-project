import { COOKIE_CATEGORY } from '@/constants/cookie';

export const urlGoogleAnalyticsAPI = (trackingId: string) =>
  `https://www.googletagmanager.com/gtag/js?id=${trackingId}`;

export const loadGoogleAnalyticsTracking = (trackingId: string) => {
  // Check if a script with the analytics data-cookie-category already exists
  const element = document.querySelector(
    `[data-cookie-category=${COOKIE_CATEGORY.ANALYTICS}]`,
  );

  // If it exists, do not add a duplicate script
  if (element) {
    return;
  }

  const script = document.createElement('script');
  script.type = 'text/plain'; // Mark as plain text until cookies are accepted
  // Assign the category defined in the cookie configuration
  script.setAttribute('data-cookie-category', COOKIE_CATEGORY.ANALYTICS);
  // Inline script to initialize GA with the provided tracking ID
  script.text = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${trackingId}');
  `;

  // Append the script to the DOM so it executes when consent is granted
  document.body.appendChild(script);
};
