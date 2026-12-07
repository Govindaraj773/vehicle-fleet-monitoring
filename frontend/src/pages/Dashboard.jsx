import { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  ButtonBase,
  TextField,
  InputAdornment,
  IconButton,
  Avatar,
  Divider,
  Stack,
  Chip,
  Tooltip,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import LogoutIcon from "@mui/icons-material/Logout";

const navItems = [
  { label: "Dashboard", path: "/", icon: "▦" },
  { label: "Vehicles", path: "/vehicles", icon: "▣" },
  { label: "Drivers", path: "/drivers", icon: "♙" },
  { label: "Trips", path: "/trips", icon: "⇄" },
  { label: "Alerts", path: "/alerts", icon: "⚑" },
];

const stats = [
  {
    key: "totalVehicles",
    // fontSize: 25,
    // fontWeight: 900,
    label: "Total Vehicles",
    icon: "▣",
    color: "#2563eb",
    bg: "#eff6ff",
    boxShadow: "0 3px 12px rgba(249, 251, 255, 0.15)",
    // description: "Registered fleet vehicles",
  },
  {
    key: "activeVehicles",
    label: "Active Vehicles",
    icon: "✓",
    color: "#16a34a",
    bg: "#f0fdf4",
    // description: "Currently operational",
  },
  {
    key: "offlineVehicles",
    label: "Offline Vehicles",
    icon: "◉",
    color: "#dc2626",
    bg: "#fef2f2",
    // description: "Currently disconnected",
  },
  {
    key: "totalDrivers",
    label: "Total Drivers",
    icon: "♙",
    color: "#7c3aed",
    bg: "#f5f3ff",
    // description: "Registered drivers",
  },
  {
    key: "availableDrivers",
    label: "Available Drivers",
    icon: "✓",
    color: "#0891b2",
    bg: "#ecfeff",
    // description: "Ready for assignments",
  },
  {
    key: "activeTrips",
    label: "Active Trips",
    icon: "⇄",
    color: "#d97706",
    bg: "#fffbeb",
    // description: "Currently in progress",
  },
  {
    key: "completedTrips",
    label: "Completed Trips",
    icon: "✓",
    color: "#0d9488",
    bg: "#f0fdfa",
    // description: "Successfully completed",
  },
  {
    key: "activeAlerts",
    label: "Active Alerts",
    icon: "⚑",
    color: "#db2777",
    bg: "#fdf2f8",
    // description: "Require attention",
  },
];

const Dashboard = ({ onLogout }) => {
  const loggedInUser = JSON.parse(localStorage.getItem("user") || "{}");
  const userName = loggedInUser.name || "Fleet Manager";
  const userRole = loggedInUser.role
    ? loggedInUser.role
        .replace(/_/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase())
    : "Administrator";

  const userCredentials =
    userName
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase() || "FM";

  const navigate = useNavigate();

  const [summary, setSummary] = useState(null);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/dashboard/dashboard")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch dashboard data");
        }
        return response.json();
      })
      .then((data) => {
        console.log("Dashboard Summary:", data);
        setSummary(data);
      })
      .catch((error) => {
        console.log("Dashboard API Error:", error);
      });
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();

    const query = searchText.trim().toLowerCase();

    if (!query) return;

    const matchedPage = navItems.find((item) =>
      item.label.toLowerCase().includes(query),
    );

    if (matchedPage) {
      navigate(matchedPage.path);
      setSearchText("");
    }
  };

  const quickLinks = [
    {
      // title: "Manage Vehicles",
      description: "View and manage all registered vehicles.",
      button: "View Vehicles",
      path: "/vehicles",
      icon: "▣",
      color: "#2563eb",
      bg: "#eff6ff",
    },
    {
      // title: "Manage Drivers",
      description: "View driver profiles and availability.",
      button: "View Drivers",
      path: "/drivers",
      icon: "♙",
      color: "#7c3aed",
      bg: "#f5f3ff",
    },
    {
      // title: "Monitor Trips",
      description: "Track ongoing and completed trips.",
      button: "View Trips",
      path: "/trips",
      icon: "⇄",
      color: "#0891b2",
      bg: "#ecfeff",
    },
    {
      // title: "Monitor Alerts",
      description: "Review vehicle alerts and notifications.",
      button: "View Alerts",
      path: "/alerts",
      icon: "⚑",
      color: "#dc2626",
      bg: "#fef2f2",
    },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        bgcolor: "#f5f7fb",
        // bgcolor: "#f2f4f7",
        color: "#1e293b",
        fontFamily: "Inter, Roboto, sans-serif",
      }}
    >
      {/* LEFT SIDEBAR */}
      <Box
        sx={{
          width: { xs: 76, sm: 230, md: 250 },
          flexShrink: 0,
          bgcolor: "#ffffff",
          borderRight: "1px solid #e5e7eb",
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
          position: "sticky",
          top: 0,
          height: "100vh",
          zIndex: 10,
        }}
      >
        {/* LOGO */}
        <Box
          sx={{
            height: 76,
            px: { xs: 1, sm: 2.5 },
            display: "flex",
            alignItems: "center",
            justifyContent: { xs: "center", sm: "flex-start" },
            gap: 1.5,
            borderBottom: "1px solid #f1f5f9",
          }}
        >
          <Box
            sx={{
              width: 40,
              height: 40,
              minWidth: 40,
              borderRadius: 2,
              bgcolor: "#2563eb",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 23,
              fontWeight: 800,
            }}
          >
            F
          </Box>

          <Box sx={{ display: { xs: "none", sm: "block" } }}>
            <Typography fontWeight={800} fontSize={17} color="#172554">
              FLEET TRACK
            </Typography>
            <Typography fontSize={10} color="#94a3b8" letterSpacing={1}>
              MANAGEMENT
            </Typography>
          </Box>
        </Box>

        {/* NAVIGATION */}
        <Box sx={{ px: { xs: 1, sm: 2 }, py: 3, flex: 1 }}>
          <Typography
            sx={{
              fontSize: 10,
              fontWeight: 700,
              color: "#94a3b8",
              letterSpacing: 1.2,
              mb: 2,
              pl: 1,
              display: { xs: "none", sm: "block" },
            }}
          >
            MAIN MENU
          </Typography>

          <Stack spacing={1}>
            {navItems.map((item) => {
              const active = item.label === "Dashboard";

              return (
                <Tooltip
                  key={item.label}
                  title={item.label}
                  placement="right"
                  disableHoverListener={window.innerWidth >= 600}
                >
                  <ButtonBase
                    onClick={() => navigate(item.path)}
                    sx={{
                      width: "100%",
                      minHeight: 46,
                      px: { xs: 0, sm: 1.5 },
                      borderRadius: 2,
                      display: "flex",
                      justifyContent: {
                        xs: "center",
                        sm: "flex-start",
                      },
                      gap: 1.5,
                      color: active ? "#2563eb" : "#64748b",
                      bgcolor: active ? "#eff6ff" : "transparent",
                      transition: "0.2s",
                      "&:hover": {
                        bgcolor: "#eff6ff",
                        color: "#2563eb",
                      },
                    }}
                  >
                    <Typography
                      fontSize={20}
                      fontWeight={700}
                      width={24}
                      textAlign="center"
                    >
                      {item.icon}
                    </Typography>

                    <Typography
                      fontSize={13}
                      fontWeight={active ? 700 : 500}
                      sx={{ display: { xs: "none", sm: "block" } }}
                    >
                      {item.label}
                    </Typography>

                    {item.label === "Alerts" && (
                      <Box
                        sx={{
                          ml: "auto",
                          display: { xs: "none", sm: "block" },
                        }}
                      >
                        <Chip
                          label={summary?.activeAlerts ?? 0}
                          size="small"
                          sx={{
                            height: 22,
                            bgcolor: "#fee2e2",
                            color: "#dc2626",
                            fontSize: 10,
                            fontWeight: 700,
                          }}
                        />
                      </Box>
                    )}
                  </ButtonBase>
                </Tooltip>
              );
            })}
          </Stack>
        </Box>

        {/* SIDEBAR FOOTER */}
        <Box sx={{ p: { xs: 1, sm: 2 }, borderTop: "1px solid #f1f5f9" }}>
          <Box
            sx={{
              bgcolor: "#f8fafc",
              borderRadius: 2,
              p: 1.5,
              display: { xs: "none", sm: "block" },
            }}
          >
            <Typography fontSize={12} fontWeight={700}>
              Fleet Management
            </Typography>
            <Typography fontSize={11} color="#94a3b8" mt={0.5}>
              Monitor your fleet in real time.
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* MAIN CONTENT */}
      <Box sx={{ flex: 1, minWidth: 0 }}>
        {/* TOP NAVBAR */}
        <Box
          sx={{
            height: 72,
            px: { xs: 1.5, sm: 3, md: 4 },
            bgcolor: "#FFFFFF",
            borderBottom: "1px solid #E8EDF4",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1,
            position: "sticky",
            top: 0,
            zIndex: 5,
            boxShadow: "0 2px 10px rgba(15,23,42,0.025)",
          }}
        >
          {/* PAGE TITLE */}
          <Box sx={{ minWidth: 0 }}>
            <Typography
              fontSize={{ xs: 14, sm: 18 }}
              fontWeight={700}
              color="#1e293b"
            >
              Dashboard
            </Typography>
            <Typography
              fontSize={11}
              color="#94a3b8"
              sx={{ display: { xs: "none", sm: "block" } }}
            >
              Fleet overview and performance
            </Typography>
          </Box>

          {/* SEARCH */}
          <Box
            component="form"
            onSubmit={handleSearch}
            sx={{
              flex: 1,
              maxWidth: 320,
              mx: { xs: 0.5, sm: 2 },
            }}
          >
            <TextField
              fullWidth
              size="small"
              placeholder="Search pages..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Typography color="#94a3b8" fontSize={20}>
                      ⌕
                    </Typography>
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton type="submit" size="small">
                      <Typography fontSize={16}>→</Typography>
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  bgcolor: "#f8fafc",
                  fontSize: 12,
                  "& fieldset": { borderColor: "#e2e8f0" },
                  "&:hover fieldset": { borderColor: "#93c5fd" },
                },
              }}
            />
          </Box>

          {/* NOTIFICATIONS + PROFILE */}
          <Stack
            direction="row"
            alignItems="center"
            spacing={{ xs: 0.5, sm: 2 }}
          >
            <Tooltip title="Active alerts">
              <IconButton
                onClick={() => navigate("/alerts")}
                sx={{ color: "#64748b" }}
              >
                <Box position="relative">
                  <Typography fontSize={22}>♧</Typography>
                  {summary?.activeAlerts > 0 && (
                    <Box
                      sx={{
                        position: "absolute",
                        top: 0,
                        right: 0,
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        bgcolor: "#ef4444",
                        border: "1px solid white",
                      }}
                    />
                  )}
                </Box>
              </IconButton>
            </Tooltip>

            <Divider
              orientation="vertical"
              flexItem
              sx={{ display: { xs: "none", sm: "block" }, my: 2 }}
            />

            <Avatar
              sx={{
                width: 36,
                height: 36,
                bgcolor: "#dbeafe",
                color: "#2563eb",
                fontWeight: 700,
                fontSize: 13,
              }}
            >
              {userCredentials}
            </Avatar>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              {/* USER DETAILS */}
              <Box
                sx={{
                  display: { xs: "none", sm: "block" },
                  minWidth: 0,
                }}
              >
                <Typography
                  fontSize={13}
                  fontWeight={700}
                  color="#1e293b"
                  noWrap
                >
                  {userName}
                </Typography>

                <Typography
                  fontSize={6}
                  fontWeight={500}
                  color="#94a3b8"
                  mt={0.3}
                  letterSpacing={0.3}
                >
                  {userRole}
                </Typography>
              </Box>

              {/* LOGOUT BUTTON */}
              <Tooltip title="Logout">
                <Button
                  onClick={onLogout}
                  startIcon={<LogoutIcon />}
                  variant="outlined"
                  size="small"
                  sx={{
                    color: "#dc2626",
                    borderColor: "#fecaca",
                    bgcolor: "#ffffff",
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: 12,
                    borderRadius: 2,
                    px: { xs: 1, sm: 1.5 },
                    py: 0.8,
                    minWidth: { xs: 38, sm: "auto" },
                    "&:hover": {
                      bgcolor: "#fef2f2",
                      borderColor: "#f87171",
                    },
                    "& .MuiButton-startIcon": {
                      mr: { xs: 0, sm: 0.8 },
                      ml: 0,
                    },
                  }}
                >
                  <Box sx={{ display: { xs: "none", sm: "block" } }}>
                    Logout
                  </Box>
                </Button>
              </Tooltip>
            </Box>
          </Stack>
        </Box>

        {/* DASHBOARD BODY */}
        <Box
          sx={{
            p: { xs: 2, sm: 3, md: 4 },
            maxWidth: 1600,
            mx: "auto",
          }}
        >
          {/* STATISTICS */}
          <Box mb={3}>
            <Box mb={1.5}>
              {/* <Typography fontSize={15} fontWeight={700} color="#1e293b">
                Fleet Overview
              </Typography>
              <Typography fontSize={11} color="#94a3b8" mt={0.3}>
                Key statistics of your fleet operations
              </Typography> */}
            </Box>

            <Grid container spacing={1.5}>
              {stats.map((item) => (
                <Grid key={item.key} size={{ xs: 6, sm: 4, md: 3 }}>
                  <Card
                    elevation={0}
                    sx={{
                      height: "100%",
                      bgcolor: "#FFFFFF",
                      border: "1px solid #EDF1F7",
                      borderRadius: 2.5,
                      boxShadow: "0 3px 12px rgba(255,255,255,0.9)",
                      transition: "all 0.2s ease",
                      "&:hover": {
                        transform: "translateY(-3px)",
                        boxShadow: "0 5px 18px rgba(148,163,184,0.12)",
                        borderColor: "#DCE6F2",
                      },
                    }}
                  >
                    <CardContent
                      sx={{
                        p: 1.6,
                        "&:last-child": { pb: 1.6 },
                      }}
                    >
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        gap={0.5}
                      >
                        <Typography
                          fontSize={11}
                          fontWeight={600}
                          color="#475569"
                        >
                          {item.label}
                        </Typography>

                        <Box
                          sx={{
                            width: 29,
                            height: 29,
                            minWidth: 29,
                            borderRadius: 1.5,
                            bgcolor: "#F1F5F9",
                            color: item.color,
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            fontSize: 16,
                            fontWeight: 700,
                          }}
                        >
                          {item.icon}
                        </Box>
                      </Stack>

                      <Typography
                        fontSize={25}
                        fontWeight={800}
                        color="#1e293b"
                        mt={0.7}
                        lineHeight={1.2}
                      >
                        {summary ? (summary[item.key] ?? 0) : "—"}
                      </Typography>

                      <Typography fontSize={9} color="#64748b" mt={0.5}>
                        {item.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* QUICK ACCESS */}
          <Box>
            <Box mb={2}>
              <Typography fontSize={16} fontWeight={700} color="#1e293b">
                <Chip
                  label="Quick Access"
                  sx={{
                    bgcolor: "#eff6ff",
                    color: "#2563eb",
                    fontWeight: 600,
                    borderRadius: 2,
                  }}
                />
              </Typography>

              <Typography fontSize={12} color="#94a3b8" mt={0.5}>
                <Chip
                  label="Navigate to your fleet management modules"
                  sx={{
                    bgcolor: "#eff6ff",
                    color: "#2563eb",
                    fontWeight: 600,
                    borderRadius: 2,
                  }}
                />
              </Typography>
            </Box>

            <Grid container spacing={2}>
              {quickLinks.map((item) => (
                <Grid key={item.title} size={{ xs: 12, sm: 6, md: 6, lg: 3 }}>
                  <Card
                    elevation={0}
                    sx={{
                      height: "100%",
                      border: "1px solid #e8edf4",
                      borderRadius: 3,
                      bgcolor: "#ffffff",
                      transition: "0.2s",
                      "&:hover": {
                        transform: "translateY(-3px)",
                        boxShadow: "0 8px 24px rgba(15,23,42,0.07)",
                      },
                    }}
                  >
                    <CardContent sx={{ p: 2.5 }}>
                      <Box
                        sx={{
                          width: 42,
                          height: 42,
                          borderRadius: 2,
                          bgcolor: item.bg,
                          color: item.color,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 23,
                          fontWeight: 700,
                          mb: 2,
                        }}
                      >
                        {item.icon}
                      </Box>

                      <Typography fontSize={15} fontWeight={700}>
                        {item.title}
                      </Typography>

                      <Typography fontSize={12} color="#94a3b8" mt={1} mb={2.5}>
                        {item.description}
                      </Typography>

                      <Button
                        fullWidth
                        variant="outlined"
                        onClick={() => navigate(item.path)}
                        sx={{
                          borderColor: "#dbeafe",
                          color: item.color,
                          textTransform: "none",
                          fontWeight: 700,
                          fontSize: 12,
                          borderRadius: 2,
                          py: 1,
                          "&:hover": {
                            bgcolor: item.bg,
                            borderColor: item.color,
                          },
                        }}
                      >
                        {item.button} →
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* FOOTER */}
          <Box
            sx={{
              mt: 5,
              pt: 2,
              borderTop: "3px solid #e5e7eb",
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 1,
            }}
          >
            <Typography fontSize={11} color="#94a3b8">
              Vehicle Fleet Monitoring System
            </Typography>

            <Typography fontSize={11} color="#94a3b8">
              Fleet Management Dashboard
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard;
