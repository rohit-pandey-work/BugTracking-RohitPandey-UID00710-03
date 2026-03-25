import { THEME_VALUES } from '@constant';

export declare module '@mui/material/styles' {
    interface Mixins {
        lineClamp: (lines: number) => CSSProperties;
    }
}

export declare module '@mui/material/styles' {
    interface TypographyVariants {
        poster: React.CSSProperties;
    }

    interface TypographyVariantsOptions {
        poster?: React.CSSProperties;
    }
}

/**
 * Can have only two values dark or light defined in THEME_VALUES
 */
export type PaletteMode = (typeof THEME_VALUES)[keyof typeof THEME_VALUES];
