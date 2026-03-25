/** To compute rootFontSize of the browser */
/** Webpage stays the same on browser's settings change */
export const getRootFontSize = () =>
    parseFloat(getComputedStyle(document.documentElement).fontSize);
