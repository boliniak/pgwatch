import LogoutIcon from "@mui/icons-material/Logout";
import { Box, Button, AppBar as MuiAppBar, Toolbar, Typography } from "@mui/material";
import { NavLink, useNavigate } from "react-router-dom";
import { logout } from "queries/Auth";
import { getToken } from "services/Token";
import { privateRoutes } from "./Routes";

export const AppBar = () => {
  const navigate = useNavigate();
  const token = getToken();

  const menuLinks = privateRoutes.map((item) => (
    <NavLink key={item.link} to={item.link} style={{ textDecoration: "none" }}>
      {({ isActive }) => (
        <Button
          variant={isActive ? "contained" : "text"}
          sx={{
            color: isActive ? "common.white" : "rgba(255,255,255,0.9)",
            px: 1.5,
            minWidth: 88,
            '&:hover': {
              backgroundColor: isActive ? "primary.dark" : "rgba(255,255,255,0.12)",
            },
          }}
          fullWidth
        >
          {item.title}
        </Button>
      )}
    </NavLink>
  ));

  const handleLogout = () => {
    logout(navigate);
  };

  return (
    <MuiAppBar
      component="header"
      elevation={0}
      sx={{
        background: "linear-gradient(90deg, #111827 0%, #1f2937 100%)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
      }}
    >
      <Toolbar sx={{ minHeight: 72 }}>
        <Box sx={{ display: "flex", width: "100%", alignItems: "center", gap: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", flexGrow: 1, gap: 1.25 }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                display: "grid",
                placeItems: "center",
                borderRadius: 2,
                bgcolor: "rgba(255,255,255,0.08)",
              }}
            >
              <img src="/logo-tiento.svg" alt="Tiento logo" width={26} height={26} />
            </Box>
            <Box>
              <Typography sx={{ fontWeight: 700, lineHeight: 1.1 }}>pgwatch</Typography>
              <Typography sx={{ opacity: 0.75, fontSize: 12, lineHeight: 1.1 }}>Tiento Dashboard</Typography>
            </Box>
          </Box>
          {token && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              {menuLinks}
              <Button
                sx={{ color: "rgba(255,255,255,0.95)", minWidth: 44, px: 1 }}
                title="Logout"
                onClick={handleLogout}
              >
                <LogoutIcon />
              </Button>
            </Box>
          )}
        </Box>
      </Toolbar>
    </MuiAppBar>
  );
};
