import React, { useState } from "react";
import Style from "@/styles/freeListing.module.scss";
import Link from "next/link";
import FreeListingContent from "./FreeListingContent";

const FreeListing = () => {
  const [isActive, setIsActive] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [accordian, setAccordian] = useState(0);
  const [showQuestion, setShowQuestion] = useState(false);
  const [button, setButton] = useState(true);

  const handleAccordian = (index) => {
    setAccordian((prev) => (prev === index ? null : index));
  };

  const handleQuestion = () => {
    setShowQuestion(true);
    setButton(false);
  };

  return (
    <div className={Style.container}>
      <div className={Style.wrapper}>
        <div className={Style.link}>
          <Link href="/">Home</Link>
          <i className="fa-solid fa-angle-right"></i>
          <span>Free Business Listing</span>
        </div>
        <div className={Style.ListContent}>
          <div className={Style.LeftAside}>
            <h1>
              List Your Business <strong>for FREE</strong>
              <br />& Expand Your Reach!
            </h1>
            <span>
              Boost Your Online Presence & Connect with More Customers
            </span>
            <p>
              Are you a business owner looking to grow your customer base and
              enhance your visibility? List your business for FREE on our local
              search platform and get discovered by thousands of potential
              customers. Whether you&apos;re a small business, a startup, or an
              established brand, a free business listing helps you showcase your
              products and services, respond to customer queries, and build
              trust—all in one place!
            </p>
            <div className={Style.startedButton}>
              <Link href={`/user/signup`}>Get Started</Link>
            </div>
            <div className={Style.ListItem}>
              <ul>
                <li>
                  Expand Your Business Online – <br /> Increase your visibility
                  and attract more leads.
                </li>
                <li>
                  Respond to Reviews & Queries Faster – <br />
                  Engage with customers and build trust.
                </li>
                <li>
                  Showcase Your Products & Services – <br />
                  Highlight what makes your business unique.
                </li>
              </ul>
            </div>
            <div className={Style.policy}>
              <h2>By continuing, you agree to our </h2>
              <Link href="#/">Terms of Use,</Link>
              <Link href="/privacy-policy">Privacy &</Link>
              <Link href="#/">Infringement Policy</Link>
            </div>
          </div>

          <div className={Style.rightAside}>
            <div className={Style.fullListItem}>
              <div className={Style.rightImage}>
                <img
                  src="/img/freelisting-banner.png"
                  alt="Home"
                  loading="lazy"
                />
              </div>
              <div className={Style.rightList}>
                <span className={Style.RightListImage}>
                  <img
                    src="https://akam.cdn.jdmagicbox.com/images/icontent/listingbusiness/Money-Ecommerce.svg"
                    alt="Money"
                    loading="lazy"
                  />
                </span>
                <span className={Style.rightListText}>
                  <b>198 Million+</b>
                  <span>Buyers*</span>
                </span>
              </div>
              <div className={Style.rightList}>
                <span className={Style.RightListImage}>
                  <img
                    src="https://akam.cdn.jdmagicbox.com/images/icontent/listingbusiness/happy.svg"
                    alt="Happy"
                    loading="lazy"
                  />
                </span>
                <span className={Style.rightListText}>
                  <b>590K+</b>
                  <span>Happy Customers</span>
                </span>
              </div>
              <div className={Style.rightList}>
                <span className={Style.RightListImage}>
                  <img
                    src="https://akam.cdn.jdmagicbox.com/images/icontent/listingbusiness/shop.svg"
                    alt="Shop"
                    loading="lazy"
                  />
                </span>
                <span className={Style.rightListText}>
                  <b>46 Million+</b>
                  <span>Businesses Listed</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={Style.successStory}>
        <div className={Style.wrapper}>
          <div className={Style.story}>
            <span>
              <img
                src="https://akam.cdn.jdmagicbox.com/images/icontent/listingbusiness/quoteleft.svg"
                alt="Quote"
                loading="lazy"
                width="100%"
                height="100%"
              />
            </span>
            <h2>Success Stories</h2>
            <h3>590K+ Advertisers</h3>
            <Link href="#/">See All Stories</Link>
          </div>
          <div className={Style.StoryListItem}>
            <div className={Style.storyList}>
              <span>
                <img
                  src="https://mediaassets.cbre.com/-/media/project/cbre/shared-site/headshots/j/a/m/james-carter-695x695.jpg"
                  alt="Client"
                  loading="lazy"
                  width="100%"
                  height="100%"
                />
              </span>
              <div className={Style.VedioIcon}></div>
              <div className={Style.CompanyText}>
                <div className={Style.CompanyDetail}>
                  <h2>James Carter</h2>
                  <h3>Carter Flooring Inc.</h3>
                  <h4>Tile Distributors – USA</h4>
                </div>
                <div className={Style.CompanyBottomText}>
                  <h2>Customer since 12 years</h2>
                  <a href="#/">Visit Business</a>
                </div>
              </div>
            </div>
            <div className={Style.storyList}>
              <span>
                <img
                  src="https://www.icgn.org/sites/default/files/styles/open_graph_image/public/2023-04/Sarah_Thompson_crop_7021.jpg?h=97102f31&itok=VDaOe9kA"
                  alt="Client"
                  loading="lazy"
                  width="100%"
                  height="100%"
                />
              </span>
              <div className={Style.VedioIcon}></div>
              <div className={Style.CompanyText}>
                <div className={Style.CompanyDetail}>
                  <h2>Sarah Thompson</h2>
                  <h3>Glamour Studio</h3>
                  <h4>Makeup Artists</h4>
                </div>
                <div className={Style.CompanyBottomText}>
                  <h2>Customer since 3 years</h2>
                  <Link href="#/">Visit Business</Link>
                </div>
              </div>
            </div>
            <div className={Style.storyList}>
              <span>
                <img
                  src="https://cdn.pixabay.com/photo/2015/01/08/18/29/entrepreneur-593358_1280.jpg"
                  alt="Client"
                  loading="lazy"
                  width="100%"
                  height="100%"
                />
              </span>
              <div className={Style.VedioIcon}></div>
              <div className={Style.CompanyText}>
                <div className={Style.CompanyDetail}>
                  <h2>Michael Lee</h2>
                  <h3>BizAccount Academy (Downtown NY)</h3>
                  <h4>Accounting Training Institutes</h4>
                </div>
                <div className={Style.CompanyBottomText}>
                  <h2>Customer since 6 years</h2>
                  <Link href="#/">Visit Business</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>


      <FreeListingContent
        handleAccordian={handleAccordian}
        accordian={accordian}
        button={button}
        handleQuestion={handleQuestion}
        showQuestion={showQuestion}
        setIsActive={setIsActive}
        inputValue={inputValue}
        isActive={isActive}
        setInputValue={setInputValue}
      />
    </div>
  );
};

export default FreeListing;
