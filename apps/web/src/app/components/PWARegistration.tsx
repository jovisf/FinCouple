"use client";

import { useEffect } from "react";

export default function PWARegistration() {
  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then((reg) => {
          console.log("[PWA] Service Worker registered successfully with scope:", reg.scope);

          // Handle browser online event to trigger immediate sync
          const handleOnline = () => {
            console.log("[PWA] Client is online. Requesting service worker to sync...");
            if (reg.active) {
              reg.active.postMessage({ type: "SYNC_NOW" });
            }
          };

          window.addEventListener("online", handleOnline);
          return () => {
            window.removeEventListener("online", handleOnline);
          };
        })
        .catch((err) => {
          console.error("[PWA] Service Worker registration failed:", err);
        });
    }
  }, []);

  return null;
}
