
import React, { memo } from "react";
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  Typography,
  useTheme,
} from "@mui/material";

const DashboardStatCard = ({ item, DashboardCount }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const total = Number(DashboardCount?.totalUploaded || 0);
  const count = Number(DashboardCount?.[item.key] || 0);

  const percentage =
    total > 0 ? ((count / total) * 100).toFixed(0) : 0;

  const currentStyle = {
    bg: isDark
      ? `${item.darkBg || "#1E293B"}`
      : `${item.lightBg || "#F1F5F9"}`,
    border: isDark
      ? "rgba(255,255,255,0.08)"
      : "rgba(203,213,225,0.7)",
    accent: item.color || "#2563EB",
  };

  return (
    <Card
      elevation={0}
      sx={{
        display: "flex",
        alignItems: "center",
        height: "100%",
        width: "100%",
        borderRadius: 3,
        background: currentStyle.bg,
        border: `1px solid ${currentStyle.border}`,
        borderTop: `5px solid ${currentStyle.accent}`,

        boxShadow: isDark
          ? "0 8px 25px rgba(0,0,0,0.20), inset 0 1px 0 rgba(255,255,255,0.05)"
          : "0 8px 25px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.85)",

        transition: "all 0.25s ease",

        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow: isDark
            ? "0 12px 30px rgba(0,0,0,0.30)"
            : "0 12px 30px rgba(0,0,0,0.09)",
        },
      }}
    >
      <CardContent
        sx={{
          width: "100%",
          p: 1.7,
          "&:last-child": {
            pb: 1.7,
          },
        }}
      >
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="flex-start"
          gap={1}
        >
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              sx={{
                color: isDark ? "#CBD5E1" : "#64748B",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.7px",
                fontSize: 10,
                mb: 0.5,
              }}
            >
              {item?.title}
            </Typography>

            <Typography
              sx={{
                fontWeight: 900,
                fontSize: {
                  xs: 27,
                  sm: 30,
                  md: 32,
                },
                lineHeight: 1.2,
                color: isDark ? "#F8FAFC" : "#1E293B",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {count}
            </Typography>

            {item.key !== "totalUploaded" && (
              <Typography
                sx={{
                  color: isDark ? "#94A3B8" : "#64748B",
                  fontSize: 10,
                  fontWeight: 700,
                  mt: 0.3,
                }}
              >
                of {total}
              </Typography>
            )}

            <Chip
              label={
                item.key === "totalUploaded"
                  ? "Overall Leads"
                  : `${percentage}%`
              }
              size="small"
              sx={{
                mt: 1,
                height: 24,
                bgcolor: isDark
                  ? `${item.color}20`
                  : `${item.color}18`,
                color: isDark
                  ? item.darkColor || item.color
                  : item.color,
                fontWeight: 800,
                fontSize: 10,
                borderRadius: 1.5,
              }}
            />
          </Box>

          <Avatar
            sx={{
              bgcolor: isDark
                ? `${item.color}25`
                : `${item.color}18`,
              color: isDark
                ? item.darkColor || item.color
                : item.color,
              width: 38,
              height: 38,
              borderRadius: 2,
              flexShrink: 0,
            }}
          >
            {item.icon}
          </Avatar>
        </Box>
      </CardContent>
    </Card>
  );
};

export default memo(DashboardStatCard);
