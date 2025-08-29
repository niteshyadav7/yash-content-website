import React from "react";
import Style from "@/styles/freeListing.module.scss";
import Link from "next/link";

const FreeListingContent = ({
  handleAccordian,
  accordian,
  button,
  handleQuestion,
  showQuestion,
  setIsActive,
  inputValue,
  isActive,
  setInputValue,
}) => {
  return (
    <>
      <div className={Style.Profile}>
        <h2>How to Make Your Business Profile Stand Out</h2>
        <ul>
          <li>
            <span>✔ </span>
            Add High-Quality Images & Descriptions – Attract more attention.
          </li>
          <li>
            <span>✔</span> Encourage & Respond to Customer Reviews – Build
            credibility.
          </li>
          <li>
            <span>✔</span> Keep Your Contact Information Updated – Ensure
            seamless communication.
          </li>
        </ul>
      </div>

      <div className={Style.bussiness}>
        <h2>How to List Your Business for FREE in 3 Easy Steps</h2>
        <p>
          Getting your business listed on our local search platform is quick and
          hassle-free. Follow these simple steps to start attracting more
          customers today!
        </p>
        <ul>
          <li>
            <span>Step 1: Sign Up & Enter Your Business Details</span>
            <h2>Click on &quot;List Your Business for Free.&quot;</h2>
            <h2>
              Fill in details like business name, category, address, contact
              info, and website.
            </h2>
            <h2>
              Add a brief description to let customers know what you offer.
            </h2>
          </li>
          <li>
            <span>Step 2: Verify & Optimize Your Profile</span>
            <h2>Complete the verification process via phone, email, or OTP.</h2>
            <h2>
              Upload high-quality images of your storefront, products, or
              services.
            </h2>
            <h2>
              Make sure your business hours and contact info are accurate.
            </h2>
          </li>
          <li>
            <span>Step 3: Get Listed & Start Growing</span>
            <h2>Once verified, your business listing will go live.</h2>
            <h2>Customers can now find, contact, and review your business.</h2>
            <h2>Keep your profile updated and active to reach more people!</h2>
          </li>
        </ul>
      </div>

      <div className={Style.Question}>
        <div className={Style.wrapper}>
          <div className={Style.title}>
            <h2>Got a question?</h2>
          </div>
          <div className={Style.QuestionContent}>
            {[
              {
                q: "How do I list my business for free?",
                a: "Click on “List Your Business for Free”, enter your business details, verify your account, and your listing will go live.",
              },
              {
                q: "What are the benefits of a free business listing?",
                a: "You’ll increase visibility, attract more customers, showcase services, and manage customer reviews and questions.",
              },
              {
                q: "How can I improve my business listing?",
                a: "Use high-quality images, detailed descriptions, and update contact info regularly. Respond to customer feedback too!",
              },
              {
                q: "Can I edit my business information after listing?",
                a: "Yes! You can log in anytime to update your business name, address, phone number, and more.",
              },
              showQuestion && {
                q: "How will customers find my business?",
                a: "Customers find you through relevant keyword searches in your area. Optimized listings with good reviews rank higher.",
              },
            ]
              .filter(Boolean)
              .map((item, i) => (
                <div key={i} className={Style.OuestionNumber}>
                  <h2
                    onClick={() => handleAccordian(i + 1)}
                    className={`${accordian === i + 1 ? Style.accordian : ""}`}
                  >
                    {item.q}
                  </h2>
                  <div
                    className={`${Style.QuestionText} ${
                      accordian === i + 1 ? Style.accordian : ""
                    }`}
                  >
                    <p>{item.a}</p>
                  </div>
                </div>
              ))}
          </div>
          {button && (
            <div className={Style.button}>
              <button onClick={handleQuestion}>View More Questions</button>
            </div>
          )}
        </div>
      </div>

      <div className={Style.BussinessProfile}>
        <div className={Style.wrapper}>
          <div className={Style.title}>
            <h2>
              Learn How to Make Your Business Profile Look More Professional
            </h2>
          </div>
          <div className={Style.ProfileContent}>
            {[
              {
                img: "https://www.justdial.com/Free-Listing/_next/image?url=https%3A%2F%2Fakam.cdn.jdmagicbox.com%2Fimages%2Ficontent%2Flistingbusiness%2Fessintialbusiness2x.png&w=640&q=75",
                title: "How to Fill in the Essential Business Information",
              },
              {
                img: "https://www.justdial.com/Free-Listing/_next/image?url=https%3A%2F%2Fakam.cdn.jdmagicbox.com%2Fimages%2Ficontent%2Flistingbusiness%2Frightcat%402x.png&w=640&q=75",
                title: "The Art of Selecting the Right Categories",
              },
              {
                img: "https://www.justdial.com/Free-Listing/_next/image?url=http%3A%2F%2Fakam.cdn.jdmagicbox.com%2Fimages%2Ficontent%2Flistingbusiness%2Fcustomerreview%402x.png&w=640&q=75",
                title: "How to Respond to Customer Reviews and Questions",
              },
            ].map((item, idx) => (
              <div className={Style.ProfileDetail} key={idx}>
                <span>
                  <img
                    src={item.img}
                    alt="Content"
                    loading="lazy"
                    width="100%"
                    height="100%"
                  />
                </span>
                <h2>
                  {item.title}
                  <strong>
                    Learn More <i className="fa-solid fa-arrow-right"></i>
                  </strong>
                </h2>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={Style.BussinessList}>
        <div className={Style.wrapper}>
          <div className={Style.title}>
            <h2>List Your Business for FREE Today</h2>
            <p>Your Local Search Starts Here</p>
          </div>
          <div className={Style.startedButton}>
            <Link href={`/user/signup`}>Get Started</Link>
          </div>
          <div className={Style.policy}>
            <h2>By continuing, you agree to our </h2>
            <Link href="#/">Terms of Use, </Link>
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="#/"> & Infringement Policy</Link>
          </div>
        </div>
      </div>

      <div className={`${Style.BusinessFullDetail} space-y-8`}>
        <div className={`${Style.wrapper}`}>
          <div className={`${Style.Detaillisting} `}>
            <h2 className="font-semibold">
              List Your Business for FREE on Our Local Search Platform
            </h2>
            <p>
              Are you a business owner seeking to expand your reach and attract
              more customers? Our platform offers a free listing opportunity to
              help increase your visibility and generate more leads — no matter
              your size or industry.
            </p>
          </div>

          <div className={Style.ListingReason}>
            <h2 className="font-semibold">Why List Your Business Here?</h2>
            <ul className="space-y-2">
              <li>Reach Thousands of Local Customers Daily</li>
              <li>24/7 Online Storefront</li>
              <li>Build Trust & Credibility</li>
              <li>Targeted Lead Generation</li>
            </ul>
          </div>

          <div className={Style.BussinessListingStep}>
            <h2 className="font-semibold">How to Get Started</h2>
            <ul className="space-y-2">
              <li>
                Visit the Free Listing Page:{" "}
                <Link href="/">https://onedialusa.com/</Link>
              </li>
              <li>Click “Start Now” to register</li>
              <li>Enter business name, address, contact, category, and more</li>
            </ul>
          </div>

          <div className={Style.BusinessProfit}>
            <h2 className="font-semibold">Top Benefits of Free Listing</h2>
            <ul className="space-y-2">
              <li>Boost Visibility</li>
              <li>Enhance Online Credibility</li>
              <li>Generate Direct Leads</li>
              <li>Reach Local & Regional Audiences</li>
              <li>Improve SEO with Keywords</li>
              <li>Drive Business Growth</li>
            </ul>
          </div>

          <div className={Style.BussinessTips}>
            <h2 className="font-semibold">Extra SEO Tips</h2>
            <ul className="space-y-2">
              <li>Use local keywords (e.g., “Chicago plumbing services”)</li>
              <li>Encourage great customer reviews</li>
              <li>Consider premium listing features</li>
            </ul>
            <h3 className="font-semibold mt-2">
              Create your FREE listing today and start growing!
            </h3>
          </div>
        </div>
      </div>
    </>
  );
};

export default FreeListingContent;
