import { createTheme, responsiveFontSizes } from "@mui/material/styles";

// fujiShops brand palette — a quiet, modern Japanese feel.
// Crimson primary nods to the brand's "fuji" name; cream backgrounds keep
// product imagery the focus.
const baseTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#B8202E",
      light: "#D14B59",
      dark: "#7E1019",
      contrastText: "#FFF8EC",
    },
    secondary: {
      main: "#1F2937",
      light: "#374151",
      dark: "#111827",
      contrastText: "#FFFFFF",
    },
    background: {
      default: "#FAF7F1",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#1A1A1A",
      secondary: "#5A5A5A",
    },
    success: {
      main: "#2F7A48",
    },
    warning: {
      main: "#C2820B",
    },
  },
  typography: {
    fontFamily:
      "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif",
    h1: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },
    h2: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontWeight: 700,
      letterSpacing: "-0.01em",
    },
    h3: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontWeight: 600,
    },
    h4: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontWeight: 600,
    },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: {
      textTransform: "none",
      fontWeight: 600,
      letterSpacing: "0.01em",
    },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          paddingInline: 20,
          paddingBlock: 10,
        },
        containedPrimary: {
          boxShadow: "none",
          "&:hover": {
            boxShadow: "0 6px 18px rgba(184,32,46,0.22)",
          },
        },
      },
    },
    MuiAppBar: {
      defaultProps: {
        elevation: 0,
        color: "transparent",
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: "1px solid rgba(0,0,0,0.06)",
          boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
          transition:
            "transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease",
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        size: "small",
        variant: "outlined",
      },
    },
    MuiContainer: {
      defaultProps: {
        maxWidth: "lg",
      },
    },
  },
});

export const theme = responsiveFontSizes(baseTheme);
