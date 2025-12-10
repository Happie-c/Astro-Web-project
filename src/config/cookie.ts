const pluginConfig = {
  categories: {
    necessary: {
      enabled: true, // Always enabled by default
      readOnly: true, // Cannot be disabled by the user (required for site functionality)
    },
    analytics: {
      enabled: true, // Optional category for analytics cookies
    },
  },

  language: {
    default: 'en', // Default language for the consent modal
    translations: {
      en: {
        consentModal: {
          title: 'We use cookies',
          description:
            'We respect your privacy.<br />We use cookies to operate this website, improve usability, personalize your experience, and improve our marketing. Your privacy is important to us, and we will never sell your data.',

          acceptAllBtn: 'Accept all', // Button text for accepting all cookies
          acceptNecessaryBtn: 'Reject all', // Button text for rejecting optional cookies
        },
        preferencesModal: {
          sections: [], // Placeholder for detailed category descriptions/settings
        },
      },
    },
  },
};

export default pluginConfig;
