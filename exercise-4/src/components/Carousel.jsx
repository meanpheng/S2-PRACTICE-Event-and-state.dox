import React, { useState } from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";

export const Carousel = ({ images }) => {
  // State to manage current image
  const [current, setCurrent] = useState(0);

  // Click right → next image
  function nextImage() {
    if (current === images.length - 1) {
      setCurrent(0); // go back to first image
    } else {
      setCurrent(current + 1);
    }
  }

  // Click left → previous image
  function prevImage() {
    if (current === 0) {
      setCurrent(images.length - 1); // go to last image
    } else {
      setCurrent(current - 1);
    }
  }

  return (
    <div className="carousel">
      <BsArrowLeftCircleFill
        className="arrow arrow-left"
        onClick={prevImage}
      />

      {/* Display current image */}
      <img
        src={images[current].src}
        alt={images[current].alt}
        className="slide"
      />

      <BsArrowRightCircleFill
        className="arrow arrow-right"
        onClick={nextImage}
      />
    </div>
  );
};
