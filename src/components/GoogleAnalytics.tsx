import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const GoogleAnalytics = () => {
  const location = useLocation();

  useEffect(() => {
    // Initialize Google Analytics
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=G-9C203ZS7LP';
    document.head.appendChild(script);

    script.onload = () => {
      window.gtag = window.gtag || function() {
        (window.gtag.q = window.gtag.q || []).push(arguments);
      };
      window.gtag('js', new Date());
      window.gtag('config', 'G-9C203ZS7LP', {
        send_page_view: false // Disable automatic page views
      });
    };

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  useEffect(() => {
    // Track page views on route changes
    if (window.gtag) {
      window.gtag('config', 'G-9C203ZS7LP', {
        page_path: location.pathname + location.search,
      });
    }
  }, [location]);

  return null;
};

// Add gtag to window type
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
  }
}

export default GoogleAnalytics;