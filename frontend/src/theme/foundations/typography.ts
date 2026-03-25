import type { Theme } from '@mui/material/styles';
import { type TypographyVariantsOptions } from '@mui/material/styles';

import { HTML_FONT_SIZE } from './theme.constant';

/* Custom px to rem function */
const typographyUtil = {
    /**
     * Converts a pixel value to rem units.
     * @param px - The pixel value to convert.
     * @returns The equivalent value in rem units as a string.
     */
    pxToRem: (px: number) => `${px / HTML_FONT_SIZE}` + 'rem',
};

// TODO: Add the necessary typographies here.
/**
 * Creates a typography block with various styles
 * @param theme - Theme object to access the breakpoints.
 * @returns The function returns a TypographyOptions object, which includes various typography settings,
 */
const typographyStyle = (theme: Theme): TypographyVariantsOptions => ({
    htmlFontSize: HTML_FONT_SIZE,

    fontWeightLight: 300,
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 700,

    h1: {
        fontSize: typographyUtil.pxToRem(48),
        fontWeight: 700,
        lineHeight: typographyUtil.pxToRem(56),

        [theme.breakpoints.up('md')]: {
            fontSize: typographyUtil.pxToRem(56),
            lineHeight: typographyUtil.pxToRem(74),
        },
    },
    h2: {
        fontSize: typographyUtil.pxToRem(36),
        fontWeight: 700,
        lineHeight: typographyUtil.pxToRem(44),

        [theme.breakpoints.up('md')]: {
            fontSize: typographyUtil.pxToRem(42),
        },
    },
    h3: {
        fontSize: typographyUtil.pxToRem(28),
        fontWeight: 700,
        lineHeight: typographyUtil.pxToRem(36),

        [theme.breakpoints.up('md')]: {
            fontSize: typographyUtil.pxToRem(32),
        },
    },
    h4: {
        fontSize: typographyUtil.pxToRem(18),
        fontWeight: 700,
    },
    h5: {
        fontSize: typographyUtil.pxToRem(16),
    },
    h6: {
        fontSize: typographyUtil.pxToRem(12),
    },
    body1: {
        fontSize: typographyUtil.pxToRem(16),
        fontWeight: 400,
        lineHeight: typographyUtil.pxToRem(24),
    },
    body2: {
        fontSize: typographyUtil.pxToRem(8),
    },
    button: {
        fontSize: typographyUtil.pxToRem(14),
        fontWeight: 500,
        lineHeight: typographyUtil.pxToRem(20),
    },
    overline: {
        fontSize: typographyUtil.pxToRem(12),
        fontWeight: 500,
        lineHeight: typographyUtil.pxToRem(18),
    },
});

export const typography = { typographyStyle, typographyUtil };
