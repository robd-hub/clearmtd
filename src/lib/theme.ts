export const themeStorageKey = "theme";

/** Runs before the page paints so a saved dark choice does not flash light. The embeddable checker has its own page and stays light. */
export const themeScript = `try{if(localStorage.getItem("${themeStorageKey}")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;
