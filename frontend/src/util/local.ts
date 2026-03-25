/**
 * Returns the value if present from local store
 * @param key for which you want to extract the info from local store
 */
export const getFromLocalStore = (key: string | null) => {
    if (!key) return null;
    return localStorage.getItem(key);
};

/**
 * Deletes information from local store
 * @param key which you want to remove from local store
 */
export const removeFromLocalStore = (key: string) =>
    localStorage.removeItem(key);

/**
 * Stores information to local store
 * @param {string} key for the store
 * @param {string} value for the string
 */
export const storeToLocalStore = (key: string, value: string) =>
    localStorage.setItem(key, value);
