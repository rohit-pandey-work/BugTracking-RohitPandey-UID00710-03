import { getRootFontSize } from '@util';

/**
 * Color palette used in the application.
 * @constant
 */
export const COLOR = {
    RED: '#ff4d4f',
    BLUE: {
        400: '#90caf9',
        500: '#1976d2',
    },
    TITANIUM_WHITE: '#E4E4E4',

    WHITE: '#f4f6f8',
    GREY: {
        900: '#161629',
        800: '#1e1e3f',
        700: '#2a2a5a',
    },
    SAMBUCUS: '#111827',
    ROGUE_BLUE: '#4b5563',
    LILAC_MURMUR: '#e5e7eb',
    SANTAS_GREY: '#9ca3af',
    GREEN: '#008000',
    LILAC_GEODE: '#BB86FC',
    BLACK_MARKET: '#1E1E3F',
    WHITE_SOLID: '#F5F6FA',
    DEEP_SEA_BASE: '#2a2a5a',
};

/**
 * Base font size in pixels.
 * @constant
 */
export const HTML_FONT_SIZE = getRootFontSize() || 16;

/**
 * Scaling factor used for spacing.
 * @constant
 */
export const SCALING_FACTOR = 4;
