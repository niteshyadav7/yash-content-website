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
