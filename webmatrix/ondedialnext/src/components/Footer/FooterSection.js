import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
// import Image from "next/image";
import Style from "@/styles/footer.module.scss"

// Cache variables (no types)
let cachedFooterData = null;
let cachedStatesData = null;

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
  const [statesData, setStatesData] = useState(cachedStatesData || []);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        if (!cachedFooterData) {
          const footer = await fetcher(
            "https://backend.onedialusa.com/api/footer-data"
          );
          cachedFooterData = footer;
          setFooterData(footer);
        }

        if (!cachedStatesData) {
          const states = await fetcher(
            "https://backend.onedialusa.com/api/states"
          );
          cachedStatesData = states?.states || [];
          setStatesData(cachedStatesData);
        }
      } catch (err) {
        console.error("Footer/States fetch error:", err);
      }
    };

    fetchAll();
  }, []);

  const {
    footer_sections = [],
    footer_links: links = [],
    socialIcons = [],
    app_icons: appIcons = [],
  } = footerData;

  // Flatten cities list from states
  const cities = useMemo(() => {
    if (!statesData?.length) return [];
    return statesData.flatMap((state) => state?.cities || []).slice(-50);
  }, [statesData]);

  return (
    <footer className={Style.footer}>
      <div className={Style.wrapper}>
        {/* <section className={Style.city} aria-label="Popular Cities">
          <h2>Popular Cities</h2>
          <ul className={Style.cityList}>
            {cities.length
              ? cities.map((city) => (
                  <li key={city.id}>
                    <Link href={`/listings/city/${city.slug}`}>
                      {city.name}
                    </Link>
                  </li>
                ))
              : Array.from({ length: 20 }).map((_, i) => (
                  <li key={i} className={Style.skeletonItem}></li>
                ))}
          </ul>
        </section> */}

        <nav className={Style.Link} aria-label="Footer Navigation">
          {footer_sections.map((section) => (
            <div className={Style.linkItem} key={section.id}>
              <h2>{section.title}</h2>
              <ul>
                {links
                  .filter((link) => link.section_id === section.id)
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
