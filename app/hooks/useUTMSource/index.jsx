import { useEffect } from "react";

export default function useUTMSource() {
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const utmKeys = [
        "utm_source",
        "utm_medium",
        "utm_campaign",
        "utm_term",
        "utm_content",
        "utm_id",
      ];

      utmKeys.forEach((key) => {
        const value = params.get(key)?.trim();
        if (value) localStorage.setItem(key, value);
      });

      if (!localStorage.getItem("utm_source")) {
        const referrer = document.referrer;
        if (referrer) {
          const hostname = new URL(referrer).hostname;
          localStorage.setItem("utm_source", hostname);
        } else {
          localStorage.setItem("utm_source", "website");
        }
      }
    } catch {
      localStorage.setItem("utm_source", "website");
    }
  }, []);
}
