import React from "react";
import Style from "@/styles/overlay.module.scss";


const Overlay = ({ onClick }) => {
  return <div className={Style.overLay} onClick={onClick}></div>;
};

export default Overlay;
