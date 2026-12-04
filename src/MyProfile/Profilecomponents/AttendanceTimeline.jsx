import React, { memo } from "react";
import {
    Box,
    Chip,
    Paper,
    Stack,
    Typography,
} from "@mui/material";

import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";
import TimerOutlinedIcon from "@mui/icons-material/TimerOutlined";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";

import { format } from "date-fns";
import { useTheme } from "@mui/material/styles";

const AttendanceTimeline = ({ attendance = [] }) => {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    if (!attendance.length) return null;

    const active = attendance.some(
        (item) => item.logout_time == null
    );

    const glassBackground = isDark
        ? "rgba(15, 23, 42, 0.65)"
        : "rgba(255, 255, 255, 0.48)";

    const glassBorder = isDark
        ? "1px solid rgba(255,255,255,0.10)"
        : "1px solid rgba(255,255,255,0.85)";

    const textColor = isDark ? "#f1f5f9" : "#334155";

    const detailCardSx = {
        display: "flex",
        alignItems: "center",
        gap: 1,
        p: 1,
        borderRadius: "10px",
        background: isDark
            ? "rgba(255,255,255,0.035)"
            : "rgba(255,255,255,0.55)",
        border: isDark
            ? "1px solid rgba(255,255,255,0.06)"
            : "1px solid rgba(255,255,255,0.8)",
        minWidth: 0,
        flex: 1,
    };

    return (
        <Box
            elevation={0}
            sx={{
                p: 1.5,
                borderRadius: "14px",

                // background: glassBackground,
                // border: glassBorder,

                // boxShadow: "0 4px 15px rgba(0,0,0,0.05)",

                // backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",

                height: {
                    xs: 350,
                    sm: 420,
                    md: "calc(100vh - 560px)",
                },

                minHeight: 0,
                display: "flex",
                flexDirection: "column",
            }}
        >
            {/* HEADER */}
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={2}
            >
                <Box>
                    <Typography
                        sx={{
                            fontSize: 13,
                            fontWeight: 800,
                            color: textColor,
                        }}
                    >
                        Attendance Sessions
                    </Typography>

                    <Typography
                        sx={{
                            fontSize: 11,
                            fontWeight: 600,
                            color: "text.secondary",
                            mt: 0.3,
                        }}
                    >
                        {attendance.length} Session(s) recorded
                    </Typography>
                </Box>

                <Chip
                    icon={
                        <FiberManualRecordIcon
                            sx={{ fontSize: "9px !important" }}
                        />
                    }
                    label={active ? "Working" : "Logged Out"}
                    size="small"
                    color={active ? "success" : "default"}
                    sx={{
                        fontSize: 10,
                        fontWeight: 800,
                        borderRadius: "8px",
                        background: active
                            ? "rgba(16,185,129,0.10)"
                            : isDark
                                ? "rgba(255,255,255,0.07)"
                                : "rgba(100,116,139,0.08)",
                        border: active
                            ? "1px solid rgba(16,185,129,0.2)"
                            : glassBorder,
                    }}
                />
            </Stack>

            {/* SCROLLABLE SESSIONS */}
            <Box
                sx={{
                    flex: 1,
                    minHeight: 0,
                    overflowY: "auto",
                    pr: 0.5,

                    scrollbarWidth: "thin",
                    scrollbarColor: isDark
                        ? "rgba(255,255,255,0.15) transparent"
                        : "rgba(100,116,139,0.2) transparent",

                    "&::-webkit-scrollbar": {
                        width: 4,
                    },

                    "&::-webkit-scrollbar-thumb": {
                        background: isDark
                            ? "rgba(255,255,255,0.15)"
                            : "rgba(100,116,139,0.2)",
                        borderRadius: 10,
                    },
                }}
            >
                <Stack spacing={1.5}>
                    {attendance.map((item, index) => {
                        const isActive = item.logout_time == null;

                        return (
                            <Paper
                                key={item.id}
                                elevation={0}
                                sx={{
                                    p: 1.5,
                                    borderRadius: "13px",

                                    background: isDark
                                        ? "rgba(15,23,42,0.55)"
                                        : "rgba(255,255,255,0.55)",

                                    border: isDark
                                        ? "1px solid rgba(255,255,255,0.09)"
                                        : "1px solid rgba(255,255,255,0.85)",

                                    boxShadow: "0 3px 12px rgba(0,0,0,0.04)",

                                    backdropFilter: "blur(10px)",
                                    WebkitBackdropFilter: "blur(10px)",

                                    transition: "all 0.2s ease",

                                    "&:hover": {
                                        background: isDark
                                            ? "rgba(30,41,59,0.8)"
                                            : "rgba(255,255,255,0.85)",
                                        transform: "translateY(-2px)",
                                        boxShadow: "0 6px 16px rgba(0,0,0,0.07)",
                                    },
                                }}
                            >
                                {/* SESSION HEADER */}
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                    alignItems="center"
                                    mb={1.5}
                                >
                                    <Stack
                                        direction="row"
                                        spacing={1}
                                        alignItems="center"
                                    >
                                        <Box
                                            sx={{
                                                width: 27,
                                                height: 27,
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                borderRadius: "8px",
                                                background: isActive
                                                    ? "rgba(16,185,129,0.12)"
                                                    : isDark
                                                        ? "rgba(255,255,255,0.07)"
                                                        : "rgba(100,116,139,0.08)",
                                            }}
                                        >
                                            <FiberManualRecordIcon
                                                sx={{
                                                    fontSize: 10,
                                                    color: isActive
                                                        ? "#10b981"
                                                        : "#94a3b8",
                                                }}
                                            />
                                        </Box>

                                        <Typography
                                            sx={{
                                                fontSize: {
                                                    xs: 12,
                                                    sm: 13,
                                                },
                                                fontWeight: 800,
                                                color: textColor,
                                            }}
                                        >
                                            Session {attendance.length - index}
                                        </Typography>
                                    </Stack>

                                    <Chip
                                        size="small"
                                        label={
                                            isActive
                                                ? "Active"
                                                : "Completed"
                                        }
                                        sx={{
                                            height: 23,
                                            fontSize: 10,
                                            fontWeight: 800,
                                            borderRadius: "7px",

                                            color: isActive
                                                ? "#059669"
                                                : isDark
                                                    ? "#cbd5e1"
                                                    : "#64748b",

                                            background: isActive
                                                ? "rgba(16,185,129,0.10)"
                                                : isDark
                                                    ? "rgba(255,255,255,0.07)"
                                                    : "rgba(100,116,139,0.08)",

                                            border: isActive
                                                ? "1px solid rgba(16,185,129,0.18)"
                                                : glassBorder,
                                        }}
                                    />
                                </Stack>

                                {/* SESSION DETAILS */}
                                <Stack
                                    direction={{
                                        xs: "column",
                                        md: "row",
                                    }}
                                    spacing={1}
                                >
                                    {/* LOGIN */}
                                    <Box sx={detailCardSx}>
                                        <Box
                                            sx={{
                                                width: 30,
                                                height: 30,
                                                minWidth: 30,
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                borderRadius: "8px",
                                                background: "rgba(16,185,129,0.10)",
                                                color: "#10b981",
                                            }}
                                        >
                                            <LoginIcon sx={{ fontSize: 16 }} />
                                        </Box>

                                        <Box sx={{ minWidth: 0 }}>
                                            <Typography
                                                sx={{
                                                    fontSize: 9,
                                                    fontWeight: 700,
                                                    color: "text.secondary",
                                                }}
                                            >
                                                Login
                                            </Typography>

                                            <Typography
                                                sx={{
                                                    fontSize: {
                                                        xs: 10,
                                                        sm: 11,
                                                    },
                                                    fontWeight: 700,
                                                    color: textColor,
                                                    overflowWrap: "anywhere",
                                                }}
                                            >
                                                {format(
                                                    new Date(item.login_time),
                                                    "dd MMM yyyy hh:mm a"
                                                )}
                                            </Typography>
                                        </Box>
                                    </Box>

                                    {/* LOGOUT */}
                                    <Box sx={detailCardSx}>
                                        <Box
                                            sx={{
                                                width: 30,
                                                height: 30,
                                                minWidth: 30,
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                borderRadius: "8px",
                                                background: "rgba(239,68,68,0.10)",
                                                color: "#ef4444",
                                            }}
                                        >
                                            <LogoutIcon sx={{ fontSize: 16 }} />
                                        </Box>

                                        <Box sx={{ minWidth: 0 }}>
                                            <Typography
                                                sx={{
                                                    fontSize: 9,
                                                    fontWeight: 700,
                                                    color: "text.secondary",
                                                }}
                                            >
                                                Logout
                                            </Typography>

                                            <Typography
                                                sx={{
                                                    fontSize: {
                                                        xs: 10,
                                                        sm: 11,
                                                    },
                                                    fontWeight: 700,
                                                    color: textColor,
                                                    overflowWrap: "anywhere",
                                                }}
                                            >
                                                {item.logout_time
                                                    ? format(
                                                        new Date(item.logout_time),
                                                        "dd MMM yyyy hh:mm a"
                                                    )
                                                    : "Currently Working"}
                                            </Typography>
                                        </Box>
                                    </Box>

                                    {/* PRODUCTIVITY */}
                                    <Box sx={detailCardSx}>
                                        <Box
                                            sx={{
                                                width: 30,
                                                height: 30,
                                                minWidth: 30,
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                borderRadius: "8px",
                                                background: "rgba(249,115,22,0.10)",
                                                color: "#f97316",
                                            }}
                                        >
                                            <TimerOutlinedIcon
                                                sx={{ fontSize: 17 }}
                                            />
                                        </Box>

                                        <Box sx={{ minWidth: 0 }}>
                                            <Typography
                                                sx={{
                                                    fontSize: 9,
                                                    fontWeight: 700,
                                                    color: "text.secondary",
                                                }}
                                            >
                                                Productivity
                                            </Typography>

                                            <Typography
                                                sx={{
                                                    fontSize: {
                                                        xs: 10,
                                                        sm: 11,
                                                    },
                                                    fontWeight: 800,
                                                    color: textColor,
                                                }}
                                            >
                                                {item.productivity_hours} hrs
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Stack>
                            </Paper>
                        );
                    })}
                </Stack>
            </Box>
        </Box>
    );
};

export default memo(AttendanceTimeline);
