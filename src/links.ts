// Pages are separate HTML files, so links are plain URLs; BASE_URL keeps them working if the site is hosted under a sub-path
export const pageUrl = (path = "") => `${import.meta.env.BASE_URL}${path}`;

export const serviceUrl = (groupId: string) => pageUrl(`services/${groupId}`);

// The address of the page being drawn when there is no browser: the build draws every page once to HTML
let renderPath = "";
export const setRenderPath = (path: string) => {
  renderPath = path;
};

// Path of the open page relative to the site root, with index.html counted as the home page ("")
const currentPath = () =>
  (typeof window === "undefined" ? renderPath : window.location.pathname)
    .slice(import.meta.env.BASE_URL.length)
    .replace(/(^|\/)index\.html$/, "$1")
    .replace(/\.html$/, "")
    .replace(/\/$/, "");

export const isCurrentPage = (path: string) => currentPath() === path;

export const isServicesPage = () => currentPath().startsWith("services/");
