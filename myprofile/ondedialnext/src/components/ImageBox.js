import React, { useEffect, useState, useRef } from "react";
import Style from "@/styles/image.module.scss";
import { MapPin, Briefcase, Search, ArrowRight } from "lucide-react";
import CategorySection from "./CategorySection";
import {
  faHouseChimney,
  faDollarSign,
  faUtensils,
  faStethoscope,
  faScaleBalanced,
  faHelmetSafety,
  faCar,
  faTooth,
  faHotel,
  faGraduationCap,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

const ImageBox = () => {
  const [animateCursor] = useState(false);
  const typedRef = useRef(null);

  const banner = {
    background_image: "/images/banner-default.jpg",
    typed_words: [
      "Restaurant",
      "Plot",
      "Apartment",
      "Office",
      "Villa",
      "Shop",
      "Showroom",
      "Warehouse",
      "Clinic",
      "Coworking Space",
    ],
  };

  useEffect(() => {
    const setRealVh = () => {
      if (window.innerWidth >= 1024) {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty("--vh", `${vh}px`);
      }
    };
    setRealVh();
    window.addEventListener("resize", setRealVh);
    return () => window.removeEventListener("resize", setRealVh);
  }, []);

  useEffect(() => {
    if (!banner.typed_words || !Array.isArray(banner.typed_words)) return;

    const words = banner.typed_words;
    let wordIndex = 0;
    let charIndex = 0;
    let typing = true;
    let timeoutId;

    const TYPING_SPEED = 200;
    const DELETING_SPEED = 100;
    const PAUSE_BEFORE_DELETE = 1500;

    const typeEffect = () => {
      const currentWord = words[wordIndex];
      if (!typedRef.current) return;

      if (typing) {
        charIndex++;
        typedRef.current.textContent = currentWord.substring(0, charIndex);
        if (charIndex === currentWord.length) {
          typing = false;
          timeoutId = setTimeout(typeEffect, PAUSE_BEFORE_DELETE);
          return;
        }
      } else {
        charIndex--;
        typedRef.current.textContent = currentWord.substring(0, charIndex);
        if (charIndex === 0) {
          typing = true;
          wordIndex = (wordIndex + 1) % words.length;
        }
      }

      timeoutId = setTimeout(
        typeEffect,
        typing ? TYPING_SPEED : DELETING_SPEED
      );
    };

    typeEffect();
    return () => clearTimeout(timeoutId);
  }, [banner.typed_words]);

  return (
    <div className={Style.Imagebox}>
      <div className={Style.wrapper}>
        <div className={Style.Image}>
          <div className={Style.text}>
            <div className={Style.content}>
              <h2>
                Find a{" "}
                <span
                  ref={typedRef}
                  className={`${Style.typedText} ${
                    animateCursor ? Style.animateCursor : ""
                  }`}
                ></span>{" "}
                Near You
              </h2>

              <div className={Style.searchBoxContainer}>
                <form className={Style.searchBox}>
                  <div className={Style.inputGroup}>
                    <i className="fa-solid fa-location-dot"></i>
                    <input
                      type="text"
                      placeholder="Enter Location"
                      name="location"
                      autoComplete="off"
                    />
                  </div>

                  <div className={Style.inputGroup}>
                    <i className="fa-solid fa-briefcase"></i>
                    <input
                      type="text"
                      placeholder="Enter Category"
                      name="category"
                      autoComplete="off"
                    />
                  </div>

                  <button type="submit" className={Style.searchButton}>
                    <i className="fa-solid fa-magnifying-glass"></i>Search
                  </button>
                </form>
              </div>
              <div className="flex justify-center mt-6">
                <CategorySection
                  icon={faHouseChimney}
                  name={"Real Estate"}
                  slug={"real-estate"}
                />
                <CategorySection
                  icon={faDollarSign}
                  name={"Finance"}
                  slug={"finance"}
                />
                <CategorySection
                  icon={faUtensils}
                  name={"Restaurants"}
                  slug={"restaurants"}
                />
                <CategorySection
                  icon={faStethoscope}
                  name={"Doctors"}
                  slug={"doctors"}
                />
                <CategorySection
                  icon={faScaleBalanced}
                  name={"Lawyers"}
                  slug={"lawyers"}
                />
                <CategorySection
                  icon={faHelmetSafety}
                  name={"Construction"}
                  slug={"construction"}
                />
                <CategorySection
                  icon={faCar}
                  name={"Automotive"}
                  slug={"automotive"}
                />
                <CategorySection
                  icon={faTooth}
                  name={"Dentist"}
                  slug={"dentist"}
                />
                <CategorySection
                  icon={faHotel}
                  name={"Hotels"}
                  slug={"hotels"}
                />
              </div>
              <div className="text-center mt-8">
                <Link href={"/category"}>
                  <button className="text-white font-medium flex items-center gap-2 mx-auto hover:text-yellow-400 transition-colors cursor-pointer">
                    All Categories
                    <ArrowRight className="w-6 h-6 animate-wiggleX" />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageBox;
