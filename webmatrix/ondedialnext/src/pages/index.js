import Body from "@/components/Body";
import Header from "@/components/Header";
import ImageBox from "@/components/ImageBox";
import React from "react";

const index = ({ cityId }) => {
  return (
    <>
      <ImageBox cityId={cityId} />
      <Body cityId={cityId} />
    </>
  );
};

export default index;
