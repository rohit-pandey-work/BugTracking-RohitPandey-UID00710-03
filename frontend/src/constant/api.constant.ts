const baseUrl = import.meta.env.VITE_SERVER_URL;

if (!baseUrl) {
    throw new Error('Missing VITE_SERVER_URL');
}
/**
 * Defines all the nested apis of github
 * @constant
 */
export const SERVER = {
    BASE: import.meta.env.VITE_SERVER_URL,
    USER: 'user',
    USERS: 'users',
    SEARCH: 'search/users',
} as const;
