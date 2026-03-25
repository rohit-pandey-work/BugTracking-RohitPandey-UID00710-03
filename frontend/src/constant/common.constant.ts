/**
 * Regex pattern for GitHub Personal Access Tokens.
 * Supports both classic (ghp_) and fine-grained (github_pat_) formats.
 * @constant
 */
export const REGEX_PAT = new RegExp(
    '^(ghp_[a-zA-Z0-9]{36}|github_pat_[A-Za-z0-9_-]{1,244})$',
);

/**
 * Personal Access token key value for session
 * @constant
 */
export const PERSONAL_ACCESS_TOKEN = 'PERSONAL_ACCESS_TOKEN';

/**
 * properties allowed for methods in fetch api
 * @constant
 */
export const METHOD = {
    GET: 'GET',
    PUT: 'PUT',
    DELETE: 'DELETE',
    POST: 'POST',
} as const;

/**
 * Object defining theme options
 * @constant
 */
export const THEME_VALUES = {
    DARK: 'dark',
    LIGHT: 'light',
} as const;

/**
 * Key value for storing theme mode in localStore i.e. light or dark
 * @constant
 */
export const THEME_MODE = 'mode';

/**
 * Regex pattern for snake case variables
 * @constant
 */
export const REGEX_SNAKE_PAT = new RegExp('^[a-z]+(?:_[a-z]+)*$');
