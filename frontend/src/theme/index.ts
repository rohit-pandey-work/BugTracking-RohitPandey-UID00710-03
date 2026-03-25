import { createTheme, type Theme } from '@mui/material/styles';

import { THEME_VALUES } from '@constant';

/* Customized MUI components themes */
import { components } from './components';
/* Customized foundation themes */
import {
    breakpoints,
    darkPalette,
    mixins,
    palette,
    SCALING_FACTOR,
    typography,
} from './foundations';
import type { PaletteMode } from './theme';

/* 
Initialize the theme with base theme elements (excluding typography styles and spacing to ensure the theme has correct breakpoints and pxToRem function set.)
*/
let theme = createTheme({
    breakpoints,
    mixins,
    components,
    typography: {
        fontFamily: 'Inter, sans-serif',
        ...typography.typographyUtil,
    },
    spacing: (factor: number) =>
        theme.typography.pxToRem(factor * SCALING_FACTOR),
});

/**
 * Returns an updated theme object based on provided mode
 *
 * @param {string} mode - Theme mode either 'light' or 'dark'
 * @returns {Theme} - A complete ready to use theme object
 */
export const themeSettings = (mode: PaletteMode): Theme => {
    let updatedPalette;
    if (mode === THEME_VALUES.DARK) {
        updatedPalette = darkPalette;
    } else {
        updatedPalette = palette;
    }

    return createTheme(theme, {
        palette: updatedPalette,
    });
};

/* Extend the base theme with additional configurations */
theme = createTheme(theme, {
    typography: {
        ...typography.typographyStyle(theme),
    },
});

export { type PaletteMode, theme };
