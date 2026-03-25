import { REGEX_SNAKE_PAT } from '@constant';

/**
 * Converts snake case to camel case string
 * @param key The key string which needs to be converted
 * @returns The converted camelCased string
 */
const snakeToCamel = (key: string) => {
    if (!REGEX_SNAKE_PAT.test(key)) return key;
    return key.replace(/([-_][a-z])/g, (group) =>
        group.toUpperCase().replace('_', ''),
    );
};

/**
 * Iterate over each record and updated snake case to camel case recursively
 * @param response The json response from api that needs to be converted
 * @returns Updated response in camelCase format
 */
export const convertResponse = <T extends Record<string, unknown> | null>(
    response: T,
): T => {
    if (typeof response !== 'object' || response === null) return response;
    const parentKeys: string[] = Object.keys(response);
    parentKeys.forEach((key: string) => {
        const currentObj = response[key];
        delete response[key];
        const newKey = snakeToCamel(key);
        response[newKey] = currentObj;
        if (currentObj !== null && typeof currentObj === 'object') {
            convertResponse(currentObj as Record<string, unknown>);
        }
    });
    return response;
};
