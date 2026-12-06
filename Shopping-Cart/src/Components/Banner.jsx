import React from "react";
import bannerImage from "../assets/NewBanner.png";
const Banner = () => {
  return (
    <>
      <div className="banner-parent">
        <section className="Banner">
          <img src={bannerImage} alt="Tech Gadget Feast" />
        </section>
      </div>
    </>
  );
};

export default Banner;
