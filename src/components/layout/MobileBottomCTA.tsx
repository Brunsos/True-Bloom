"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";

export function MobileBottomCTA() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const bookingSection = document.getElementById("booking");
    if (!bookingSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(!entry.isIntersecting),
      { threshold: 0.1 }
    );

    observer.observe(bookingSection);
    return () => observer.disconnect();
  }, []);

  if (!isVisible) return null;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm border-t border-border p-3 safe-bottom">
      <Button href="/#booking" size="md" className="w-full text-center">
        Book Free Consultation
      </Button>
    </div>
  );
}
