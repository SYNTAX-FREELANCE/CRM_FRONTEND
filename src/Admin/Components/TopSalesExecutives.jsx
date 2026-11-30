import React from "react";
import ReactApexChart from "react-apexcharts";
import {
    Box,
    Card,
    useTheme,
    CardContent,
    Avatar,
    Typography,
    Stack,
    Divider,
} from "@mui/material";
import PhoneInTalkIcon from "@mui/icons-material/PhoneInTalk";
import SellIcon from "@mui/icons-material/Sell";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import ExecutiveCard from "../../Employee/Component/ExecutiveCard";

const colors = {
    blue: "#1D4ED8",
    blueSoft: "#DBEAFE",
    orange: "#F97316",
    orangeSoft: "#FFEDD5",
    ink: "#0F172A",
    muted: "#64748B",
    border: "#E2E8F0",
    bg: "linear-gradient(180deg, #FFFFFF 0%, #F8FBFF 100%)",
};


const TopSalesExecutives = ({ data = [] }) => {
    const top3 = [...data]
        .sort((a, b) => (a.rank_no || 0) - (b.rank_no || 0))

    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';

    return (
        <Box
            sx={{
                // p: 2.25,
                borderRadius: 4,
                background: isDark
                    ? "linear-gradient(110deg, #102c25 0%, #142f25 100%)"
                    : "linear-gradient(110deg, #e8f5ed 0%, #dcefe3 100%)",
                border: isDark
                    ? "1px solid rgba(255,255,255,0.12)"
                    : "1px solid rgba(255,255,255,0.85)",
                boxShadow: "0 8px 25px rgba(0,0,0,0.12)",
                height: '100%',
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",

            }}
        >
            <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "flex-start", sm: "center" }}
                sx={{ mb: 2, p: 2.25 }}
            >
                <Box>
                    <Typography sx={{ fontSize: { xs: 20, sm: 20, md: 26 }, fontWeight: 900, color: isDark ? "#f8fafc" : colors.ink, fontFamily: "Bahnschrift", }}>
                        Top Sales Executives
                    </Typography>
                    <Typography sx={{ fontSize: { xs: 13, sm: 10, }, color: isDark ? "#94a3b8" : colors.muted, fontFamily: "Bahnschrift", }}>
                        Top 3 by completed calls and sold performance
                    </Typography>
                </Box>

            </Stack>

            <Stack direction="column" spacing={2} sx={{
                p: 1.25,
                flex: 1,
                overflowY: "auto",
                minHeight: 0,
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                "&::-webkit-scrollbar": {
                    display: "none",
                },
            }}>
                {top3?.map((item, idx) => (
                    <ExecutiveCard
                        key={item.employee_id || item.user_id || idx}
                        rank={item.rank_no}
                        name={item.name}
                        avatar={item.avatar}
                        calls={item.total_calls}
                        sold={item.total_sold}
                        empid={item.employee_id}
                        highlight={idx === 0}
                    />
                ))}
            </Stack>
        </Box>
    );
};

export default TopSalesExecutives;