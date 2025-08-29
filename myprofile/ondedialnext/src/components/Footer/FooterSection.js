import React, { useEffect, useState } from "react";
import Link from "next/link";
import Style from "@/styles/footer.module.scss";

// Cache variable
let cachedFooterData = null;

// Fetcher with timeout
const fetcher = async (url) =>
  Promise.race([
    fetch(url).then((res) => res.json()),
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Timeout")), 5000)
    ),
  ]);

const FooterSection = () => {
  const [footerData, setFooterData] = useState(cachedFooterData || {});

  useEffect(() => {
    const fetchFooter = async () => {
      try {
        if (!cachedFooterData) {
          const footer = await fetcher(
            "https://backend.onedialusa.com/api/footer-data"
          );
          cachedFooterData = footer;
          setFooterData(footer);
        }
      } catch (err) {
        console.error("Footer fetch error:", err);
      }
    };
    fetchFooter();
  }, []);

  const {
    footer_sections = [],
    footer_links: links = [],
    socialIcons = [],
    app_icons: appIcons = [],
  } = footerData;

  // unwanted titles/links
  const blockedItems = ["Question", "UnAnswered", "LeaderBoard", "Dashboard"];

  return (
    <footer className={Style.footer}>
      <div className={Style.wrapper}>
        <nav className={Style.Link} aria-label="Footer Navigation">
          {footer_sections
            // remove unwanted sections
            .filter((section) => !blockedItems.includes(section.title))
            .map((section) => (
              <div className={Style.linkItem} key={section.id}>
                <h2>{section.title}</h2>
                <ul>
                  {links
                    .filter(
                      (link) =>
                        link.section_id === section.id &&
                        !blockedItems.includes(link.label)
                    )
                    .map((item) => (
                      <li key={item.id}>
                        <Link href={item.path}>{item.label}</Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
        </nav>
      </div>

      {(socialIcons.length || appIcons.length) > 0 && (
        <div className={Style.SocialSite}>
          <div className={Style.socialwrapper}>
            <div className={Style.siteIcon}>
              <h2>Follow us on</h2>
              {socialIcons.map((icon) => (
                <a
                  key={icon.id}
                  href={icon.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={icon.image_url}
                    alt={icon.label}
                    width={32}
                    height={32}
                    loading="lazy"
                  />
                </a>
              ))}
            </div>

            <div className={Style.AppIcon}>
              {appIcons.map((icon) => (
                <a
                  key={icon.id}
                  href={icon.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={icon.image_url}
                    alt={icon.label}
                    width={128}
                    height={40}
                    loading="lazy"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className={Style.foot}>
        <div className={Style.wrapper1}>
          <h2>Copyright © 2025 One Dial USA</h2>
          <h3>
            <Link href="/privacy-policy">Privacy Policy</Link> - Terms &amp;
            Conditions
          </h3>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
