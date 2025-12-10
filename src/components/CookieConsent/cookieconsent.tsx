import { useEffect } from 'react';

import * as CookieConsent from 'vanilla-cookieconsent';

import pluginConfig from '@/config/cookie';
import { loadGoogleAnalyticsTracking, urlGoogleAnalyticsAPI } from '@/utils';
import { loadScript } from '@/utils/load-script';
import 'vanilla-cookieconsent/dist/cookieconsent.css';
import './cookieconsent.css';

const CookieConsentModal = () => {
  useEffect(() => {
    // Retrieve the Google Analytics tracking ID from environment variables
    const trackingId = import.meta.env.PUBLIC_GA_TRACKING_ID;

    // Initialize the Cookie Consent plugin with the provided configuration
    CookieConsent.run(pluginConfig);

    // If a tracking ID exists, load the GA script and initialize tracking
    if (trackingId) {
      loadScript(urlGoogleAnalyticsAPI(trackingId)); // Dynamically load the GA script
      loadGoogleAnalyticsTracking(trackingId); // Initialize GA with the tracking ID
    }
  }, []);

  return null;
};

export default CookieConsentModal;
