/**
 * Returns the value if present from session store
 * @param key for which you want to extract the info from session
 */
export const getFromSession = (key: string | null) => {
    if (!key) return null;
    return sessionStorage.getItem(key);
};

/**
 * Deletes information from session
 * @param key which you want to remove from session
 */
export const removeFromSession = (key: string) =>
    sessionStorage.removeItem(key);

/**
 * Stores information to session
 * @param {string} key for the store
 * @param {string} value for the string
 */
export const storeToSession = (key: string, value: string) =>
    sessionStorage.setItem(key, value);
