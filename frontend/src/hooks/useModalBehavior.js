import { useEffect, useRef } from "react";

/**
 * Shared behaviour for popups / drawers:
 *  - closes on the Escape key
 *  - locks background page scrolling while open (important on phones/tablets,
 *    otherwise the page behind the modal scrolls instead of the modal)
 */
export default function useModalBehavior(isOpen, onClose) {
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKey = (event) => {
      if (event.key === "Escape") onCloseRef.current?.();
    };

    const body = document.body;
    const previousOverflow = body.style.overflow;
    body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen]);
}
