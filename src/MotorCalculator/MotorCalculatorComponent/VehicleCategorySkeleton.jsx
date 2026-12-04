import React from "react";
import { Box, Skeleton, useTheme } from "@mui/material";

const VehicleCategorySkeleton = () => {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    const cardBackground = isDark
        ? "rgba(15, 23, 42, 0.92)"
        : "#ffffff";

    const cardBorder = isDark
        ? "1px solid rgba(255,255,255,0.12)"
        : "1px solid rgba(0,0,0,0.08)";

    const skeletonBackground = isDark
        ? "rgba(255,255,255,0.10)"
        : "rgba(0,0,0,0.08)";

    return (
        <Box
            sx={{
                width: "100%",
                minHeight: "100vh",
                p: { xs: 2, sm: 3, md: 4 },
                overflow: "hidden",
            }}
        >
            {/* HEADER SKELETON */}
            <Box sx={{ mb: 3 }}>
                <Skeleton
                    variant="text"
                    width={120}
                    height={22}
                    sx={{ bgcolor: skeletonBackground }}
                />

                <Skeleton
                    variant="text"
                    sx={{
                        width: { xs: 220, sm: 320 },
                        height: 42,
                        bgcolor: skeletonBackground,
                    }}
                />

                <Skeleton
                    variant="text"
                    width="65%"
                    height={22}
                    sx={{ bgcolor: skeletonBackground }}
                />
            </Box>

            {/* CATEGORY GRID SKELETON */}
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "repeat(2, minmax(0, 1fr))",
                        sm: "repeat(3, minmax(0, 1fr))",
                        md: "repeat(4, minmax(0, 1fr))",
                    },
                    gap: { xs: 1.5, sm: 2, md: 2.5 },
                }}
            >
                {Array.from({ length: 8 }).map((_, index) => (
                    <Box
                        key={index}
                        sx={{
                            minHeight: { xs: 165, sm: 180 },
                            p: { xs: 1.5, sm: 2 },
                            borderRadius: "24px",
                            background: cardBackground,
                            border: cardBorder,
                            boxShadow: isDark
                                ? "none"
                                : "0 4px 16px rgba(0,0,0,0.04)",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <Skeleton
                            variant="rounded"
                            animation="wave"
                            sx={{
                                width: { xs: 85, sm: 95, md: 100 },
                                height: { xs: 65, sm: 75, md: 80 },
                                borderRadius: 2,
                                bgcolor: skeletonBackground,
                                mb: 1.5,
                            }}
                        />

                        <Skeleton
                            variant="text"
                            animation="wave"
                            width="55%"
                            height={18}
                            sx={{ bgcolor: skeletonBackground }}
                        />

                        <Skeleton
                            variant="text"
                            animation="wave"
                            width="75%"
                            height={24}
                            sx={{ bgcolor: skeletonBackground }}
                        />

                        <Skeleton
                            variant="rounded"
                            animation="wave"
                            width={55}
                            height={5}
                            sx={{
                                borderRadius: 5,
                                bgcolor: skeletonBackground,
                                mt: 1,
                            }}
                        />
                    </Box>
                ))}
            </Box>
        </Box>
    );
};

export default VehicleCategorySkeleton;