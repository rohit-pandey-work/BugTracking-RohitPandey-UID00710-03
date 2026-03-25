import type { PaletteOptions } from '@mui/material/styles';

import { COLOR } from './theme.constant';

export const palette: PaletteOptions = {
    primary: {
        main: COLOR.BLUE[500],
    },
    background: {
        default: COLOR.TITANIUM_WHITE,
        paper: COLOR.WHITE_SOLID,
    },
    text: {
        primary: COLOR.SAMBUCUS,
        secondary: COLOR.ROGUE_BLUE,
    },
    divider: COLOR.LILAC_MURMUR,
};

/* Custom Dark Palette */
export const darkPalette: PaletteOptions = {
    primary: {
        main: COLOR.BLUE[400],
    },
    background: {
        default: COLOR.GREY[900],
        paper: COLOR.BLACK_MARKET,
    },
    text: {
        primary: COLOR.LILAC_MURMUR,
        secondary: COLOR.SANTAS_GREY,
    },
    divider: COLOR.DEEP_SEA_BASE,
};
