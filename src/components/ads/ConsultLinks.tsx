"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { site } from "@/content/home";
import { track, trackCustom } from "./track";

/** Every booking button on the ad page: scrolls to the calendar lower down, so nobody leaves the page. */
export function BookLink({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <a href="#book" onClick={() => trackCustom("BookConsultClick")} className={`btn btn-gold ${className}`}>
      {children}
    </a>
  );
}

export function CallLink({ className = "" }: { className?: string }) {
  return (
    <a href={site.phoneHref} onClick={() => track("Contact")} className={className}>
      {site.phone}
    </a>
  );
}

/** Phone-only button bar. Hidden at the top (the hero has its own button) and while the calendar is on screen. */
export function StickyBook() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const book = document.getElementById("book");
      const reached = book ? book.getBoundingClientRect().top < window.innerHeight * 0.8 : false;
      setShow(window.scrollY > 560 && !reached);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          exit={{ y: "110%" }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 bg-night px-4 pt-3 lg:hidden"
          style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
        >
          <BookLink className="w-full">Book my free consult</BookLink>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
