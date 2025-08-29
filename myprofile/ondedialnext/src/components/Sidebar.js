import React, { useEffect, useState } from "react";
import Style from "@/styles/sidebar.module.scss";
import Link from "next/link";

const Sidebar = ({ handleNav }) => {
  const [navData, setNavData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const cachedSidebar = localStorage.getItem("sidebarData");
    if (cachedSidebar) {
      setNavData(JSON.parse(cachedSidebar));
      setLoading(false);
      return;
    }

    const fetchSidebar = async () => {
      try {
        const response = await fetch(
          "https://backend.onedialusa.com/api/sidebar"
        );
        if (!response.ok) throw new Error("Failed to fetch sidebar data.");
        const data = await response.json();
        setNavData(data);
        localStorage.setItem("sidebarData", JSON.stringify(data));
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchSidebar();
  }, []);

  return (
    <div className={Style.content}>
      <h2>
        Menu <span onClick={handleNav}>X</span>
      </h2>

      <div className={Style.logo}>
        <Link href="/" className={Style.logoText} aria-label="Go to homepage">
          <div className={Style.icon}>
            <i className="fa-solid fa-phone"></i>
          </div>
          <h3>
            One <span>Dial</span>
          </h3>
        </Link>
      </div>

      {loading ? (
        <p className={Style.loading}></p>
      ) : error ? (
        <p className={Style.error}>{error}</p>
      ) : (
        <ul>
          {navData.map((item) => (
            <li key={item.id}>
              <Link href={item.path}>
                {item.icon_image_url ? (
                  <img src={item.icon_image_url} alt={item.label} />
                ) : item.icon_class ? (
                  <i className={`fa-solid ${item.icon_class}`}></i>
                ) : null}
                {item.label}
                <span className={Style.arrow}>→</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Sidebar;
