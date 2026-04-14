import { useMemo } from "react";

import { alpha, Box, Toolbar } from "@mui/material";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider, createTheme } from "@mui/material/styles";

import { QueryClientProvider } from "QueryClient";

import { Alert } from "components/Alert/Alert";
import { Route, Routes } from "react-router-dom";
import { PrivateRoute } from "layout/PrivateRoute";
import { privateRoutes, publicRoutes } from "layout/Routes";

import { AppBar } from "./layout/AppBar";

const mdTheme = createTheme({
  shape: {
    borderRadius: 12,
  },
  palette: {
    primary: {
      main: "#4f46e5",
    },
    background: {
      default: "#f4f7fb",
      paper: "#ffffff",
    },
  },
  typography: {
    fontFamily: [
      "Inter",
      "-apple-system",
      "BlinkMacSystemFont",
      "Segoe UI",
      "Roboto",
      "Helvetica",
      "Arial",
      "sans-serif",
    ].join(","),
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 10,
          fontWeight: 600,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: {
          borderRadius: 14,
        },
      },
    },
  },
});

export default function App() {
  const publicRoutesItems = useMemo(
    () =>
      publicRoutes.map((route) => (
        <Route key={route.link} path={route.link} element={<route.element />} />
      )),
    []
  );

  const privateRoutesItems = useMemo(
    () =>
      privateRoutes.map((route) => (
        <Route key={route.link} path={route.link} element={<PrivateRoute><route.element /></PrivateRoute>} />
      )),
    []
  );

  return (
    <QueryClientProvider>
      <ThemeProvider theme={mdTheme}>
        <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
          <CssBaseline />
          <AppBar />
          <Box
            component="main"
            sx={{
              flexGrow: 1,
              minHeight: "100vh",
              overflow: "auto",
              px: { xs: 2, md: 3 },
              pb: 3,
              pt: 1,
              backgroundImage: `radial-gradient(circle at top right, ${alpha("#6366f1", 0.08)} 0%, transparent 35%)`,
            }}
          >
            <Toolbar />
            <Routes>
              {publicRoutesItems}
              {privateRoutesItems}
            </Routes>
            <Alert />
          </Box>
        </Box>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
