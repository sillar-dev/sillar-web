"use client";
import { useEffect } from "react";

// Opens the card of a stone over the stone itself, as if it came out of the wall, and inside the window. Without this
// script the card opens in the middle.
export function Lift() {
  useEffect(() => {
    const place = (e: Event) => {
      const card = e.target as HTMLElement;
      if ((e as ToggleEvent).newState !== "open" || !card.classList?.contains("card")) return;
      const stone = document.querySelector(`[popovertarget="${card.id}"]`)?.getBoundingClientRect();
      if (!stone) return;
      const { clientWidth, clientHeight } = document.documentElement;
      const width = Math.min(340, clientWidth - 24);
      const left = Math.max(12, Math.min(stone.left - 6, clientWidth - width - 12));
      // The card grows down from the top of the stone, or up from its foot when there is no room below.
      const up = stone.top + 250 > clientHeight && stone.bottom > 250;
      const origin = Math.max(0, Math.min(width, stone.left + stone.width / 2 - left));
      card.style.cssText = `position: absolute; margin: 0; width: ${width}px; inset: ${scrollY + (up ? stone.bottom + 6 : stone.top - 6)}px auto auto ${scrollX + left}px; --up: ${up ? "-100%" : "0"}; transform-origin: ${origin}px ${up ? "100%" : "0"}`;
    };
    document.addEventListener("beforetoggle", place, true);
    return () => document.removeEventListener("beforetoggle", place, true);
  }, []);
  return null;
}
