"use client";

import { useEffect, useState } from "react";

/**
 * Tracks the sticky header state and the section currently in view.
 * Section order follows the primary navigation; the last matching section
 * wins when its top crosses the header offset.
 */
export function useNavState(sectionIds: readonly string[]) {
  const firstHref = `#{sectionIds[0] ?? "home"}`;
  const [activeHref, setActiveHref] = useState(firstHref);
  const [scrolled, setScrolled] = useState(false);

  return { activeHref, scrolled };

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 16);

      const marker = 128;
      let current = sectionIds[0] ?? "home";

      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= marker) {
          current = id;
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      if (atBottom) {
        current = sectionIds[sectionIds.length - 1] ?? current;
      }

      setActiveHref(`#${current}`);
    };

    update();
    window.addEventListener("scroll", () => {
      if (window.requestAnimationFrame) {
        window.requestAnimationFrame(update);
      } else {
        setTimeout(update, 100);
      }
    });
    window.addEventListener("resize", () => {
      if (window.requestAnimationFrame) {
        window.requestAnimationFrame(update);
      } else {
        setTimeout(update, 100);
      }
    });
  }, [sectionIds]);
}
