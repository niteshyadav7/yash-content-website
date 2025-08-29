import React, { useState } from "react";
import Style from "@/styles/advertis.module.scss";
import Link from "next/link";
// import { FadeInWhenVisible } from "@/common-component/FadeInWhenVisible";
import AdvertisePlan from "./AdvertisePlan";
import AdvertiseContent from "./AdvertiseContent";

const Advertise = () => {
  const [accordian, setAccordian] = useState(null);

  const toggleAccordion = (index) => {
    setAccordian((prevState) => (prevState === index ? null : index));
  };

  return (
    <div className={Style.topdata}>
      <div className={Style.wrapper}>
        <div className={Style.homedata}>
          <Link href="/">Home</Link>
          <span>
            <i className="fa-solid fa-chevron-right"></i>
          </span>
          <p>Advertise Your Business</p>
        </div>

        <div className={Style.bannerdata}>
          <div className={Style.leftdata}>
            <div className={Style.growdata}>
              <img
                src="https://akam.cdn.jdmagicbox.com/images/icontent/listingbusiness/growtxt.svg"
                alt="Grow"
                loading="lazy"
                style={{ width: "100%", height: "100%" }}
              />
              <span>Your Business</span>
            </div>
            <h1>Get More Leads and Drive Your Sales Across the U.S.</h1>
            <div className={Style.startedButton}>
              <Link href="/user/signup">Get Started</Link>
            </div>
            <ul>
              <li>Connect with Local and National Customers</li>
              <li>Track Inquiries and Sales Easily</li>
              <li>Enhance Your Business’s Online Reputation</li>
            </ul>
            <div className={Style.continuingdata}>
              <p>By continuing, you agree to our</p>
              <Link href="#/"> Terms of Use </Link>,{" "}
              <Link href="/privacy-policy"> Privacy </Link> &{" "}
            </div>
          </div>

          <div className={Style.rightdata}>
            <span>
              <img
                src="/img/advertise-banner.png"
                alt="USA Business"
                loading="lazy"
                style={{ width: "100%", height: "100%" }}
              />
            </span>
            <div className={Style.businessdata}>
              <div className={Style.croresdata}>
                <span className={Style.icondata}></span>
                <span>
                  <p>200M+</p>
                  Potential Buyers
                </span>
              </div>
              <div className={Style.lakhdata}>
                <span className={Style.lakhicondata}></span>
                <span>
                  <p>600K+</p>
                  Satisfied Clients
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Stories */}
      <div className={Style.successdata}>
        <div className={Style.success}>
          <div className={Style.successstorie}>
            <span className={Style.successicondata}></span>
            <h2>Success Stories</h2>
            <span className={Style.Advertisersdata}>600K+ Advertisers</span>
            <button className={Style.buttondatabar}>See All Stories</button>
          </div>

          <div className={Style.imgtextdata}>
            <Link href="#/">
              <div className={Style.imgbar}>
                <img
                  src="https://mediaassets.cbre.com/-/media/project/cbre/shared-site/headshots/j/a/m/james-carter-695x695.jpg"
                  alt="John Smith - Client"
                  loading="lazy"
                />
                <span className={Style.videoicon}>
                  <img
                    src="https://akam.cdn.jdmagicbox.com/images/icontent/listingbusiness/vidplayicon.svg"
                    alt="Video play icon"
                    loading="lazy"
                  />
                </span>
              </div>
              <div className={Style.textdata}>
                <h2>John Smith</h2>
                <p>Smith’s Auto Repair</p>
                <span>Auto Repair & Maintenance</span>
                <div className={Style.customerdata}>Customer for 8 years</div>
                <div className={Style.visitdata}>Visit Business</div>
              </div>
            </Link>

            <Link href="#/">
              <div className={Style.imgbar}>
                <img
                  src="https://www.icgn.org/sites/default/files/styles/open_graph_image/public/2023-04/Sarah_Thompson_crop_7021.jpg?h=97102f31&itok=VDaOe9kA"
                  alt="Emily Johnson - Client"
                  loading="lazy"
                />
                <span className={Style.videoicon}>
                  <img
                    src="https://akam.cdn.jdmagicbox.com/images/icontent/listingbusiness/vidplayicon.svg"
                    alt="Video play icon"
                    loading="lazy"
                  />
                </span>
              </div>
              <div className={Style.textdata}>
                <h2>Emily Johnson</h2>
                <p>GlowUp Studio</p>
                <span>Beauty & Skincare Services</span>
                <div className={Style.customerdata}>Customer for 3 years</div>
                <div className={Style.visitdata}>Visit Business</div>
              </div>
            </Link>

            <Link href="#/">
              <div className={Style.imgbar}>
                <img
                  src="https://cdn.pixabay.com/photo/2015/01/08/18/29/entrepreneur-593358_1280.jpg"
                  alt="Robert Lee - Client"
                  loading="lazy"
                />
                <span className={Style.videoicon}>
                  <img
                    src="https://akam.cdn.jdmagicbox.com/images/icontent/listingbusiness/vidplayicon.svg"
                    alt="Video play icon"
                    loading="lazy"
                  />
                </span>
              </div>
              <div className={Style.textdata}>
                <h2>Robert Lee</h2>
                <p>Excel Accounting Academy</p>
                <span>Professional Training Services</span>
                <div className={Style.customerdata}>Customer for 5 years</div>
                <div className={Style.visitdata}>Visit Business</div>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className={Style.Justdialdata}>
        <h2>One Dial Helps You Succeed Across the U.S.</h2>
        <div className={Style.adsdata}>
          <div className={Style.firstadsdata}>
            <img
              src="https://img.freepik.com/free-vector/accurate-marketing-strategy-content-creation-distribution-target-audience-identification-brand-promotion-smm-expert-analyses-user-behaviour-stats_335657-862.jpg?semt=ais_hybrid&w=740"
              alt="New User"
              loading="lazy"
            />
            <p>
              Promote Your Brand <br />
              to New Customers
            </p>
          </div>
          <div className={Style.firstadsdata}>
            <img
              src="https://png.pngtree.com/png-vector/20220613/ourmid/pngtree-revenue-flat-vector-illustration-png-image_5066518.png"
              alt="Grow Revenue"
              loading="lazy"
            />
            <p>
              Expand Your <br />
              Revenue
            </p>
          </div>
          <div className={Style.firstadsdata}>
            <img
              src="https://png.pngtree.com/png-clipart/20230824/original/pngtree-attraction-customers-attract-customer-social-picture-image_8408399.png"
              alt="More Customers"
              loading="lazy"
            />
            <p>
              Attract More <br />
              Local Customers
            </p>
          </div>
        </div>
      </div>

      <AdvertisePlan />
      <AdvertiseContent
        accordian={accordian}
        toggleAccordion={toggleAccordion}
      />
    </div>
  );
};

export default Advertise;
