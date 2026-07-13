import { alpha, type ThemeOptions } from "@mui/material/styles";

const GLASS_BLUR = "blur(20px) saturate(160%)";

// CssBaseline's styleOverrides is spliced into a raw GlobalStyles array rather
// than resolved through the usual {theme, ownerState} callback, so plain
// values are used here instead of a theme-reading function.
const AURORA_TEAL = alpha("#5eead4", 0.16);
const AURORA_VIOLET = alpha("#a78bfa", 0.12);
const AURORA_TEAL_SOFT = alpha("#5eead4", 0.08);
const SCROLLBAR_THUMB = alpha("#5eead4", 0.35);

export const components: ThemeOptions["components"] = {
  MuiCssBaseline: {
    styleOverrides: {
      body: {
        backgroundImage: [
          `radial-gradient(680px circle at 12% -10%, ${AURORA_TEAL}, transparent 60%)`,
          `radial-gradient(560px circle at 90% 8%, ${AURORA_VIOLET}, transparent 60%)`,
          `radial-gradient(720px circle at 50% 110%, ${AURORA_TEAL_SOFT}, transparent 60%)`,
        ].join(", "),
        backgroundAttachment: "fixed",
      },
      "*": {
        scrollbarColor: `${SCROLLBAR_THUMB} transparent`,
        scrollbarWidth: "thin",
      },
      "*::-webkit-scrollbar": {
        width: 8,
        height: 8,
      },
      "*::-webkit-scrollbar-thumb": {
        backgroundColor: SCROLLBAR_THUMB,
        borderRadius: 8,
      },
      "*::-webkit-scrollbar-track": {
        backgroundColor: "transparent",
      },
      "@media (prefers-reduced-motion: reduce)": {
        "*, *::before, *::after": {
          animationDuration: "0.01ms !important",
          animationIterationCount: "1 !important",
          transitionDuration: "0.01ms !important",
          scrollBehavior: "auto !important",
        },
      },
    },
  },
  MuiButtonBase: {
    defaultProps: { disableRipple: false },
    styleOverrides: {
      root: ({ theme }) => ({
        "&.Mui-focusVisible": {
          outline: `2px solid ${theme.palette.primary.main}`,
          outlineOffset: 2,
        },
      }),
    },
  },
  MuiButton: {
    defaultProps: { disableElevation: true },
    styleOverrides: { root: { textTransform: "none" } },
  },
  MuiFab: {
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: alpha(theme.palette.background.paper, 0.55),
        backdropFilter: GLASS_BLUR,
        WebkitBackdropFilter: GLASS_BLUR,
        border: `1px solid ${alpha("#ffffff", 0.1)}`,
        color: theme.palette.primary.main,
        boxShadow: `0 8px 32px ${alpha("#000000", 0.4)}`,
        transition: theme.transitions.create(
          ["transform", "box-shadow", "background-color"],
          { duration: 200 },
        ),
        "&:hover": {
          backgroundColor: alpha(theme.palette.background.paper, 0.7),
          boxShadow: `0 8px 32px ${alpha("#000000", 0.4)}, 0 0 0 1px ${alpha(theme.palette.primary.main, 0.3)}, 0 0 24px ${alpha(theme.palette.primary.main, 0.35)}`,
          transform: "translateY(-2px)",
        },
      }),
    },
  },
  MuiChip: {
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: alpha(theme.palette.background.paper, 0.5),
        backdropFilter: GLASS_BLUR,
        WebkitBackdropFilter: GLASS_BLUR,
        border: `1px solid ${alpha("#ffffff", 0.08)}`,
        fontWeight: 500,
        transition: theme.transitions.create(
          ["background-color", "border-color", "box-shadow"],
          { duration: 150 },
        ),
        "&:hover": {
          backgroundColor: alpha(theme.palette.background.paper, 0.7),
        },
      }),
      colorPrimary: ({ theme }) => ({
        backgroundColor: alpha(theme.palette.primary.main, 0.18),
        borderColor: alpha(theme.palette.primary.main, 0.5),
        color: theme.palette.primary.main,
        boxShadow: `0 0 16px ${alpha(theme.palette.primary.main, 0.25)}`,
        "&:hover": {
          backgroundColor: alpha(theme.palette.primary.main, 0.24),
        },
      }),
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundImage: "none",
        backgroundColor: alpha(theme.palette.background.paper, 0.7),
      }),
    },
  },
  MuiDrawer: {
    styleOverrides: {
      paper: ({ theme, ownerState }) => ({
        backgroundColor: alpha(theme.palette.background.paper, 0.75),
        backdropFilter: GLASS_BLUR,
        WebkitBackdropFilter: GLASS_BLUR,
        borderLeft:
          ownerState.anchor === "right"
            ? `1px solid ${alpha("#ffffff", 0.08)}`
            : "none",
        borderRight:
          ownerState.anchor === "left"
            ? `1px solid ${alpha("#ffffff", 0.08)}`
            : "none",
        boxShadow: `0 8px 40px ${alpha("#000000", 0.5)}`,
      }),
    },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: alpha(theme.palette.background.paper, 0.4),
        transition: theme.transitions.create(["box-shadow", "border-color"], {
          duration: 150,
        }),
        "& .MuiOutlinedInput-notchedOutline": {
          borderColor: alpha("#ffffff", 0.12),
        },
        "&:hover .MuiOutlinedInput-notchedOutline": {
          borderColor: alpha("#ffffff", 0.2),
        },
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderColor: theme.palette.primary.main,
          borderWidth: 1,
        },
        "&.Mui-focused": {
          boxShadow: `0 0 0 3px ${alpha(theme.palette.primary.main, 0.18)}`,
        },
      }),
    },
  },
  MuiSwitch: {
    styleOverrides: {
      switchBase: ({ theme }) => ({
        "&.Mui-checked": {
          color: theme.palette.primary.main,
        },
        "&.Mui-checked + .MuiSwitch-track": {
          backgroundColor: theme.palette.primary.main,
          opacity: 0.5,
        },
      }),
    },
  },
};
