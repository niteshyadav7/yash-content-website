import React, { useEffect, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { fetchCategory, fetchSingleListing, fetchStates } from "../redux/Slice";
import { useRouter } from "next/router";
import { getCategoriesFromDB, saveCategoriesToDB } from "../indexDb/categoryDb";
import { getStatesFromDB, saveStatesToDB } from "../indexDb/stateDb";
import Style from "../style/productlanding.module.scss";
import ProductLandingLeft from "./ProductLandingLeft";
import ProductLandingRight from "./ProductLandingRight";
import Article from "@/component/Article";
import Question from "@/component/Question";
import Loader from "@/Loader/Loader";
import { ISingleListing } from "@/redux/Article";
interface IProps {
  singleListingData?: ISingleListing;
  userTitle: string;
  initialBlogs: any[];
}

const ProductLanding: React.FC<IProps> = ({
  singleListingData,
  userTitle,
  initialBlogs,
}) => {
  const dispatch = useAppDispatch();
  const { categoryData, stateData } = useAppSelector((state) => state.detail);
  const baseUrl = "https://backend.onedialusa.com/assets/img/listing/";

  const formattedTitle = useMemo(() => {
    return userTitle
      .replace(/-/g, " ")
      .replace(/\b\w/g, (c: string) => c.toUpperCase());
  }, [userTitle]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const dbCategories = await getCategoriesFromDB();
        if (dbCategories.length) {
          dispatch({
            type: "detail/setCategoryData",
            payload: { categories: dbCategories },
          });
        } else {
          const categoryAction = await dispatch(fetchCategory());
          if (categoryAction.payload?.categories) {
            saveCategoriesToDB(categoryAction.payload.categories);
            dispatch({
              type: "detail/setCategoryData",
              payload: { categories: categoryAction.payload.categories },
            });
          }
        }

        const dbStates = await getStatesFromDB();
        if (dbStates.length) {
          dispatch({
            type: "detail/setCityData",
            payload: { cities: dbStates },
          });
        } else {
          const stateAction = await dispatch(fetchStates());
          if (stateAction.payload?.cities) {
            saveStatesToDB(stateAction.payload.cities);
            dispatch({
              type: "detail/setCityData",
              payload: { cities: stateAction.payload.cities },
            });
          }
        }

        if (!singleListingData && typeof userTitle === "string") {
          await dispatch(fetchSingleListing({ slug: userTitle }));
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
      }
    };

    if (userTitle) {
      fetchData();
    }
  }, [dispatch, userTitle]);

  const getFirstParagraph = (html: string = ""): string => {
    const match = html.match(/<p[^>]*>(.*?)<\/p>/i);
    const content =
      match && match[1] ? match[1] : html.replace(/<[^>]+>/g, "").trim();
    if (!content) return "No content available.";
    return content.split("\n").slice(0, 5).join("\n");
  };

  if (!singleListingData?.listing?.id) {
    return (
      <div className={Style.container}>
        <h1 className={Style.mainHeading}>{formattedTitle}</h1>
        <p>We couldn't find the requested listing. Please try again later.</p>
      </div>
    );
  }

  return (
    <>
      <div className={Style.container}>
        <nav className={Style.breadcrumb}>
          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li> / </li>
            <li>
              <span>{formattedTitle}</span>
            </li>
          </ul>
        </nav>
        <h1
          style={{
            position: "absolute",
            left: "-9999px",
            top: "auto",
            width: "1px",
            height: "1px",
            overflow: "hidden",
          }}
        >
          {formattedTitle}
        </h1>

        <div className={Style.divide}>
          <div className={Style.rightside}>
            <ProductLandingRight
              getFirstParagraph={getFirstParagraph}
              singleListingData={singleListingData}
              userTitle={userTitle}
              baseUrl={baseUrl}
            />
          </div>
          <div className={Style.leftside}>
            <ProductLandingLeft
              singleListingData={singleListingData}
              categoryData={categoryData}
              stateData={stateData}
            />
          </div>
        </div>
        <Article initialBlogs={initialBlogs} />
        <Question />
      </div>
    </>
  );
};

export default ProductLanding;
