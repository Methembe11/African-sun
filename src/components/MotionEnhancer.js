"use client";

import { useEffect } from "react";

export default function MotionEnhancer() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.classList.add("motion-ready");
    const targets = document.querySelectorAll(
      ".intro-main, .intro-photo, .section-heading, .destination-band, .destination-content, .offer-card, .experience-card, .review-card, .newsletter-section > *, .closing > *"
    );
    targets.forEach((el) => el.setAttribute("data-reveal", ""));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -45px 0px" });
    targets.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      root.classList.remove("motion-ready");
    };
  }, []);
  return null;
}
