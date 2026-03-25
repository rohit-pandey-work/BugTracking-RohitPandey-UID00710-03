import { type ReactNode, useMemo } from 'react';

import { Provider as ReduxProvider } from 'react-redux';

import { createTheme, CssBaseline } from '@mui/material';

import { ThemeProvider } from '@emotion/react';
import { themeSettings } from '@theme';

import { useAppSelector } from './hooks';
import { type RootState, store } from './store';

const ThemeManager = ({ children }: { children: ReactNode }) => {
    const { mode } = useAppSelector((state: RootState) => state.theme);

    const modifiedTheme = useMemo(
        () => createTheme(themeSettings(mode)),
        [mode],
    );

    return (
        <ThemeProvider theme={modifiedTheme}>
            <CssBaseline />
            {children}
        </ThemeProvider>
    );
};

export const Provider = ({ children }: { children: ReactNode }) => (
    <ReduxProvider store={store}>
        <ThemeManager>{children}</ThemeManager>
    </ReduxProvider>
);
