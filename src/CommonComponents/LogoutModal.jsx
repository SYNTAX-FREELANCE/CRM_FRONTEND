import React from "react";
import { Box, Typography, Modal, Button } from "@mui/joy";
import LogoutIcon from "@mui/icons-material/Logout";
import { useThemeMode } from "../Context/ThemeContext";

const LogoutModal = ({ open, onClose, onStartLogout }) => {
    const { mode } = useThemeMode();
    const isDark = mode === "dark";

    const [logoutCountdown, setLogoutCountdown] = React.useState(null);

    const cancelLogout = React.useCallback(() => {
        setLogoutCountdown(null);
        onClose?.();
    }, [onClose]);

    React.useEffect(() => {
        if (!open || logoutCountdown === null) return;

        if (logoutCountdown === 0) {
            setLogoutCountdown(null);
            onClose?.();
            onStartLogout?.();
            return;
        }

        const timer = setTimeout(() => {
            setLogoutCountdown((prev) =>
                prev !== null ? prev - 1 : null
            );
        }, 1000);

        return () => clearTimeout(timer);
    }, [open, logoutCountdown, onClose, onStartLogout]);

    React.useEffect(() => {
        if (!open) {
            setLogoutCountdown(null);
        }
    }, [open]);

    return (
        <Modal
            open={open}
            onClose={cancelLogout}
            disablePortal={false}
            sx={{
                position: "fixed",
                zIndex: 99999,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
            slotProps={{
                backdrop: {
                    sx: {
                        position: "fixed",
                        inset: 0,
                        zIndex: -1,
                        backgroundColor: "rgba(15, 23, 42, 0.55)",
                    },
                },
            }}
        >
            <Box
                sx={{
                    width: { xs: "90%", sm: 340 },
                    maxWidth: "400px",
                    bgcolor: isDark ? "#1e293b" : "#ffffff",
                    borderRadius: { xs: 16, sm: 24 },
                    p: { xs: 2.5, sm: 4 },
                    textAlign: "center",
                    position: "relative",
                    overflow: "hidden",
                    border: isDark ? "1px solid rgba(255,255,255,0.1)" : "none",
                    outline: "none",
                }}
            >
                <Box
                    sx={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: 24,
                        border: "2px solid rgba(246, 159, 59, 0.3)",
                        boxShadow: "0 0 40px rgba(59, 130, 246, 0.15)",
                        pointerEvents: "none",
                    }}
                />

                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 72,
                        height: 72,
                        borderRadius: "50%",
                        bgcolor: "rgba(59, 130, 246, 0.15)",
                        border: "2px solid rgba(59, 130, 246, 0.4)",
                        mb: 3,
                        mx: "auto",
                    }}
                >
                    <LogoutIcon sx={{ fontSize: 36, color: "#3b82f6" }} />
                </Box>

                <Typography
                    fontWeight={700}
                    fontSize="22px"
                    sx={{
                        color: isDark ? "#f8fafc" : "#030303",
                        mb: 1.5,
                    }}
                >
                    {logoutCountdown !== null
                        ? "Logging Out"
                        : "Logout Confirmation"}
                </Typography>

                <Typography
                    sx={{
                        color: isDark ? "#94a3b8" : "#6b7280",
                        lineHeight: 1.7,
                        fontSize: "15px",
                        mb: 3,
                    }}
                >
                    {logoutCountdown !== null ? (
                        <>
                            Session ends soon{" "}
                            <Typography
                                component="span"
                                sx={{
                                    color: "#ea580c",
                                    fontWeight: 800,
                                    fontSize: "18px",
                                    display: "inline",
                                }}
                            >
                                {logoutCountdown}
                            </Typography>{" "}
                            sec
                        </>
                    ) : (
                        "Do you want to logout from your account?"
                    )}
                </Typography>

                <Box sx={{ display: "flex", gap: 1.5 }}>
                    <Button
                        variant="outlined"
                        onClick={cancelLogout}
                        sx={{
                            flex: 1,
                            py: 1.4,
                            borderRadius: 12,
                            fontWeight: 600,
                            fontSize: "14px",
                            border: "1px solid rgba(148, 163, 184, 0.3)",
                            bgcolor: isDark
                                ? "rgba(148, 163, 184, 0.15)"
                                : "rgba(148, 163, 184, 0.1)",
                            color: isDark ? "#cbd5e1" : "#94a3b8",
                            boxShadow: "none",
                            "&:hover": {
                                bgcolor: isDark
                                    ? "rgba(148, 163, 184, 0.25)"
                                    : "rgba(148, 163, 184, 0.2)",
                            },
                        }}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="solid"
                        onClick={() => setLogoutCountdown(5)}
                        disabled={logoutCountdown !== null}
                        sx={{
                            flex: 1,
                            py: 1.4,
                            borderRadius: 12,
                            fontWeight: 700,
                            fontSize: "14px",
                            bgcolor: "#f4a32a",
                            boxShadow: "0 8px 24px rgba(59, 130, 246, 0.3)",
                            color: "#ffffff",
                            "&:hover:not(:disabled)": {
                                bgcolor: "#2563eb",
                                boxShadow: "0 8px 24px rgba(37, 99, 235, 0.4)",
                            },
                        }}
                    >
                        {logoutCountdown !== null
                            ? "Logging out..."
                            : "Clear Session"}
                    </Button>
                </Box>
            </Box>
        </Modal>
    );
};

export default LogoutModal;
