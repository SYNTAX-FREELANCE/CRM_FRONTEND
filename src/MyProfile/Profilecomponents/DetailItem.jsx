
import React, { memo } from "react";
import { Box, Typography, useTheme } from "@mui/joy";

const DetailItem = ({ icon, text, color = "#f47207" }) => {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                px: 1.5,
                py: 1.25,
                borderRadius: "13px",

                background: isDark
                    ? "rgba(15, 23, 42, 0.55)"
                    : "rgba(255, 255, 255, 0.42)",

                border: isDark
                    ? "1px solid rgba(255,255,255,0.09)"
                    : "1px solid rgba(255,255,255,0.75)",

                boxShadow: "0 3px 12px rgba(0,0,0,0.04)",

                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",

                transition: "all 0.2s ease",

                "&:hover": {
                    background: isDark
                        ? "rgba(30, 41, 59, 0.8)"
                        : "rgba(255, 255, 255, 0.72)",
                    transform: "translateX(3px)",
                    boxShadow: "0 5px 15px rgba(0,0,0,0.07)",
                },
            }}
        >
            {/* ICON CONTAINER */}
            <Box
                sx={{
                    width: 34,
                    height: 34,
                    minWidth: 34,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "10px",

                    background: isDark
                        ? "rgba(255,255,255,0.07)"
                        : "rgba(255,255,255,0.75)",

                    border: isDark
                        ? "1px solid rgba(255,255,255,0.08)"
                        : "1px solid rgba(255,255,255,0.9)",

                    color,
                    "& svg": {
                        fontSize: 17,
                    },
                }}
            >
                {icon}
            </Box>

            {/* DETAIL TEXT */}
            <Typography
                sx={{
                    fontSize: { xs: 12, sm: 13 },
                    fontWeight: 700,
                    lineHeight: 1.5,
                    color: isDark ? "#f1f5f9" : "#334155",
                    overflowWrap: "anywhere",
                }}
            >
                {text || "Not available"}
            </Typography>
        </Box>
    );
};

export default memo(DetailItem);
