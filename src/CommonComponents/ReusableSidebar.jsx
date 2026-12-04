
import React, { useState, memo, useEffect, useMemo, useCallback, useRef } from "react";
import {
  Box,
  Typography,
  Avatar,
  Divider,
  Menu,
  MenuItem,
  Tooltip,
} from "@mui/joy";
import { Badge, Skeleton } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

import LogoutIcon from "@mui/icons-material/Logout";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import LockResetIcon from "@mui/icons-material/LockReset";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

import { getAuthUser } from "../constant/Constant";
import { useProfilePhoto, useReceivedNotifications } from "../CommonCode/useQuery";
import { useThemeMode } from "../Context/ThemeContext";

import LogoutModal from "./LogoutModal";
import ChangePasswordModal from "./ChangePasswordModal";

const MENU_ICON_COLORS = [
  "#15803d",
  "#db2777",
  "#0891b2",
  "#7c3aed",
  "#64748b",
  "#9333ea",
  "#64748b",
  "#0d9488",
  "#2563eb",
  "#ca8a04",
  "#7c3aed",
  "#0891b2",
  "#ea580c",
  "#0d9488",
];

const ReusableSidebar = ({
  menuItems = [],
  user = {
    name: "Mr Arafat",
    role: "UI UX Designer",
    avatar: "",
  },
  onLogout,
}) => {
  const location = useLocation();
  const navigate = useNavigate();

  const [logoutModal, setLogoutModal] = useState(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);

  const [avatarAnchorEl, setAvatarAnchorEl] = useState(null);
  const [nestedAnchorEl, setNestedAnchorEl] = useState(null);
  const [nestedMenuItem, setNestedMenuItem] = useState(null);
  const [animateNotification, setAnimateNotification] = useState(false);
  const authUser = getAuthUser();
  const { emp_name, id, role } = authUser ?? {};

  const {
    data: receivedNotifications = [],
    // refetch: RefetchReceivedNotifications,
  } = useReceivedNotifications(id);


  const unreadCount = receivedNotifications?.filter(
    (notification) => Number(notification.is_read) === 0
  ).length;
  const previousUnreadCount = useRef(unreadCount);



  const {
    data: profilePhotoUrl = "",
    isLoading: LoadingProfilePicture,
  } = useProfilePhoto(id);




  useEffect(() => {
    if (unreadCount > previousUnreadCount.current) {
      setAnimateNotification(true);

      const timer = setTimeout(() => {
        setAnimateNotification(false);
      }, 900);

      previousUnreadCount.current = unreadCount;

      return () => clearTimeout(timer);
    }

    previousUnreadCount.current = unreadCount;
  }, [unreadCount]);



  const { mode, toggleTheme } = useThemeMode();

  const isDark = mode === "dark";

  // Find active menu
  const activeMenu = useMemo(() => {
    const path = location.pathname;

    for (const item of menuItems) {
      if (item.path && item.path === path) {
        return item.label;
      }

      if (item.nested) {
        const sub = item.nested.find((s) => s.path === path);

        if (sub) return sub.label;
      }
    }

    return "";
  }, [location.pathname, menuItems]);

  const handleMenuClick = useCallback(
    (item, event) => {
      if (item.nested?.length) {
        setAvatarAnchorEl(null);

        setNestedAnchorEl(event.currentTarget);
        setNestedMenuItem(item);
        return;
      }

      if (item.path) {
        navigate(item.path);
      }
    },
    [navigate]
  );

  const handleNestedClose = useCallback(() => {
    setNestedAnchorEl(null);
    setNestedMenuItem(null);
  }, []);

  const handleSubMenuClick = useCallback(
    (sub) => {
      if (sub.path) {
        navigate(sub.path);
      }

      handleNestedClose();
    },
    [navigate, handleNestedClose]
  );

  const handleAvatarClick = useCallback((event) => {
    setNestedAnchorEl(null);
    setNestedMenuItem(null);

    setAvatarAnchorEl((prev) =>
      prev ? null : event.currentTarget
    );
  }, []);

  const handleCloseAvatarMenu = useCallback(() => {
    setAvatarAnchorEl(null);
  }, []);

  const handleLogout = useCallback(() => {
    setAvatarAnchorEl(null);
    setLogoutModal(true);
  }, []);

  const handleThemeToggle = useCallback(() => {
    toggleTheme();
  }, [toggleTheme]);

  useEffect(() => {
    setAvatarAnchorEl(null);
    setNestedAnchorEl(null);
    setNestedMenuItem(null);
  }, [location.pathname]);

  // Sidebar colors
  const sidebarBackground = isDark
    ? "rgba(15, 23, 42, 0.92)"
    : "linear-gradient(180deg, #d4f2ec 0%, #d8f4ed 48%, #f8f0d1 100%)";

  const iconButtonStyle = {
    width: 38,
    height: 38,
    minHeight: 38,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "13px",
    cursor: "pointer",
    transition: "all 0.2s ease",
    border: "none",
    outline: "none",
  };

  const popupMenuStyle = {
    zIndex: 1500,
    minWidth: 205,
    p: 0.8,
    borderRadius: "14px",
    bgcolor: isDark ? "#1e293b" : "#ffffff",
    border: isDark
      ? "1px solid rgba(255,255,255,0.1)"
      : "1px solid #e5e7eb",
    boxShadow: "0 12px 35px rgba(15,23,42,0.16)",
    "--ListItem-radius": "9px",
  };

  return (
    <Box
      sx={{
        p: 0.75,
        height: "100%",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
      }}
    >
      {/* SIDEBAR */}
      <Box
        sx={{
          width: 58,
          minWidth: 58,
          height: "95vh",
          maxHeight: "850px",
          minHeight: "420px",

          display: "flex",
          flexDirection: "column",
          alignItems: "center",

          background: sidebarBackground,
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",

          borderRadius: "23px",

          border: isDark
            ? "1px solid rgba(255,255,255,0.12)"
            : "1px solid rgba(255,255,255,0.85)",

          boxShadow: isDark
            ? "0 8px 30px rgba(0,0,0,0.3)"
            : "0 8px 30px rgba(31,38,135,0.12)",

          overflow: "hidden",
          position: "relative",
          transition: "background 0.2s ease",
        }}
      >
        {/* LOGO */}
        {/* <Box
          sx={{
            width: "100%",
            height: 62,
            minHeight: 62,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Tooltip title="POS" placement="right">
            <Box
              onClick={() => navigate("/home")}
              sx={{
                width: 43,
                height: 43,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",

                borderRadius: "15px",

                background: isDark
                  ? "rgba(255,255,255,0.1)"
                  : "rgba(255,255,255,0.75)",

                border: "1px solid rgba(255,255,255,0.9)",
                cursor: "pointer",

                boxShadow: "0 3px 10px rgba(15,23,42,0.08)",

                "&:hover": {
                  transform: "translateY(-2px)",
                },

                transition: "all 0.2s ease",
              }}
            >
              <SupportAgentIcon
                sx={{
                  fontSize: 29,
                  color: "#ea580c",
                }}
              />
            </Box>
          </Tooltip>
        </Box> */}



        <Box
          sx={{
            width: "100%",
            height: 62,
            minHeight: 62,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Tooltip title="POS Notifications" placement="right">
            <Badge
              badgeContent={unreadCount}
              max={99}
              invisible={unreadCount <= 0}
              color="success"
              overlap="circular"
              sx={{
                "& .MuiBadge-badge": {
                  fontSize: "10px",
                  fontWeight: 800,
                  minWidth: 19,
                  height: 19,
                  border: "2px solid",
                  borderColor: isDark ? "#172d32" : "#e8f4eb",
                  boxShadow: "0 2px 8px rgba(22,163,74,0.3)",

                  animation: animateNotification
                    ? "badgePop 0.65s ease"
                    : "none",

                  "@keyframes badgePop": {
                    "0%": {
                      transform: "scale(1)",
                    },
                    "35%": {
                      transform: "scale(1.6)",
                    },
                    "65%": {
                      transform: "scale(0.85)",
                    },
                    "100%": {
                      transform: "scale(1)",
                    },
                  },
                },
              }}
            >
              <Box
                onClick={() => navigate("/home")}
                sx={{
                  width: 43,
                  height: 43,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "15px",

                  background: isDark
                    ? "rgba(255,255,255,0.1)"
                    : "rgba(255,255,255,0.75)",

                  border: "1px solid rgba(255,255,255,0.9)",
                  cursor: "pointer",
                  boxShadow: "0 3px 10px rgba(15,23,42,0.08)",

                  animation: animateNotification
                    ? "notificationShake 0.8s ease"
                    : "none",

                  "@keyframes notificationShake": {
                    "0%, 100%": {
                      transform: "rotate(0deg) scale(1)",
                    },
                    "15%": {
                      transform: "rotate(-13deg) scale(1.08)",
                    },
                    "30%": {
                      transform: "rotate(13deg) scale(1.08)",
                    },
                    "45%": {
                      transform: "rotate(-10deg)",
                    },
                    "60%": {
                      transform: "rotate(10deg)",
                    },
                    "75%": {
                      transform: "rotate(-5deg)",
                    },
                    "90%": {
                      transform: "rotate(5deg)",
                    },
                  },

                  "&:hover": {
                    transform: "translateY(-2px)",
                  },

                  transition: "all 0.2s ease",
                }}
              >
                <SupportAgentIcon
                  sx={{
                    fontSize: 29,
                    color: "#ea580c",
                    animation: animateNotification
                      ? "iconPulse 0.8s ease"
                      : "none",

                    "@keyframes iconPulse": {
                      "0%, 100%": {
                        transform: "scale(1)",
                      },
                      "50%": {
                        transform: "scale(1.2)",
                      },
                    },
                  }}
                />
              </Box>
            </Badge>
          </Tooltip>
        </Box>



        {/* NAVIGATION */}
        <Box
          sx={{
            flex: 1,
            width: "100%",
            minHeight: 0,

            display: "flex",
            flexDirection: "column",
            alignItems: "center",

            gap: 0.65,
            py: 0.8,

            overflowY: "auto",
            overflowX: "hidden",

            scrollbarWidth: "none",
            "&::-webkit-scrollbar": {
              display: "none",
            },
          }}
        >
          {menuItems?.map((item, index) => {
            const isActive =
              activeMenu === item.label ||
              item.nested?.some((sub) => sub.label === activeMenu);

            const Icon = item.icon;
            const iconColor =
              MENU_ICON_COLORS[index % MENU_ICON_COLORS.length];

            return (
              <Tooltip
                key={item.label}
                title={item.label}
                placement="right"
                arrow
              >
                <Box
                  role="button"
                  tabIndex={0}
                  onClick={(event) => handleMenuClick(item, event)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      handleMenuClick(item, event);
                    }
                  }}
                  sx={{
                    ...iconButtonStyle,

                    background: isActive
                      ? "linear-gradient(135deg, #168344 0%, #08743a 100%)"
                      : "transparent",

                    color: isActive
                      ? "#ffffff"
                      : isDark
                        ? "#cbd5e1"
                        : iconColor,

                    boxShadow: isActive
                      ? "0 4px 10px rgba(22,131,68,0.28)"
                      : "none",

                    transform: isActive
                      ? "scale(1.02)"
                      : "scale(1)",

                    "&:hover": {
                      background: isActive
                        ? "#08743a"
                        : isDark
                          ? "rgba(255,255,255,0.1)"
                          : "rgba(255,255,255,0.65)",

                      transform: "translateY(-1px)",
                    },
                  }}
                >
                  {Icon && (
                    <Icon
                      sx={{
                        fontSize: 19,
                        color: "inherit",
                      }}
                    />
                  )}
                </Box>
              </Tooltip>
            );
          })}
        </Box>

        {/* BOTTOM SECTION */}
        <Box
          sx={{
            width: "100%",
            minHeight: 104,

            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",

            gap: 1,

            py: 1,

            borderTop: isDark
              ? "1px solid rgba(255,255,255,0.08)"
              : "1px solid rgba(255,255,255,0.45)",
          }}
        >
          {/* USER AVATAR */}
          {LoadingProfilePicture ? (
            <Skeleton
              variant="circular"
              width={33}
              height={33}
            />
          ) : (
            <Tooltip title={emp_name || user.name} placement="right">
              <Avatar
                src={profilePhotoUrl || user.avatar}
                size="sm"
                onClick={handleAvatarClick}
                sx={{
                  width: 33,
                  height: 33,
                  minHeight: 33,

                  cursor: "pointer",

                  bgcolor: "#15803d",
                  color: "#ffffff",

                  fontSize: 13,
                  fontWeight: 700,

                  border: "2px solid rgba(255,255,255,0.8)",

                  boxShadow: "0 3px 9px rgba(15,23,42,0.12)",

                  "&:hover": {
                    transform: "scale(1.08)",
                  },

                  transition: "all 0.2s ease",
                }}
              >
                {emp_name?.charAt(0)}
              </Avatar>
            </Tooltip>
          )}

          {/* THEME TOGGLE */}
          <Tooltip
            title={isDark ? "Light Mode" : "Dark Mode"}
            placement="right"
          >
            <Box
              role="button"
              tabIndex={0}
              onClick={handleThemeToggle}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  handleThemeToggle();
                }
              }}
              sx={{
                width: 32,
                height: 32,

                display: "flex",
                alignItems: "center",
                justifyContent: "center",

                borderRadius: "50%",
                cursor: "pointer",

                color: isDark ? "#fbbf24" : "#64748b",

                "&:hover": {
                  background: isDark
                    ? "rgba(255,255,255,0.1)"
                    : "rgba(255,255,255,0.55)",
                },

                transition: "all 0.2s ease",
              }}
            >
              {isDark ? (
                <LightModeIcon sx={{ fontSize: 18 }} />
              ) : (
                <DarkModeIcon sx={{ fontSize: 18 }} />
              )}
            </Box>
          </Tooltip>
        </Box>
      </Box>

      {/* NESTED MENU POPUP */}
      <Menu
        anchorEl={nestedAnchorEl}
        open={Boolean(nestedAnchorEl)}
        onClose={handleNestedClose}
        placement="right-start"
        sx={popupMenuStyle}
      >
        {nestedMenuItem?.nested?.map((sub) => {
          const isSubActive = activeMenu === sub.label;

          return (
            <MenuItem
              key={sub.label}
              onClick={() => handleSubMenuClick(sub)}
              sx={{
                minHeight: 38,
                px: 1.3,
                mb: 0.4,

                fontSize: 12,
                fontWeight: isSubActive ? 700 : 600,

                color: isSubActive
                  ? "#15803d"
                  : isDark
                    ? "#cbd5e1"
                    : "#374151",

                bgcolor: isSubActive
                  ? isDark
                    ? "rgba(22,131,68,0.2)"
                    : "rgba(22,131,68,0.08)"
                  : "transparent",

                "&:hover": {
                  bgcolor: isDark
                    ? "rgba(255,255,255,0.08)"
                    : "#f0fdf4",
                  color: "#15803d",
                },
              }}
            >
              <Box
                sx={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Box
                  sx={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    bgcolor: isSubActive ? "#15803d" : "#94a3b8",
                  }}
                />
                {sub.label}
              </Box>

              <ChevronRightIcon sx={{ fontSize: 15, opacity: 0.5 }} />
            </MenuItem>
          );
        })}
      </Menu>

      {/* PROFILE MENU */}
      <Menu
        anchorEl={avatarAnchorEl}
        open={Boolean(avatarAnchorEl)}
        onClose={handleCloseAvatarMenu}
        placement="top-start"
        sx={{
          ...popupMenuStyle,
          minWidth: 220,
          mb: 1,
        }}
      >
        <Box
          sx={{
            px: 1.5,
            py: 1.2,
            mb: 0.5,

            borderBottom: isDark
              ? "1px solid rgba(255,255,255,0.1)"
              : "1px solid #f1f5f9",
          }}
        >
          <Typography
            sx={{
              fontSize: 12,
              fontWeight: 800,
              color: "#15803d",
            }}
          >
            {emp_name || user.name}
          </Typography>

          <Typography
            sx={{
              fontSize: 10,
              color: isDark ? "#94a3b8" : "#64748b",
              mt: 0.3,
            }}
          >
            {role || user.role}
          </Typography>
        </Box>

        <MenuItem
          onClick={() => {
            handleCloseAvatarMenu();
            navigate("/home/my-profile");
          }}
          sx={{
            minHeight: 40,
            borderRadius: 9,
            fontSize: 12,
            fontWeight: 600,
            gap: 1.2,
          }}
        >
          <AccountCircleIcon sx={{ fontSize: 19, color: "#15803d" }} />
          My Profile
        </MenuItem>

        <MenuItem
          onClick={() => {
            handleCloseAvatarMenu();
            setPasswordModalOpen(true);
          }}
          sx={{
            minHeight: 40,
            borderRadius: 9,
            fontSize: 12,
            fontWeight: 600,
            gap: 1.2,
          }}
        >
          <LockResetIcon sx={{ fontSize: 19, color: "#64748b" }} />
          Change Password
        </MenuItem>

        <Divider sx={{ my: 0.5 }} />

        <MenuItem
          onClick={handleLogout}
          sx={{
            minHeight: 40,
            borderRadius: 9,
            fontSize: 12,
            fontWeight: 600,
            gap: 1.2,
            color: "#dc2626",

            "&:hover": {
              bgcolor: "rgba(220,38,38,0.08)",
            },
          }}
        >
          <LogoutIcon sx={{ fontSize: 18 }} />
          Logout
        </MenuItem>
      </Menu>

      {/* LOGOUT MODAL */}
      <LogoutModal
        open={logoutModal}
        onClose={() => setLogoutModal(false)}
        onStartLogout={onLogout}
      />

      {/* CHANGE PASSWORD MODAL */}
      <ChangePasswordModal
        open={passwordModalOpen}
        onClose={() => setPasswordModalOpen(false)}
      />
    </Box>
  );
};

export default memo(ReusableSidebar);
