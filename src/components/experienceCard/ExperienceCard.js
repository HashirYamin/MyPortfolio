import React, {useRef, useState} from "react";
import ColorThief from "colorthief";
import "./ExperienceCard.scss";

function DescriptionBullets({descBullets, isDark}) {
  if (!descBullets) {
    return null;
  }

  return descBullets.map((item, index) => (
    <li
      key={`${item}-${index}`}
      className={isDark ? "subTitle dark-mode-text" : "subTitle"}
    >
      {item}
    </li>
  ));
}

export default function ExperienceCard({cardInfo, isDark}) {
  const [bannerColor, setBannerColor] = useState("");
  const imageRef = useRef(null);

  function handleImageLoad() {
    if (!imageRef.current) {
      return;
    }

    try {
      const colorThief = new ColorThief();
      const [red, green, blue] = colorThief.getColor(imageRef.current);

      setBannerColor(`rgb(${red}, ${green}, ${blue})`);
    } catch {
      setBannerColor("");
    }
  }

  return (
    <div className={isDark ? "experience-card-dark" : "experience-card"}>
      <div
        className="experience-banner"
        style={bannerColor ? {backgroundColor: bannerColor} : undefined}
      >
        <div className="experience-blurred_div" />

        <div className="experience-div-company">
          <h5 className="experience-text-company">{cardInfo.company}</h5>
        </div>

        <img
          ref={imageRef}
          crossOrigin="anonymous"
          className="experience-roundedimg"
          src={cardInfo.companylogo}
          alt={`${cardInfo.company} logo`}
          onLoad={handleImageLoad}
        />
      </div>

      <div className="experience-text-details">
        <h5
          className={
            isDark
              ? "experience-text-role dark-mode-text"
              : "experience-text-role"
          }
        >
          {cardInfo.role}
        </h5>

        <h5
          className={
            isDark
              ? "experience-text-date dark-mode-text"
              : "experience-text-date"
          }
        >
          {cardInfo.date}
        </h5>

        <p
          className={
            isDark
              ? "subTitle experience-text-desc dark-mode-text"
              : "subTitle experience-text-desc"
          }
        >
          {cardInfo.desc}
        </p>

        <ul>
          <DescriptionBullets
            descBullets={cardInfo.descBullets}
            isDark={isDark}
          />
        </ul>
      </div>
    </div>
  );
}
