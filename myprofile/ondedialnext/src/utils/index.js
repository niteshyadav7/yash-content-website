export const convertToTitle = function (str) {
  if (!str) return "";

  return (
    str
      // Convert HTML entity &Amp; or &amp; to '&'
      .replace(/&amp;|&Amp;/gi, "&")
      // Ensure proper spacing around &
      .replace(/\s*&\s*/g, " & ")
      // Remove extra spaces
      .replace(/\s+/g, " ")
      .trim()
      // Convert to Title Case
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ")
  );
};

export const toSlug = function (str) {
  return str
    .toLowerCase() // Convert to lowercase
    .trim() // Remove leading/trailing spaces
    .replace(/[^\w\s-]/g, "") // Remove special characters
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(/-+/g, "-"); // Replace multiple - with single -
};

export const fromSlug = function (slug) {
  if (!slug || typeof slug !== "string") return ""; // return empty if invalid
  return slug
    .replace(/-/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
};
