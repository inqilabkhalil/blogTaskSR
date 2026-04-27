import { createTheme } from '@mui/material/styles';

export const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      ...(mode === 'light'
        ? {
            primary: { main: '#1877F2' },
            secondary: { main: '#42b72a' },
            background: {
              default: '#f0f2f5',
              paper: '#ffffff',
            },
            header: { main: '#1a2035' },
          }
        : {
            primary: { main: '#2d88ff' },
            secondary: { main: '#42b72a' },
            background: {
              default: '#18191a',
              paper: '#242526',
            },
            header: { main: '#242526' },
          }),
    },
    typography: {
      fontFamily: '"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            borderRadius: 8,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 10,
          },
        },
      },
    },
  });
