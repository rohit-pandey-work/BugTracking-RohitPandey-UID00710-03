import { THEME_MODE, THEME_VALUES } from '@constant';
import { createSlice } from '@reduxjs/toolkit';
import { type PaletteMode } from '@theme';
import { getFromLocalStore, storeToLocalStore } from '@util';

/** Type for state of my theme */
type ThemeState = {
    /** Two possible mode values for theme - light or dark value */
    mode: PaletteMode;
};

const initialState: ThemeState = {
    mode: (getFromLocalStore(THEME_MODE) as PaletteMode) || THEME_VALUES.LIGHT,
};

const themeSlice = createSlice({
    name: 'theme',
    initialState: initialState,
    reducers: {
        /** Used to change value stored at client side and update localStore*/
        toggleMode: (state) => {
            state.mode =
                state.mode === THEME_VALUES.LIGHT
                    ? THEME_VALUES.DARK
                    : THEME_VALUES.LIGHT;
            storeToLocalStore(THEME_MODE, state.mode);
        },
    },
});

export const { toggleMode } = themeSlice.actions;
export const themeReducer = themeSlice.reducer;
