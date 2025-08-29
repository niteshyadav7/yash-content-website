import React from "react";
import Style from "@/styles/advertis.module.scss";

const AdvertisePlan = () => {
  return (
    <>
      <div className={Style.Plansdata}>
        <div className={Style.plans}>
          <div className={Style.searchdata}>
            <h2>Advertising Plans</h2>
            <p>
              These are the available plans for your
              <br />
              selected category. Choose a plan and
              <br />
              grow your business in the U.S. market.
            </p>

            {/* Features List */}
            {[
              { title: "Search Visibility", icon: "premium_listing_icon_new" },
              { title: "Online Catalogue", icon: "online_catalogue_icon_new" },
              { title: "Payment Solutions", icon: "payment_icon_new" },
              { title: "Smart Lead System", icon: "smart_lead_icon_new" },
              {
                title: "Competitor Analysis",
                icon: "competitor_analysis_icon_new",
              },
              {
                title: "Premium Customer Support",
                icon: "premium_customer_support_icon_new",
              },
              {
                title: "Verified Business Seal",
                icon: "verified_seal_icon_new",
              },
              { title: "Trust Stamp", icon: "trust_icon_new" },
              {
                title: "Business Rating Certificate",
                icon: "Jd_rating_certificate",
              },
            ].map((item, i) => (
              <div className={Style.pricingdata} key={i}>
                <div className={Style.imgdata}>
                  <img
                    src={`https://akam.cdn.jdmagicbox.com/images/icontent/listingbusiness/${item.icon}.svg`}
                    alt={item.title}
                    loading="lazy"
                    width="100%"
                    height="100%"
                  />
                </div>
                <div className={Style.searchdata}>
                  <h4>{item.title}</h4>
                  <span className={Style.deletedata}></span>
                </div>
              </div>
            ))}
          </div>

          {/* Pricing Plans */}
          <div className={Style.pricedata}>
            {[
              {
                name: "Basic",
                originalPrice: 1.99,
                discount: "25% Off",
                finalPrice: 1.49,
                boost: "1x",
                featureFlags: [
                  true,
                  true,
                  true,
                  true,
                  true,
                  true,
                  false,
                  false,
                  false,
                ],
              },
              {
                name: "Premium",
                originalPrice: 2.99,
                discount: "25% Off",
                finalPrice: 2.24,
                boost: "2x",
                featureFlags: [
                  true,
                  true,
                  true,
                  true,
                  true,
                  true,
                  true,
                  false,
                  false,
                ],
              },
              {
                name: "Pro",
                originalPrice: 3.99,
                discount: "25% Off",
                finalPrice: 2.99,
                boost: "3x",
                featureFlags: [
                  true,
                  true,
                  true,
                  true,
                  true,
                  true,
                  true,
                  true,
                  false,
                ],
              },
            ].map((plan, i) => (
              <div className={Style.firstdata} key={i}>
                <div className={Style.standeard}>
                  <h2>{plan.name}</h2>
                  <div className={Style.rupeydata}>
                    <p>$</p>
                    <p>{plan.originalPrice.toFixed(2)}</p>
                    <p>/ Day</p>
                  </div>
                  <div className={Style.presentagedata}>
                    <h3>{plan.discount}</h3>
                  </div>
                  <div className={Style.numberdata}>
                    <span className={Style.numdata}>$</span>
                    {plan.finalPrice.toFixed(2)}
                    <span className={Style.daydata}>/Day</span>
                  </div>
                </div>
                <div className={Style.numdatabar}>
                  <div className={Style.onexdata}>
                    <h2>{plan.boost}</h2>
                  </div>
                  {plan.featureFlags.map((enabled, idx) => (
                    <div className={Style.onexdata} key={idx}>
                      <span className={enabled ? "" : Style.crossdata}></span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default AdvertisePlan;
