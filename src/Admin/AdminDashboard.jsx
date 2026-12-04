import React, { memo, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  Button,
  LinearProgress,
  Chip,
  useTheme,
  Grid,
} from "@mui/material";
import {
  People,
  Phone,
  EventAvailable,
  TrendingUp,
  UploadFile,
  Settings,
  ArrowUpward,
  CalendarToday,
  Email,
} from "@mui/icons-material";
import { getAuthUser } from "../constant/Constant";
import DashboardDateFilter from "./Components/DashboardDateFilter";
import { format, subDays } from "date-fns";
import { useAdminDashBoardCounts, useAllEmployeeRecentActivity, useTopEmployess } from "../CommonCode/useQuery";
import { getActivityDetails } from "../CommonCode/Reusable";
import TopSalesExecutivesSkeleton from "../SkeletonComponent/TopSalesExecutivesSkeleton";
import TopSalesExecutives from "./Components/TopSalesExecutives";
import DashboardStatCard from "./Components/DashboardStatCard";
import DashboardStatCardSkeleton from "../SkeletonComponent/DashboardStatCardSkeleton";
import ActivityCard from "./Components/ActivityCard";
import ActivityCardSkeleton from "../SkeletonComponent/ActivityCardSkeleton";


const stats = [
  {
    title: "Completed",
    key: "totalCompleted",
    icon: <TrendingUp />,
    color: "#16A34A",
    darkColor: "#4ADE80",
    lightBg: "linear-gradient(110deg, #F0FDF4 0%, #DCFCE7 100%)",
    darkBg: "linear-gradient(110deg, #102C25 0%, #142F25 100%)",
  },
  {
    title: "New",
    key: "totalNew",
    icon: <People />,
    color: "#2563EB",
    darkColor: "#60A5FA",
    lightBg: "linear-gradient(110deg, #EFF6FF 0%, #DBEAFE 100%)",
    darkBg: "linear-gradient(110deg, #172B43 0%, #1C3552 100%)",
  },
  {
    title: "Callback",
    key: "totalCallback",
    icon: <Phone />,
    color: "#D97706",
    darkColor: "#FBBF24",
    lightBg: "linear-gradient(110deg, #FFFBEB 0%, #FEF3C7 100%)",
    darkBg: "linear-gradient(110deg, #382B18 0%, #49351B 100%)",
  },
  {
    title: "Quote",
    key: "totalQuote",
    icon: <Email />,
    color: "#0891B2",
    darkColor: "#22D3EE",
    lightBg: "linear-gradient(110deg, #ECFEFF 0%, #CFFAFE 100%)",
    darkBg: "linear-gradient(110deg, #16333D 0%, #1B414C 100%)",
  },
  {
    title: "Appointment",
    key: "totalAppointment",
    icon: <EventAvailable />,
    color: "#EA580C",
    darkColor: "#FB923C",
    lightBg: "linear-gradient(110deg, #FFF7ED 0%, #FFEDD5 100%)",
    darkBg: "linear-gradient(110deg, #3B281B 0%, #49301F 100%)",
  },
  {
    title: "Capture",
    key: "totalSold",
    icon: <TrendingUp />,
    color: "#059669",
    darkColor: "#34D399",
    lightBg: "linear-gradient(110deg, #ECFDF5 0%, #D1FAE5 100%)",
    darkBg: "linear-gradient(110deg, #102F29 0%, #174137 100%)",
  },
  {
    title: "Lost",
    key: "totalLost",
    icon: <TrendingUp />,
    color: "#DC2626",
    darkColor: "#F87171",
    lightBg: "linear-gradient(110deg, #FEF2F2 0%, #FEE2E2 100%)",
    darkBg: "linear-gradient(110deg, #3B2022 0%, #482629 100%)",
  },
];




const AdminDashboard = () => {

  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const authUser = getAuthUser();
  const today = new Date();
  const [dateFilter, setDateFilter] = useState("7days");

  const [fromDate, setFromDate] = useState(
    format(subDays(today, 6), "yyyy-MM-dd")
  );

  const [toDate, setToDate] = useState(
    format(today, "yyyy-MM-dd")
  );

  const { data: DashboardCount, isLoading: LoadingDashboardCount } = useAdminDashBoardCounts(fromDate, toDate)
  const { data: RecentActivities, isLoading: LoadingRecentActivities } = useAllEmployeeRecentActivity()
  const { data: ToSaleEmployees = [], isLoading: LoadingTopEmployees } = useTopEmployess();


  return (
    <Box
      sx={{
        height: "100vh",
        overflow: "auto",
        scrollbarWidth: "none",
        msOverflowStyle: "none",
        "&::-webkit-scrollbar": {
          display: "none",
        },
        pb: 2
      }}
    >
      {/* Header Section */}
      <Card
        sx={{
          borderRadius: 5,
          px: 2,
          py: 2,
          mb: 4,
          background: "linear-gradient(110deg, #164e63 0%, #087e91 55%, #8a9d54 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative Circles */}
        <Box
          sx={{
            position: "absolute",
            top: -80,
            right: "25%",
            width: 180,
            height: 180,
            borderRadius: "50%",
            bgcolor: "rgba(255,255,255,0.05)",
            pointerEvents: "none",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            bottom: -100,
            left: "35%",
            width: 200,
            height: 200,
            borderRadius: "50%",
            bgcolor: "rgba(255,255,255,0.04)",
            pointerEvents: "none",
          }}
        />
        <Grid container spacing={2} alignItems="center" justifyContent={'space-between'}>
          <Grid item xs={12} md={8}>
            <Typography fontSize={{ xs: 16, sm: 20, md: 26 }} fontWeight={900} color="#fff">
              WELCOME BACK {authUser?.emp_name?.toUpperCase() || "EMPLOYEE"}.
            </Typography>
            <Typography fontSize={{ xs: 10, sm: 11, md: 13 }} color="rgba(255,255,255,0.88)">
              Track calls, follow-ups, appointments, renewals, and overall performance in one place.
            </Typography>
          </Grid>

          <Grid item xs={12} md={4}>
            <DashboardDateFilter
              value={dateFilter}
              onChange={setDateFilter}
              fromDate={fromDate}
              toDate={toDate}
              onFromDateChange={setFromDate}
              onToDateChange={setToDate}
            />
          </Grid>
        </Grid>
      </Card>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, minmax(0, 1fr))",
            sm: "repeat(3, minmax(0, 1fr))",
            md: "repeat(4, minmax(0, 1fr))",
            lg: "repeat(5, minmax(0, 1fr))",
            xl: "repeat(7, minmax(0, 1fr))",
          },
          gap: 1,
          width: "100%",
        }}
      >
        {
          LoadingDashboardCount
            ? Array.from({ length: stats.length }).map((_, index) => (
              <DashboardStatCardSkeleton key={index} />
            ))
            : stats?.map((item, index) => (
              <Box key={index}>
                <DashboardStatCard
                  item={item}
                  DashboardCount={DashboardCount}
                />
              </Box>
            ))}
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", xl: "row" },
          gap: 2,
          mt: 2,
          height: {
            xs: "auto",
            lg: "60vh",
          },
        }}>
        <Box
          sx={{
            flex: 2,
            minWidth: 0,
            minHeight: {
              xs: 450,
              lg: 0,
            },
            height: {
              lg: "100%",
            },
          }}
        >
          <Card
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              borderRadius: 5,
              boxShadow: isDark ? "0 8px 30px rgba(0,0,0,0.5)" : "0 8px 30px rgba(0,0,0,0.06)",
              // border: isDark ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(255,255,255,0.8)",
              bgcolor: isDark ? "rgba(30,41,59,0.7)" : "#fff",
            }}
          >
            {/* Header */}
            <Box
              sx={{
                p: 3,
                background: isDark
                  ? "rgba(15, 23, 42, 0.92)"
                  : "linear-gradient(80deg, #d4f2ec 0%, #d8f4ed 48%, #f8f0d1 100%)",
                border: isDark
                  ? "1px solid rgba(255,255,255,0.12)"
                  : "1px solid rgba(255,255,255,0.85)",

                boxShadow: "0 8px 25px rgba(0,0,0,0.12)",
                flexShrink: 0,
              }}
            >
              <Typography fontSize={22} fontWeight={700} color={isDark ? "#f8fafc" : "inherit"}>
                Recent Activities
              </Typography>
            </Box>

            {/* Scroll only on Desktop */}
            <Box
              sx={{
                flex: 1,
                p: 2,
                background: isDark
                  ? "linear-gradient(110deg, #10292cff 0%, #142f25 100%)"
                  : "linear-gradient(110deg, #e8f5ed 0%, #dcefe3 100%)",
                // border: isDark
                //   ? "1px solid rgba(255,255,255,0.12)"
                //   : "1px solid rgba(255,255,255,0.85)",

                // boxShadow: "0 8px 25px rgba(0,0,0,0.12)",
                overflowY: {
                  xs: "visible",
                  lg: "auto",
                },
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                "&::-webkit-scrollbar": {
                  display: "none",
                },
              }}
            >
              {
                LoadingRecentActivities
                  ? Array.from({ length: 5 }).map((_, index) => (
                    <ActivityCardSkeleton key={index} />
                  ))
                  : RecentActivities?.map((activity, index) => {
                    const { icon, color, bgcolor } = getActivityDetails(activity);
                    return (
                      <ActivityCard
                        key={activity.activity_id || activity.changed_at}
                        activity={activity}
                        icon={icon}
                        color={color}
                        bgcolor={bgcolor}
                      />
                    );
                  })}
            </Box>
          </Card>
        </Box>

        <Box
          sx={{
            flex: 1,
            minHeight: {
              xs: 320,
              sm: 320,
              md: 350,
              lg: 0,
            },
            height: {
              lg: "100%",
            },
          }}
        >
          {LoadingTopEmployees ? (
            <TopSalesExecutivesSkeleton />
          ) : (
            <TopSalesExecutives data={ToSaleEmployees} />
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default memo(AdminDashboard);