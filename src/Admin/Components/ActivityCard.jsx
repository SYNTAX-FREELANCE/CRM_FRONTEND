
import React, { memo } from "react";
import { Avatar, Box, Typography, useTheme } from "@mui/material";
import { format } from "date-fns";

const ActivityCard = ({ activity, icon, color, bgcolor }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        mb: 2,
        p: 2,
        borderRadius: 3,

        background: isDark
          ? "linear-gradient(110deg, #172B43 0%, #1C3552 100%)"
          : "linear-gradient(110deg, #faffefff 0%, #DBEAFE 100%)",

        border: isDark
          ? "1px solid rgba(96, 165, 250, 0.12)"
          : "1px solid rgba(191, 219, 254, 0.8)",

        boxShadow: isDark
          ? "0 8px 25px rgba(0,0,0,0.20), inset 0 1px 0 rgba(255,255,255,0.07)"
          : "0 8px 25px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.85)",

        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",

        transition: "all 0.25s ease",
        cursor: "pointer",

        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: isDark
            ? "0 12px 30px rgba(0,0,0,0.30), inset 0 1px 0 rgba(255,255,255,0.12)"
            : "0 12px 30px rgba(0,0,0,0.09), inset 0 1px 0 rgba(255,255,255,1)",
        },
      }}
    >
      <Avatar
        sx={{
          bgcolor: color,
          width: 36,
          height: 36,
          mr: 2,
          borderRadius: "50%",
        }}
      >
        {icon}
      </Avatar>

      <Box sx={{ flex: 1 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 0.5,
          }}
        >
          <Typography
            fontSize={14}
            fontWeight={700}
            color={isDark ? "#F8FAFC" : "inherit"}
          >
            {activity?.name}
          </Typography>

          <Box
            sx={{
              px: 1.5,
              py: 0.5,
              bgcolor: bgcolor,
              color: color,
              borderRadius: 2,
            }}
          >
            <Typography fontSize={8} fontWeight={800}>
              {activity?.status_name}
            </Typography>
          </Box>
        </Box>

        <Typography
          fontSize={10}
          fontWeight={500}
          color={isDark ? "#CBD5E1" : "inherit"}
        >
          {activity?.remarks}
        </Typography>

        <Typography
          fontSize={8}
          color={isDark ? "#94A3B8" : "text.secondary"}
          sx={{ mt: 0.5 }}
        >
          {format(new Date(activity.changed_at), "dd MMM yyyy, hh:mm a")}
        </Typography>
      </Box>
    </Box>
  );
};

export default memo(ActivityCard);
