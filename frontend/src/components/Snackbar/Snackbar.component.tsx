import type { SyntheticEvent } from 'react';

import {
    Alert,
    Snackbar as MuiSnackbar,
    type SnackbarCloseReason,
} from '@mui/material';

import { type RootState, useAppDispatch, useAppSelector } from '@app';
import { hideSnackbar } from '@features';

export const Snackbar = () => {
    const dispatch = useAppDispatch();
    const { open, message, severity } = useAppSelector(
        (state: RootState) => state.snackbar,
    );

    const handleClose = (
        _event?: SyntheticEvent | Event,
        reason?: SnackbarCloseReason,
    ) => {
        if (reason === 'clickaway') {
            return;
        }
        dispatch(hideSnackbar());
    };

    return (
        <MuiSnackbar
            open={open}
            autoHideDuration={4000}
            onClose={handleClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        >
            <Alert
                onClose={handleClose}
                severity={severity}
                variant="filled"
                sx={{ width: '100%' }}
            >
                {message}
            </Alert>
        </MuiSnackbar>
    );
};
