/**
 * Dynamically loads an external script if it has not already been added.
 *
 * @param url - The script source URL
 * @param callback - Optional function executed once the script has loaded
 */
export const loadScript = (url: string, callback?: () => void): void => {
  // Check if the script is already present in the DOM
  const existScript: HTMLScriptElement | null = document.querySelector(
    `script[src="${url}"]`,
  );

  if (existScript) {
    // If script already exists, immediately run the callback
    callback?.();
    return;
  }

  // Create a new script element
  const script: HTMLScriptElement = document.createElement('script');
  script.src = url;
  script.async = true;

  // Attach callback when script is loaded
  if (callback) {
    script.onload = callback;
  }

  // Append script to the document body
  document.body.appendChild(script);
};
