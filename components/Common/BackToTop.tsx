"use client";
import React, { useState, useEffect } from "react";
import { FiArrowUp } from "react-icons/fi";

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Show "Back to Top" after scrolling down 450px
      if (window.scrollY > 450) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-[9999] w-12 h-12 bg-[#064268] text-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:bg-[#4DB7FF] hover:-translate-y-1 active:scale-90 shadow-[0_10px_25px_rgba(6,66,104,0.3)] hover:shadow-[0_15px_30px_rgba(77,183,255,0.4)]"
          aria-label="Back to Top"
        >
          <FiArrowUp size={24} />
        </button>
      )}
    </>
  );
};

export default BackToTop;

