import React, { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";

const ScrollUp = () => {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Check if the user has scrolled to the bottom
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 50) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-10 right-10 bg-yellow-400 text-black p-3 rounded-full shadow-lg 
                  transition-opacity duration-500 transform hover:scale-110 
                  ${showButton ? "opacity-100" : "opacity-0 pointer-events-none"}`}
    >
      <FaArrowUp size={24} />
    </button>
  );
};

export default ScrollUp;
