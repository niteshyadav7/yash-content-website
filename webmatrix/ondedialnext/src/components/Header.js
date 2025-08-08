import React, { useEffect, useRef, useState } from "react";
import StickyBox from "react-sticky-box";
import Sidebar from "./Sidebar";
import Overlay from "./Overlay";
import Style from "@/styles/header.module.scss";
import Link from "next/link";
import { useRouter } from "next/router";

const Header = () => {
  const router = useRouter();
  const [backcolor, setBackColor] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [navOpen, setNavOpen] = useState(false);
  const [overlayVisible, setOverlayVisible] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [currentCity, setCurrentCity] = useState(null);

  const [headerData, setHeaderData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const dropDownRef = useRef(null);
  const sidebarRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        navOpen &&
        sidebarRef.current &&
        !sidebarRef.current.contains(e.target)
      ) {
        closeNav(); // Close only if click is outside sidebar
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [navOpen]);

  const logo = headerData.find((item) => item.type === "logo");
  const city = headerData.find((item) => item.type === "city");
  const links = headerData.filter((item) => item.type === "link");

  useEffect(() => {
    const fetchHeader = async () => {
      try {
        const cached = localStorage.getItem("headerData");
        if (cached) {
          setHeaderData(JSON.parse(cached));
          setLoading(false);
          return;
        }

        const res = await fetch("https://backend.onedialusa.com/api/header");
        if (!res.ok) throw new Error("Failed to fetch header data");
        const data = await res.json();
        // console.log(data);

        setHeaderData(data);
        localStorage.setItem("headerData", JSON.stringify(data));
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchHeader();
  }, []);

  useEffect(() => {
    setMounted(true);
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY;
          const docHeight =
            document.documentElement.scrollHeight - window.innerHeight;
          const progress = docHeight > 0 ? (scrolled / docHeight) * 100 : 0;
          setScrollProgress(progress);
          setBackColor(scrolled > 100);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropDownRef.current && !dropDownRef.current.contains(e.target)) {
        setDropOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleRouteChange = () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      setNavOpen(false);
      setOverlayVisible(false);
    };
    router.events.on("routeChangeStart", handleRouteChange);
    return () => router.events.off("routeChangeStart", handleRouteChange);
  }, [router]);

  const openNav = () => {
    setNavOpen(true);
    setOverlayVisible(true);
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
  };

  const closeNav = () => {
    setNavOpen(false);
    setOverlayVisible(false);
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
  };

  const toggleDrop = () => setDropOpen((prev) => !prev);
  const closeDrop = () => setDropOpen(false);

  return (
    <StickyBox style={{ zIndex: 99 }}>
      <header
        className={`${Style.container} ${backcolor ? Style.stickyBack : ""}`}
        role="banner"
      >
        <div className={Style.wrapper}>
          <nav
            ref={sidebarRef}
            className={`${Style.sidebar} ${navOpen ? Style.active : ""}`}
            aria-label="Main Navigation"
          >
            <Sidebar handleNav={closeNav} />
          </nav>

          {overlayVisible && <Overlay onClick={closeNav} />}

          <div className={Style.header}>
            <div className={Style.headerleft}>
              <button
                className={Style.icon}
                onClick={openNav}
                aria-label="Open navigation menu"
                type="button"
              >
                <h2 aria-hidden="true">☰</h2>
              </button>

              <div className={Style.logo}>
                <Link href="/" className={Style.logoText}>
                  {!mounted || !isMobile ? (
                    <img src={logo?.title || "/img/logo.png"} alt="logo" />
                  ) : (
                    <>
                      <div className={Style.icon}>
                        <i className="fa-solid fa-phone"></i>
                      </div>
                      <h2>
                        One <span>Dial</span>
                      </h2>
                    </>
                  )}
                </Link>
              </div>

              <div className={Style.cityDrop} ref={dropDownRef}>
                <button
                  onClick={toggleDrop}
                  aria-haspopup="true"
                  aria-expanded={dropOpen}
                  className={Style.cityDropButton}
                  type="button"
                >
                  <i className="fa-solid fa-location-dot"></i>{" "}
                  <h3>{"Miami" || city?.title || "Cities"}</h3>
                  <i
                    className={`fa-solid fa-angle-down ${
                      dropOpen ? Style.drop : ""
                    }`}
                  ></i>
                </button>

                {/* {dropOpen &&
                  (isMobile ? (
                    <MobileDrop onClose={closeDrop} />
                  ) : (
                    <DropDownCity drop={dropOpen} />
                  ))} */}
              </div>
            </div>

            <div className={Style.headerRight}>
              {loading ? (
                <p className={Style.loading}></p>
              ) : error ? (
                <p className={Style.error}>{error}</p>
              ) : (
                <ul>
                  {links.map((link) => (
                    <li key={link.id}>
                      <Link href={link.href || "#"}>
                        {link.icon_class ? (
                          <i className={`fa-solid ${link.icon_class}`}></i>
                        ) : link.icon_url ? (
                          <img
                            src={link.icon_url}
                            alt=""
                            width={24}
                            height={24}
                          />
                        ) : null}
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div
          className={Style.borderLine}
          style={{ "--progress": `${scrollProgress}%` }}
          aria-hidden="true"
        ></div>
      </header>
    </StickyBox>
  );
};

export default Header;
