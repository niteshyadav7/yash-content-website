import React from "react";
import Style from "@/styles/advertis.module.scss";
import Link from "next/link";

const AdvertiseContent = ({ accordian, toggleAccordion }) => {
  return (
    <>
      <div className={Style.Featuresdata}>
        <h2>Powerful Tools to Help Your U.S. Business Thrive</h2>
        <div className={Style.Featuresimgicon}>
          <div className={Style.Featuresfirstdata}>
            <span>🌟</span>
            <div className={Style.featuresicondata}>
              <h2>Top-Ranked Listings</h2>
              <p>Increase visibility on search platforms across the U.S.</p>
            </div>
          </div>
          <div className={Style.Featuresfirstdata}>
            <span>🔹</span>
            <div className={Style.featuresicondata}>
              <h2>Verified Business Badge</h2>
              <p>Build credibility with a verified U.S. business profile.</p>
            </div>
          </div>
          <div className={Style.Featuresfirstdata}>
            <span>📚</span>
            <div className={Style.featuresicondata}>
              <h2>Online Catalog</h2>
              <p>
                Showcase your services and products to a nationwide audience.
              </p>
            </div>
          </div>
          <div className={Style.Featuresfirstdata}>
            <span>🏅</span>
            <div className={Style.featuresicondata}>
              <h2>Trust Stamp</h2>
              <p>Highlight your business integrity with a trust badge.</p>
            </div>
          </div>
          <div className={Style.Featuresfirstdata}>
            <span>💳</span>
            <div className={Style.featuresicondata}>
              <h2>Secure Payment Integration</h2>
              <p>Accept credit cards, ACH, and PayPal with ease.</p>
            </div>
          </div>
          <div className={Style.Featuresfirstdata}>
            <span>📱</span>
            <div className={Style.featuresicondata}>
              <h2>Mobile Banner Ads</h2>
              <p>Reach potential U.S. customers on their smartphones.</p>
            </div>
          </div>
          <div className={Style.Featuresfirstdata}>
            <span>🎯</span>
            <div className={Style.featuresicondata}>
              <h2>Smart Lead Manager</h2>
              <p>Track and convert leads efficiently with our CRM tools.</p>
            </div>
          </div>
          <div className={Style.Featuresfirstdata}>
            <span>🖥️</span>
            <div className={Style.featuresicondata}>
              <h2>Website Display Ads</h2>
              <p>
                Advertise on high-traffic competitor listings and directories.
              </p>
            </div>
          </div>
          <div className={Style.Featuresfirstdata}>
            <span>🔎</span>
            <div className={Style.featuresicondata}>
              <h2>Competitor Insights</h2>
              <p>Understand market trends and outperform your rivals.</p>
            </div>
          </div>
        </div>
      </div>

      <div className={Style.benifit}>
        <h2>Additional Benefits Tailored for U.S. Businesses</h2>
        <ul>
          <li>
            <span>🌐</span>
            Custom U.S. Business Website – Build your online brand with a
            professional domain.
          </li>
          <li>
            <span>📞</span>
            Priority Customer Support – Get expert help when you need it.
          </li>
        </ul>
      </div>

      <div className={Style.stradegy}>
        <h2>Smart Strategies to Grow in the American Market</h2>
        <ul>
          <li>
            <span>✔</span>
            Choose Relevant Business Categories for Wider Reach
          </li>
          <li>
            <span>✔</span>
            Manage and Respond to Online Reviews Effectively
          </li>
          <li>
            <span>✔</span>
            Use Lead Management Tools to Drive Conversions
          </li>
          <li>
            <span>💡</span>
            Get Started Today and Accelerate Your Business Growth!
          </li>
        </ul>
      </div>

      <div className={Style.Maximisedata}>
        <div className={Style.Justdialadsdata}>
          <h2>Learn How to Maximize Your Business Listings</h2>
          <div className={Style.mobiledata}>
            <div className={Style.mobilefirstdata}>
              <div className={Style.firstimgdata}>
                <img
                  src="https://www.justdial.com/Advertise/_next/image?url=https%3A%2F%2Fakam.cdn.jdmagicbox.com%2Fimages%2Ficontent%2Flistingbusiness%2Frightcat%402x.png&w=1080&q=75"
                  alt="Right Category"
                  loading="lazy"
                  width="100%"
                  height="100%"
                />
              </div>
              <div className={Style.mobiletextdata}>
                <b>Pick the Right Business Category</b>
                <a href="#/">
                  Learn More <span className={Style.rightarrow}></span>
                </a>
              </div>
            </div>

            <div className={Style.mobilefirstdata}>
              <div className={Style.firstimgdata}>
                <img
                  src="https://www.justdial.com/Advertise/_next/image?url=https%3A%2F%2Fakam.cdn.jdmagicbox.com%2Fimages%2Ficontent%2Flistingbusiness%2Fcustomerreview%402x.png&w=1080&q=75"
                  alt="Customer Review"
                  loading="lazy"
                  width="100%"
                  height="100%"
                />
              </div>
              <div className={Style.mobiletextdata}>
                <b>Responding to U.S. Customer Reviews</b>
                <a href="#/">
                  Learn More <span className={Style.rightarrow}></span>
                </a>
              </div>
            </div>

            <div className={Style.mobilefirstdata}>
              <div className={Style.firstimgdata}>
                <img
                  src="https://www.justdial.com/Advertise/_next/image?url=https%3A%2F%2Fakam.cdn.jdmagicbox.com%2Fimages%2Ficontent%2Flistingbusiness%2Fleads_management_img.png&w=1080&q=75"
                  alt="Lead Management"
                  loading="lazy"
                  width="100%"
                  height="100%"
                />
              </div>
              <div className={Style.mobiletextdata}>
                <b>
                  Optimize Lead Management
                  <br /> for More Sales
                </b>
                <Link href="#/">
                  Learn More <span className={Style.rightarrow}></span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={Style.gotdata}>
        <h2>Got Questions?</h2>
        <div className={Style.accordiandata}>
          {[
            {
              title:
                "What benefits will I get from a paid listing on One Dial?",
              content:
                "Paid listings improve visibility in U.S. searches, drive more customer traffic, and boost credibility and sales growth.",
            },
            {
              title: "How can I choose the best paid plan for my business?",
              content:
                "Higher-tier plans offer greater exposure. Start with a standard or premium plan, and upgrade as your business expands.",
            },
            {
              title:
                "What are the advantages of upgrading, and how do plans differ?",
              content:
                "Premium plans offer up to 3x more visibility than the standard plan, maximizing your ROI and customer reach.",
            },
            {
              title: "What payment methods are accepted?",
              content:
                "We accept all major U.S. credit/debit cards, PayPal, and ACH transfers. Payments can be monthly or annually.",
            },
            {
              title: "Can I upgrade my plan later?",
              content:
                "Absolutely. You can upgrade or modify your plan anytime to suit your evolving business needs.",
            },
            {
              title:
                "Can I target customers in specific U.S. states or regions?",
              content:
                "Yes, you can choose to receive leads and impressions from your desired geographic areas.",
            },
            {
              title: "Can I pause and resume my campaign later?",
              content:
                "Campaign pausing is currently not available. We recommend starting when you're ready for continuous exposure.",
            },
            {
              title: "Will my monthly payment change over time?",
              content:
                "Your monthly rate will remain fixed unless you make upgrades or purchase add-ons.",
            },
            {
              title: "What is the minimum contract duration?",
              content: "All paid plans require a 12-month minimum commitment.",
            },
          ].map((item, index) => (
            <div key={index} className={Style.justdaildatabar}>
              <h2
                className={`${Style.accordion} ${
                  accordian === index ? Style.active : ""
                }`}
                onClick={() => toggleAccordion(index)}
              >
                {item.title}
              </h2>
              {accordian === index && (
                <p className={Style.panel}>{item.content}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default AdvertiseContent;
