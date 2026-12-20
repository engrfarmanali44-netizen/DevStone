export const THEME_STORAGE_KEY = "theme";

/**
 * Runs before the page paints (inlined in <head>) so the saved theme is applied
 * without a flash. Dark is the default.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");document.documentElement.setAttribute("data-theme",t==="light"?"light":"dark");}catch(e){document.documentElement.setAttribute("data-theme","dark");}})();`;
