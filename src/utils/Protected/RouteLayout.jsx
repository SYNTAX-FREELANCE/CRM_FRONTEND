// src/utils/Protected/RouteLayout.js
import { Box } from "@mui/joy";
import { Navigate, Outlet } from "react-router-dom";
import { memo, } from "react";
import { useAuth } from "../../Context/AuthContext";
import ReusableSidebar from "../../CommonComponents/ReusableSidebar";

import { useThemeMode } from "../../Context/ThemeContext";

// Material UI Icons for dynamically generated sidebar

import { getMenu } from "../../Menu/menu";
import { useMediaQuery } from "@mui/material";
import MobileSidebar from "../../CommonComponents/MobileSidebar";
import { getAuthUser } from "../../constant/Constant";
import { useGetActiveModuleRightDetail } from "../../CommonCode/useQuery";
import NotificationListener from "../Events/NotificationListener";
import GlobalNotificationBlocker from '../../CommonComponents/GlobalNotificationBlocker';
import {
    NotificationProvider,
} from "../../Context/NotificationContext";



const RouteLayout = () => {

    const { isAuthenticated, loading, user, logout } = useAuth();
    const authUser = getAuthUser();
    const isMobile = useMediaQuery("(max-width: 768px)");
    const { role_id, id: userId, role } = authUser ?? {};
    const { data: RoleRights = [] } = useGetActiveModuleRightDetail(role_id);


    const Menu = getMenu(RoleRights, userId, role);
    const { mode } = useThemeMode();

    // const Menu = getMenu(RoleRights);

    if (loading) {
        return (
            <Box sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100vh"
            }}>
                <span>Loading...</span>
            </Box>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return (
        <NotificationProvider>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "row",
                    height: "100vh",
                    overflow: "hidden",

                    background: mode === "dark"
                        ? "linear-gradient(135deg, #0f172a 0%, #172d32 50%, #101e26 100%)"
                        : "linear-gradient(120deg, #dcefe5 0%, #e8f4eb 45%, #e1f1e7 100%)",

                    position: "relative",

                    "&::before": {
                        content: '""',
                        position: "absolute",
                        inset: 0,
                        background: mode === "dark"
                            ? `
                    radial-gradient(at 10% 15%, rgba(45, 212, 191, 0.07) 0%, transparent 45%),
                    radial-gradient(at 90% 80%, rgba(16, 185, 129, 0.06) 0%, transparent 45%)
                `
                            : `
                    radial-gradient(at 5% 100%, rgba(255, 222, 153, 0.38) 0%, transparent 38%),
                    radial-gradient(at 95% 5%, rgba(185, 226, 195, 0.22) 0%, transparent 40%),
                    radial-gradient(at 50% 50%, rgba(255, 255, 255, 0.20) 0%, transparent 65%)
                `,
                        pointerEvents: "none",
                        zIndex: 0,
                    },

                    "&::after": {
                        content: '""',
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: "1px",
                        background: mode === "dark"
                            ? "rgba(255,255,255,0.08)"
                            : "rgba(255,255,255,0.65)",
                        pointerEvents: "none",
                        zIndex: 1,
                    },
                }}
            >
                {userId && (
                    <NotificationListener userId={userId} />
                )}

                {/* GLOBAL BLOCKING NOTIFICATION POPUP */}
                <GlobalNotificationBlocker />
                {/* MOBILE TOP SIDEBAR */}
                {isMobile && (
                    <Box
                        sx={{
                            position: "fixed",
                            top: 0,
                            left: 0,
                            right: 0,
                            height: 60,
                            width: 20,
                            zIndex: 1200,
                            display: "flex",
                            alignItems: "center",
                            px: 2,

                        }}
                    >
                        <MobileSidebar
                            menuItems={Menu}
                            user={{
                                name: user?.username || "Employee",
                                role: user?.role_name || "User",
                            }}
                            onLogout={logout}
                        />
                    </Box>
                )}

                {/* DESKTOP SIDEBAR */}
                {!isMobile && (
                    <Box
                        sx={{
                            height: "100vh",
                            flexShrink: 0,
                        }}
                    >
                        <ReusableSidebar
                            menuItems={Menu}
                            user={{
                                name: user?.username || "Employee",
                                role: user?.role_name || "User",
                                avatar: "",
                            }}
                            onLogout={logout}
                        />
                    </Box>
                )}

                {/* MAIN CONTENT */}
                <Box
                    sx={{
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                        minWidth: 0,
                        height: "100vh",
                        pt: isMobile ? 3 : 0, // IMPORTANT: space for top bar
                    }}
                >
                    <Box
                        sx={{
                            flex: 1,
                            overflowY: "auto",
                            p: 2,
                            scrollbarWidth: "none",
                            msOverflowStyle: "none",
                            "&::-webkit-scrollbar": {
                                display: "none",
                            },
                        }}
                    >
                        <Outlet />
                    </Box>
                </Box>
            </Box>
        </NotificationProvider>
    );

};

export default memo(RouteLayout);
