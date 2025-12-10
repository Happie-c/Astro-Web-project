import { useEffect, useRef } from 'react';

const ContactUsForm = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 1️⃣ Inject the Pipedrive loader script
    const script = document.createElement('script');
    script.src = 'https://webforms.pipedrive.com/f/loader';
    document.body.appendChild(script);

    // 2️⃣ Watch for the form to be added to the DOM
    const el = containerRef.current;
    if (!el) return;

    setTimeout(() => {
      el.classList.remove('2xl:min-h-225');
    }, 2000);

    return () => script.remove();
  }, []);

  return (
    <div
      ref={containerRef}
      className="pipedriveWebForms flex min-h-225 justify-center"
      data-pd-webforms={import.meta.env.PUBLIC_PIPEDRIVE_WEBFORM_URL}
    />
  );
};

export default ContactUsForm;
