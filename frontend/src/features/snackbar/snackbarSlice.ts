import type { AlertColor } from '@mui/material';

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

/**  Types for state of snackbar*/
type SnackbarState = {
    /** Tells if the snackbar is visible (true) or not (false) */
    open: boolean;
    /** Custom message that will be displayed in openend snackbar */
    message: string;
    /** Defines severity type for nested Alert component ['success', 'error', etc...] */
    severity: AlertColor;
};

const initialState: SnackbarState = {
    open: false,
    message: '',
    severity: 'success',
};

const snackbarSlice = createSlice({
    name: 'snackbar',
    initialState,
    reducers: {
        showSnackbar: (
            state,
            action: PayloadAction<{ message: string; severity: AlertColor }>,
        ) => {
            state.open = true;
            state.message = action.payload.message;
            state.severity = action.payload.severity;
        },
        hideSnackbar: (state) => {
            state.open = false;
        },
    },
});

export const { showSnackbar, hideSnackbar } = snackbarSlice.actions;
export const snackbarReducer = snackbarSlice.reducer;
