import { createTheme } from '@mui/material/styles'

const APP_BAR_HEIGHT = '48px'
const BOARD_BAR_HEIGHT = '52px'
const BOTTOM_BAR_HEIGHT = '0px'
const BOARD_CONTENT_HEIGHT = `calc(100vh - ${APP_BAR_HEIGHT} - ${BOARD_BAR_HEIGHT})`
const COLUMN_HEADER_HEIGHT = '42px'
const COLUMN_FOOTER_HEIGHT = '42px'

const theme = createTheme({
  todo: {
    appBarHeight: APP_BAR_HEIGHT,
    boardBarHeight: BOARD_BAR_HEIGHT,
    bottomBarHeight: BOTTOM_BAR_HEIGHT,
    boardContentHeight: BOARD_CONTENT_HEIGHT,
    columnHeaderHeight: COLUMN_HEADER_HEIGHT,
    columnFooterHeight: COLUMN_FOOTER_HEIGHT,
  },

  typography: {
    fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 600 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { fontWeight: 500 },
  },

  shape: {
    borderRadius: 8,
  },

  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: '#0052cc',
          light: '#4c9aff',
          dark: '#0747a6',
        },
        secondary: {
          main: '#6554c0',
          light: '#998dd9',
          dark: '#403294',
        },
        background: {
          default: '#f4f5f7',
          paper: '#ffffff',
        },
        text: {
          primary: '#172b4d',
          secondary: '#5e6c84',
        },
      },
    },
    dark: {
      palette: {
        primary: {
          main: '#579dff',
          light: '#85b8ff',
          dark: '#388bff',
        },
        secondary: {
          main: '#9f8fef',
          light: '#b8acf6',
          dark: '#8777d9',
        },
        background: {
          default: '#1d2125',
          paper: '#22272b',
        },
        text: {
          primary: '#b6c2cf',
          secondary: '#8c9bab',
        },
      },
    },
  },
  colorScheme: 'light',
  colorSchemeSelector: 'class',

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          fontSize: '0.8125rem',
          textTransform: 'none',
          fontWeight: 500,
          borderRadius: '6px',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
        contained: {
          '&:hover': {
            transform: 'translateY(-1px)',
            transition: 'transform 0.15s ease',
          },
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.08)',
          transition: 'box-shadow 0.2s ease, transform 0.2s ease',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          },
        },
      },
    },

    MuiCssBaseline: {
      styleOverrides: {
        body: {
          '*::-webkit-scrollbar': {
            width: '6px',
            height: '6px',
          },
          '*::-webkit-scrollbar-track': {
            background: 'transparent',
          },
          '*::-webkit-scrollbar-thumb': {
            backgroundColor: 'rgba(0,0,0,0.2)',
            borderRadius: '6px',
          },
          '*::-webkit-scrollbar-thumb:hover': {
            backgroundColor: 'rgba(0,0,0,0.3)',
          },
        },
      },
    },

    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '6px',
            fontSize: '0.875rem',
            '& fieldset': {
              borderColor: 'rgba(0,0,0,0.12)',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(0,0,0,0.24)',
            },
            '&.Mui-focused fieldset': {
              borderWidth: '2px',
            },
          },
        },
      },
    },

    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: '8px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
          border: '1px solid rgba(0,0,0,0.08)',
        },
      },
    },

    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: '0.875rem',
          borderRadius: '4px',
          margin: '2px 6px',
          '&:hover': {
            backgroundColor: 'rgba(0,0,0,0.04)',
          },
        },
      },
    },

    MuiInputLabel: {
      styleOverrides: {
        root: { fontSize: '0.875rem' },
      },
    },

    MuiTypography: {
      styleOverrides: {
        root: {
          '&.MuiTypography-body1': { fontSize: '0.875rem' },
        },
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          fontSize: '0.875rem',
          '& fieldset': { borderWidth: '1px' },
          '&:hover fieldset': { borderWidth: '1px' },
          '&.Mui-focused fieldset': { borderWidth: '2px' },
        },
      },
    },

    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: '12px',
          boxShadow: '0 24px 48px rgba(0,0,0,0.2)',
        },
      },
    },

    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          fontSize: '0.75rem',
          borderRadius: '4px',
          backgroundColor: '#172b4d',
        },
      },
    },
  },
})

export default theme
