import React, { useEffect, useState } from "react";
// import { useAppDispatch, useAppSelector } from "../redux/hooks";
import Style from "@/styles/newheader.module.scss";
import Overlay from "./Overlay";
import Link from "next/link";
import { useRouter } from "next/router";

const useDebounce = (value, delay) => {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debounced;
};

const NewHeader = () => {
  const router = useRouter();
  const [navItemsData, setNavItemsData] = useState([]);
  const [overlay, setOverlay] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [line, setLine] = useState(0);
  const [mobileSearch, setMobileSearch] = useState(false);
  const [data, setData] = useState({ location: "", category: "" });
  const [, setSelectedCityName] = useState(null);
  const [dropdown, setDropdown] = useState({
    location: false,
    category: false,
  });

  const debouncedLocation = useDebounce(data.location, 300);
  const debouncedCategory = useDebounce(data.category, 300);

  useEffect(() => {
    const cachedHeader = localStorage.getItem("navItemsData");
    if (cachedHeader) {
      setNavItemsData(JSON.parse(cachedHeader));
      return;
    }

    fetch("https://backend.onedialusa.com/api/new-header")
      .then((res) => res.json())
      .then((value) => {
        setNavItemsData(value);
        localStorage.setItem("navItemsData", JSON.stringify(value));
      });
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setLine((scrolled / total) * 100);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
    setDropdown((prev) => ({ ...prev, [name]: value.trim() !== "" }));
  };

  const handleSelect = (field, val) => {
    setData((prev) => ({ ...prev, [field]: val }));
    setDropdown((prev) => ({ ...prev, [field]: false }));
    if (field === "location") setSelectedCityName(val);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { location, category } = data;
    if (!location && !category) {
      alert("Please enter at least one input");
      return;
    }

    const l = location.trim().toLowerCase().replace(/\s+/g, "-");
    const c = category.trim().toLowerCase().replace(/\s+/g, "-");

    let path = "/listings";

    if (l && c) {
      path = `/listings/search/${c}/${l}`;
    } else if (l) {
      const currentPath = router.asPath;
      const pathParts = currentPath.split("/").filter(Boolean);
      let existingCategory = "";

      if (pathParts.includes("category")) {
        const index = pathParts.indexOf("category");
        existingCategory = pathParts[index + 1] || "";
      } else if (pathParts.includes("search")) {
        const index = pathParts.indexOf("search");
        existingCategory = pathParts[index + 1] || "";
      }

      if (existingCategory && !existingCategory.startsWith("[")) {
        path = `/listings/search/${existingCategory}/${l}`;
      } else {
        path = `/listings/city/${l}`;
      }
    } else if (c) {
      path = `/listings/category/${c}`;
    }

    router.push(path);
  };

  // const filteredCities =
  //   stateData?.states
  //     ?.flatMap((s) => s.cities)
  //     ?.filter((c) =>
  //       c.name.toLowerCase().includes(debouncedLocation.toLowerCase())
  //     ) || [];

  // const filteredCats =
  //   categoryData?.categories?.filter((c) =>
  //     c.name.toLowerCase().includes(debouncedCategory.toLowerCase())
  //   ) || [];

  const handleNav = () => {
    setShowNav(true);
    setOverlay(true);
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
  };

  const handleOverlay = () => {
    setShowNav(false);
    setOverlay(false);
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
  };

  const handleSearchToggle = () => setMobileSearch((prev) => !prev);

  const logo = navItemsData.find((i) => i.type === "logo");
  const menus = navItemsData
    .filter(
      (i) => i.type === "menu" && (i.target === "user" || i.target === "both")
    )
    .sort((a, b) => a.order - b.order);

  return (
    <div className={Style.container}>
      {overlay && <Overlay />}
      <div className={Style.wrapper}>
        <div className={Style.header}>
          {/* Left Section with Logo and Menu */}
          <div className={Style.leftSection}>
            <div className={Style.Icon}>
              <h2 onClick={handleNav}>☰</h2>
              <div className={`${Style.navbar} ${showNav ? Style.show : ""}`}>
                <h2>
                  Menu <span onClick={handleOverlay}>X</span>
                </h2>
                <ul>
                  {menus.map((item) => (
                    <li key={item.id}>
                      <Link href={item.path || "#"} onClick={handleOverlay}>
                        {item.icon_class && (
                          <i className={`fa-solid ${item.icon_class}`} />
                        )}
                        {!item.icon_class && item.image_url && (
                          <img src={item.image_url} alt={item.label} />
                        )}
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className={Style.logo}>
              <Link href="/" className={Style.logoText} aria-label="Home">
                <>
                  {logo?.icon_class && (
                    <div className={Style.icon}>
                      <i className={`fa-solid ${logo.icon_class}`} />
                    </div>
                  )}
                  <h2 dangerouslySetInnerHTML={{ __html: logo?.label }} />
                </>
              </Link>
            </div>
          </div>

          {/* Right Section with Search */}
          <div className={Style.rightSection}>
            <div className={Style.searchIcon} onClick={handleSearchToggle}>
              <i
                className={`fa-solid fa-magnifying-glass ${
                  mobileSearch ? Style.hide : Style.show
                }`}
              />
              <h2 className={mobileSearch ? Style.show : Style.hide}>X</h2>
            </div>

            <div className={Style.seachBox}>
              <form onSubmit={handleSubmit}>
                <div className={Style.box}>
                  <i className="fa-solid fa-location-dot" />
                  <input
                    type="text"
                    name="location"
                    placeholder="Enter Location"
                    value={data.location}
                    onChange={handleChange}
                    autoComplete="off"
                  />
                  {/* {dropdown.location && filteredCities.length > 0 && (
                    <div className={Style.dropdown}>
                      <ul>
                        {filteredCities.map((c) => (
                          <li
                            key={c.id}
                            onClick={() => handleSelect("location", c.name)}
                          >
                            {c.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )} */}
                </div>

                <div className={Style.box}>
                  <i className="fa-solid fa-briefcase" />
                  <input
                    type="text"
                    name="category"
                    placeholder="Business Category"
                    value={data.category}
                    onChange={handleChange}
                    autoComplete="off"
                  />
                  {dropdown.category && filteredCats.length > 0 && (
                    <div className={Style.dropdown}>
                      <ul>
                        {filteredCats.map((c) => (
                          <li
                            key={c.id}
                            onClick={() => handleSelect("category", c.name)}
                          >
                            {c.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <button type="submit">
                  <i className="fa-solid fa-magnifying-glass" />
                </button>
              </form>
            </div>

            {/* Mobile Search */}
            <div
              className={`${Style.searchBox} ${
                mobileSearch ? Style.active : ""
              }`}
            >
              <div className={Style.mobileBox}>
                <form onSubmit={handleSubmit}>
                  <div className={Style.box}>
                    <i className="fa-solid fa-location-dot" />
                    <input
                      type="text"
                      name="location"
                      placeholder="Enter Location"
                      value={data.location}
                      onChange={handleChange}
                      autoComplete="off"
                    />
                    {/* {dropdown.location && filteredCities.length > 0 && (
                      <div className={Style.dropdown}>
                        <ul>
                          {filteredCities.map((c) => (
                            <li
                              key={c.id}
                              onClick={() => handleSelect("location", c.name)}
                            >
                              {c.name}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )} */}
                  </div>

                  <div className={Style.box}>
                    <i className="fa-solid fa-briefcase" />
                    <input
                      type="text"
                      name="category"
                      placeholder="Business Category"
                      value={data.category}
                      onChange={handleChange}
                      autoComplete="off"
                    />
                    {dropdown.category && filteredCats.length > 0 && (
                      <div className={Style.dropdown}>
                        <ul>
                          {filteredCats.map((c) => (
                            <li
                              key={c.id}
                              onClick={() => handleSelect("category", c.name)}
                            >
                              {c.name}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <button type="submit">Search</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={Style.borderLine} style={{ width: `${line}%` }} />
    </div>
  );
};

export default NewHeader;
