const url1 = "https://staging.sapsms.com/api";
const url2 = "https://dashboard.sapsms.com/api";
// const url2 = "https://staging.sapsms.com/api";
// const url2 = "https://goshenpillarsportal.schoolmateglobal.com/esc/api";

export const backendAPI = (function () {
  if (window.location.href.includes("https://staging.schoolmateglobal.com")) {
    return "https://staging.sapsms.com/api"; // Update with your development API URL
  } else if (
    window.location.href.includes("https://portal.schoolmateglobal.com")
  ) {
    return "https://dashboard.sapsms.com/api";
  } else if (window.location.href.includes("https://schoolmates.vercel.app/")) {
    return url2;
  } else {
    return url2;
  }
})();
