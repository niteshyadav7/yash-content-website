import React from "react";
import Style from "@/styles/bloglandingleft.module.scss";
import sanitizeHtml from "sanitize-html";

const BlogLandingLeft = ({ details, userTitle }) => {
  const baseUrl = "https://backend.onedialusa.com/assets/img/blogs/";
  const getImageSrc = (image) => {
    if (image?.startsWith("http://") || image?.startsWith("https://")) {
      return image;
    }
    return `${baseUrl}${image}`;
  };

  const cleanedContent = sanitizeHtml(details?.content || "", {
    allowedTags: sanitizeHtml.defaults.allowedTags.filter((tag) => tag !== "img"),
    allowedAttributes: {
      a: ["href", "target", "rel"],
    },
    transformTags: {
      a: (tagName, attribs) => {
        const href = (attribs.href || "").trim();
        if (
          href.startsWith("mailto:") ||
          href.startsWith("tel:") ||
          (href.includes("http") && href.split("http").length > 2) ||
          href.includes(",http") ||
          href.includes("@") ||
          href.includes(".jpg") ||
          href.includes(".png") ||
          href.includes("onedialusa.com/mailto:") ||
          href.includes(".svg")
        ) {
          return {
            tagName: "span",
            attribs: {},
            text: attribs.title || "Link",
          };
        }

        return {
          tagName: "a",
          attribs: {
            href,
            target: "_blank",
            rel: "noopener noreferrer",
          },
        };
      },
      iframe: () => ({
        tagName: "span",
        attribs: {},
      }),
      img: () => ({
        tagName: "span",
        attribs: {},
      }),
    },
  });

  const hasH1 = /<h1[^>]*>.*?<\/h1>/i.test(cleanedContent);

  return (
    <div className={Style.leftAside}>
      <div className={Style.Image}>
        <img
          src={getImageSrc(details?.image)}
          onError={(e) => {
            e.target.src =
              "https://images.unsplash.com/photo-1499750310107-5fef28a66643?fm=jpg&q=60&w=3000";
          }}
          alt={details?.title}
          width="100%"
          height="auto"
        />
      </div>

      <div className={Style.detail}>
        <ul>
          <li>
            <i className="fa-solid fa-user"></i> Admin
          </li>
          <li>
            <i className="fa-solid fa-calendar"></i>{" "}
            {details?.created_at
              ? new Date(details.created_at).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              : ""}
          </li>
          <li>
            <i className="fa-solid fa-tag"></i> {details?.categoryName}
          </li>
        </ul>
      </div>

      <div className={Style.fullData}>
        <div className={Style.shareContainer}>
          <button className={Style.prevNext}>← Previous</button>

          <div className={Style.shareIcons}>
            {[
              {
                href: `https://www.facebook.com/sharer/sharer.php?u=https://onedialusa.com/blog/${userTitle}`,
                icon: "https://cdn-icons-png.flaticon.com/512/733/733547.png",
                alt: "Facebook",
              },
              {
                href: `https://twitter.com/intent/tweet?url=https://onedialusa.com/blog/${userTitle}`,
                icon: "https://cdn-icons-png.flaticon.com/512/5968/5968830.png",
                alt: "Twitter",
              },
              {
                href: `https://www.linkedin.com/sharing/share-offsite/?url=https://onedialusa.com/blog/${userTitle}`,
                icon: "https://cdn-icons-png.flaticon.com/512/174/174857.png",
                alt: "LinkedIn",
              },
              {
                href: `https://api.whatsapp.com/send?text=https://onedialusa.com/blog/${userTitle}`,
                icon: "https://cdn-icons-png.flaticon.com/512/2504/2504957.png",
                alt: "WhatsApp",
              },
            ].map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                target="_blank"
                rel="nofollow noopener noreferrer"
              >
                <img src={item.icon} alt={item.alt} />
              </a>
            ))}
          </div>

          <button className={Style.prevNext}>Next →</button>
        </div>
      </div>

      {!hasH1 && details?.title && (
        <h1 className={Style.customTitle}>{details.title}</h1>
      )}

      <div
        className={Style.Description}
        dangerouslySetInnerHTML={{ __html: cleanedContent }}
      />
    </div>
  );
};

export default BlogLandingLeft;
