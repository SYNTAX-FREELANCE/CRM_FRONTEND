import React, { useRef } from "react";
import { Box, Divider, Stack, Typography, Paper, Chip, Grid, Card, IconButton, useTheme } from "@mui/material";
import { motion } from "framer-motion";

import EmailIcon from "@mui/icons-material/Email";
import CallIcon from "@mui/icons-material/Call";
import WcIcon from "@mui/icons-material/Wc";
import CakeIcon from "@mui/icons-material/Cake";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import SchoolIcon from "@mui/icons-material/School";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ScheduleIcon from "@mui/icons-material/Schedule";
import logo from "../../src/assets/loginimages/companylogo.png";
import { SparkLineChart } from "@mui/x-charts";
import ActivityCard from "../Admin/Components/ActivityCard";
import { getActivityDetails } from "../CommonCode/Reusable";
import DetailItem from "./Profilecomponents/DetailItem";
import StatCard from "./Profilecomponents/StatCard";
import AnalyticsCard from "./Profilecomponents/AnalyticsCard";
import InfoCard from "./Profilecomponents/InfoCard";
import { getAuthUser } from "../constant/Constant";
import { useEmployeeRecentActivity, useGetAttendanceByDate, useGetUserAttendance, useProfilePhoto, useSingleEmployeeProfile } from "../CommonCode/useQuery";
import { format } from "date-fns";
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import { handleProfilePhotoChange } from "../CommonCode/CommonFun";
import { useQueryClient } from "@tanstack/react-query";
import ActivityCardSkeleton from "../SkeletonComponent/ActivityCardSkeleton";
import FloatingBackButton from "../CommonComponents/FloatingBackButton";
import AttendanceTimeline from "./Profilecomponents/AttendanceTimeline";

const MyProfilePage = () => {

    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';

    const authUser = getAuthUser();
    const queryClient = useQueryClient();

    const { id, role } = authUser ?? {}

    const TodayDate = format(new Date(), "yyyy-MM-dd");

    const { data: employee, isLoading: loadingEmp } = useSingleEmployeeProfile(id);

    const { data: attendanceData, isLoading: loadingAttendance } = useGetAttendanceByDate(id, TodayDate);
    const { data: RecentActivities, isLoading: LoadingRecentActivities } = useEmployeeRecentActivity(id)
    const { data: profilePhotoUrl = "" } = useProfilePhoto(id);

    const {
        data: attendance = [],
        isLoading: LoadingAttendance,
        refetch,
    } = useGetUserAttendance(id);

    const fileInputRef = useRef(null);
    const formatHours = (hours) => {
        if (!hours) return "--";

        const totalMinutes = Math.round(Number(hours) * 60);
        const hrs = Math.floor(totalMinutes / 60);
        const mins = totalMinutes % 60;

        return `${hrs}h ${mins}m`;
    };


    const pronounce = employee?.gender === "M" ? "He / Him" : "She / Her"
    const TotalCalls = employee?.total_assigned || 0;
    const TotalSold = employee?.total_sold || 0;
    const TotalLost = employee?.total_lost || 0;

    const stats = [
        {
            title: "Calls", value: TotalCalls, color: "#fa9d07", icon: <CallIcon sx={{
                fontSize: { xs: 14, sm: 18 }
            }} />
        },
        {
            title: "Sold", value: TotalSold, color: "#fa9d07", icon: <ShoppingCartIcon sx={{
                fontSize: { xs: 14, sm: 18 }
            }} />
        },
        {
            title: "Lost", value: TotalLost, color: "#fa9d07", icon: <ScheduleIcon sx={{
                fontSize: { xs: 14, sm: 18 }
            }} />
        },
    ];

    return (
        <Box
            sx={{
                height: "95vh",
                width: "100%",
                overflowY: "auto",
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                "&::-webkit-scrollbar": { display: "none" },

            }}
        >
            <Box
                sx={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    gap: 2,

                }}
            >
                <Box
                    sx={{
                        width: { xs: "100%", lg: "27%" },
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",

                        // GLASSY THEME
                        background: isDark
                            ? "rgba(15, 23, 42, 0.92)"
                            : "linear-gradient(80deg, #d4f2ec 0%, #d8f4ed 48%, #f8f0d1 100%)",

                        border: isDark
                            ? "1px solid rgba(255,255,255,0.12)"
                            : "1px solid rgba(255,255,255,0.85)",

                        boxShadow: "0 8px 25px rgba(0,0,0,0.12)",

                        backdropFilter: "blur(14px)",
                        WebkitBackdropFilter: "blur(14px)",

                        borderRadius: "18px",
                        p: 2,

                        transition: "all 0.25s ease",
                    }}
                >
                    <Box sx={{ width: "100%", display: "flex", justifyContent: "center", mb: 2 }}>
                        <Box
                            sx={{
                                width: { xs: 180, sm: 220, md: 200 },
                                height: { xs: 180, sm: 220, md: 200 },
                                borderRadius: "50%",
                                p: "6px",
                                background: "linear-gradient(135deg, #2563eb, #f97316)",
                                boxShadow: "0 12px 30px rgba(37, 99, 235, 0.22)",
                                position: "relative",
                            }}
                        >
                            <Box
                                sx={{
                                    width: "100%",
                                    height: "100%",
                                    borderRadius: "50%",
                                    overflow: "hidden",
                                    bgcolor: isDark ? "#1e293b" : "#e8e8e8",
                                }}
                            >
                                <img
                                    src={profilePhotoUrl ?? logo}
                                    alt="profile-picture"
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                    }}
                                />
                            </Box>

                            <IconButton
                                onClick={() => fileInputRef.current?.click()}
                                sx={{
                                    position: "absolute",
                                    right: 8,
                                    bottom: 8,
                                    bgcolor: "#2563eb",
                                    color: "#fff",
                                    width: 42,
                                    height: 42,
                                    "&:hover": {
                                        bgcolor: "#1d4ed8",
                                    },
                                }}
                            >
                                <CameraAltIcon fontSize="small" />
                            </IconButton>
                        </Box>

                        <input
                            ref={fileInputRef}
                            type="file"
                            hidden
                            accept="image/*"
                            onChange={(e) => handleProfilePhotoChange(e, id, queryClient)}
                        />
                    </Box>

                    <Typography
                        sx={{
                            fontSize: { xs: 18, sm: 22, md: 22, lg: 28 },
                            fontWeight: 800,
                            lineHeight: 1.2,
                            textAlign: "center",
                        }}
                    >
                        {employee?.name}
                    </Typography>

                    <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: "wrap", justifyContent: "center" }}>
                        <Chip label={pronounce} size="small" sx={{ fontWeight: 700 }} />
                        <Chip label={role} size="small" sx={{ fontWeight: 700 }} />
                    </Stack>

                    <Typography
                        sx={{
                            mt: 1.5,
                            fontSize: { xs: 10, sm: 12, md: 12, lg: 14 },
                            color: "text.secondary",
                            textAlign: "center",
                            px: 1,
                            lineHeight: 1.7,
                            fontWeight: 600
                        }}
                    >
                        Thejaswi Staffs Decription goes Here.Works for Almost 8 Hours.
                    </Typography>

                    <Divider sx={{ width: "100%", my: 2 }} />

                    <Stack spacing={1.2} sx={{ width: "100%" }}>
                        <DetailItem icon={<EmailIcon sx={{ fontSize: { xs: 12, sm: 16 } }} />} text={employee?.email} color="#f47207" />
                        <DetailItem icon={<CallIcon sx={{ fontSize: { xs: 12, sm: 16 } }} />} text={employee?.mobile_number_1} color="#f47207" />
                        <DetailItem icon={<WcIcon sx={{ fontSize: { xs: 12, sm: 16 } }} />} text={employee?.gender === "M " ? "Male" : "Female"} color="#f47207" />
                        <DetailItem icon={<CakeIcon sx={{ fontSize: { xs: 12, sm: 16 } }} />} text={`${employee?.age} Years`} color="#f47207" />
                        <DetailItem icon={<LocationOnIcon sx={{ fontSize: { xs: 12, sm: 16 } }} />} text={`${employee?.address}`} color="#f47207" />
                        <DetailItem icon={<SchoolIcon sx={{ fontSize: { xs: 12, sm: 16 } }} />} text={`${employee?.company_name}`} color="#f47207" />
                    </Stack>
                </Box>

                <Box
                    sx={{
                        width: { xs: "100%", lg: "50%" },
                        py: { xs: 2, md: 2 },
                        px: { xs: 1, md: 2 },

                        background: isDark
                            ? "rgba(15, 23, 42, 0.92)"
                            : "linear-gradient(80deg, #d4f2ec 0%, #d8f4ed 48%, #f8f0d1 100%)",

                        border: isDark
                            ? "1px solid rgba(255,255,255,0.12)"
                            : "1px solid rgba(255,255,255,0.85)",

                        boxShadow: "0 8px 25px rgba(0,0,0,0.12)",

                        backdropFilter: "blur(14px)",
                        WebkitBackdropFilter: "blur(14px)",

                        borderRadius: "18px",
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35 }}
                    >
                        <Stack spacing={2.5}>

                            {/* PROFILE OVERVIEW HEADER */}
                            <Box sx={{ px: 1 }}>
                                <Typography
                                    sx={{
                                        fontSize: { xs: 18, sm: 20 },
                                        fontWeight: 900,
                                        color: isDark ? "#f8fafc" : "#1e293b",
                                    }}
                                >
                                    Profile Overview
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: 12,
                                        fontWeight: 600,
                                        color: "text.secondary",
                                        mt: 0.4,
                                    }}
                                >
                                    Employee performance and account information
                                </Typography>
                            </Box>

                            {/* STAT CARDS */}
                            <Box
                                sx={{
                                    display: "grid",
                                    gridTemplateColumns: {
                                        xs: "repeat(3, minmax(0, 1fr))",
                                        sm: "repeat(3, minmax(0, 1fr))",
                                        md: "repeat(3, minmax(0, 1fr))",
                                        lg: "repeat(3, minmax(0, 1fr))",
                                    },
                                    gap: 1,
                                }}
                            >
                                {stats.map((item) => (
                                    <StatCard
                                        key={item.title}
                                        title={item.title}
                                        value={item.value}
                                        color={item.color}
                                        icon={item.icon}
                                    />
                                ))}
                            </Box>

                            {/* SYSTEM LOGIN DETAILS */}
                            <Paper
                                elevation={0}
                                sx={{
                                    p: { xs: 1.5, sm: 2.5 },
                                    borderRadius: "16px",

                                    background: isDark
                                        ? "rgba(30, 41, 59, 0.55)"
                                        : "rgba(255, 255, 255, 0.48)",

                                    border: isDark
                                        ? "1px solid rgba(255,255,255,0.10)"
                                        : "1px solid rgba(255,255,255,0.85)",

                                    boxShadow: "0 5px 18px rgba(0,0,0,0.06)",

                                    backdropFilter: "blur(12px)",
                                    WebkitBackdropFilter: "blur(12px)",
                                }}
                            >
                                <Box sx={{ px: 1, mb: 2 }}>
                                    <Typography
                                        sx={{
                                            fontSize: { xs: 15, sm: 18 },
                                            fontWeight: 800,
                                            color: isDark ? "#f8fafc" : "#1e293b",
                                        }}
                                    >
                                        System Login Details
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: 11,
                                            fontWeight: 600,
                                            color: "text.secondary",
                                            mt: 0.3,
                                        }}
                                    >
                                        Today's login and productivity summary
                                    </Typography>
                                </Box>

                                <Box
                                    sx={{
                                        display: "grid",
                                        gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                                        gap: { xs: 0.7, sm: 1 },
                                        px: 1,
                                    }}
                                >
                                    <InfoCard
                                        title="Log In"
                                        value={
                                            attendanceData?.first_login
                                                ? format(
                                                    new Date(attendanceData.first_login),
                                                    "hh:mm a"
                                                )
                                                : "--:--"
                                        }
                                        titleColor="success.700"
                                        valueColor="#10b981"
                                        bgColor="rgba(16,185,129,0.07)"
                                        borderColor="rgba(16,185,129,0.18)"
                                    />

                                    <InfoCard
                                        title="Log Out"
                                        value={
                                            attendanceData?.last_logout
                                                ? format(
                                                    new Date(attendanceData.last_logout),
                                                    "hh:mm a"
                                                )
                                                : "--:--"
                                        }
                                        titleColor="warning.700"
                                        valueColor="#ea580c"
                                        bgColor="rgba(249,115,22,0.07)"
                                        borderColor="rgba(249,115,22,0.18)"
                                    />

                                    <InfoCard
                                        title="Total Hours"
                                        value={formatHours(
                                            attendanceData?.total_productivity_hours
                                        )}
                                        titleColor="primary.700"
                                        valueColor="#2563eb"
                                        bgColor="rgba(37,99,235,0.07)"
                                        borderColor="rgba(37,99,235,0.18)"
                                    />
                                </Box>
                            </Paper>

                            {/* TODAY'S ATTENDANCE */}
                            <Box
                                elevation={0}
                                sx={{
                                    p: { xs: 1.5, sm: 2.5 },
                                    borderRadius: "16px",

                                    background: isDark
                                        ? "rgba(30, 41, 59, 0.55)"
                                        : "rgba(255, 255, 255, 0.48)",

                                    border: isDark
                                        ? "1px solid rgba(255,255,255,0.10)"
                                        : "1px solid rgba(255,255,255,0.85)",

                                    boxShadow: "0 5px 18px rgba(0,0,0,0.06)",

                                    backdropFilter: "blur(12px)",
                                    WebkitBackdropFilter: "blur(12px)",

                                    display: "flex",
                                    flexDirection: "column",
                                    height: "100%",
                                    minHeight: 0,
                                    overflow: "hidden",
                                }}
                            >
                                <Box sx={{ mb: 2 }}>
                                    <Typography
                                        sx={{
                                            fontSize: { xs: 15, sm: 18 },
                                            fontWeight: 800,
                                            color: isDark ? "#f8fafc" : "#1e293b",
                                        }}
                                    >
                                        Today's Attendance
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: 11,
                                            fontWeight: 600,
                                            color: "text.secondary",
                                            mt: 0.3,
                                        }}
                                    >
                                        Daily attendance activity timeline
                                    </Typography>
                                </Box>

                                <AttendanceTimeline attendance={attendance} />

                            </Box>

                        </Stack>
                    </motion.div>
                </Box>


                <Box
                    sx={{
                        width: { xs: "100%", lg: "25%" },
                        display: "flex",
                        flexDirection: { xs: "column", lg: "row" },
                        height: '95vh',
                    }}>
                    <Box
                        sx={{
                            flex: 3,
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
                                flexDirection: "column"
                            }}
                        >
                            {/* Header */}
                            <Box
                                sx={{
                                    p: 3,
                                    borderBottom: isDark ? "1px solid rgba(255,255,255,0.1)" : "1px solid #E5E7EB",
                                    bgcolor: isDark ? "rgba(30,41,59,0.6)" : "#fff",
                                    flexShrink: 0,
                                }}
                            >
                                <Typography sx={{ fontSize: 24, fontWeight: 800 }}>
                                    Recent Activities
                                </Typography>
                                <Typography sx={{ color: "text.secondary", fontSize: { xs: 10, sm: 12 } }}>
                                    Recentlly done Jobs are Listed
                                </Typography>
                            </Box>

                            {/* Scroll only on Desktop */}
                            <Box
                                sx={{
                                    flex: 1,
                                    p: 2,
                                    overflowY: {
                                        xs: "visible",
                                        lg: "auto",
                                    },
                                    scrollbarWidth: "none",
                                    msOverflowStyle: "none",
                                    "&::-webkit-scrollbar": {
                                        display: "none",
                                    },
                                }}>
                                <motion.div
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.35 }}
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

                                </motion.div>
                            </Box>
                        </Card>
                    </Box>
                </Box>
            </Box>
            <FloatingBackButton navigateTo="/home" />
        </Box>
    );
};

export default MyProfilePage;