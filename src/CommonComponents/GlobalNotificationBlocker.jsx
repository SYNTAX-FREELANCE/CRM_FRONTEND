
import React from "react";
import {
    Dialog,
    DialogContent,
    Box,
    Typography,
    Button,
} from "@mui/material";

import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { useNavigate } from "react-router-dom";
import { useGlobalNotification } from "../Context/NotificationContext";

const NotificationIcon = () => (
    <svg
        width="76"
        height="76"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <circle cx="50" cy="50" r="46" fill="#3B82F6" fillOpacity="0.12" />
        <circle cx="50" cy="50" r="35" fill="#60A5FA" fillOpacity="0.10" />

        <path
            d="M50 19C37.8 19 28 28.8 28 41V56C28 61 25 66 20 70H80C75 66 72 61 72 56V41C72 28.8 62.2 19 50 19Z"
            fill="url(#bellBlue)"
            stroke="#93C5FD"
            strokeWidth="2"
        />

        <path
            d="M42 76C43.5 81 46 84 50 84C54 84 56.5 81 58 76"
            stroke="#BFDBFE"
            strokeWidth="4"
            strokeLinecap="round"
        />

        <circle cx="76" cy="26" r="13" fill="url(#orangeBadge)" />
        <path
            d="M76 19V27"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
        />
        <circle cx="76" cy="31" r="1.5" fill="white" />

        <path d="M17 35L22 31M80 82L85 86" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M25 17L28 22M88 48L93 46" stroke="#FDBA74" strokeWidth="2.5" strokeLinecap="round" />

        <defs>
            <linearGradient id="bellBlue" x1="28" y1="19" x2="72" y2="84">
                <stop stopColor="#60A5FA" />
                <stop offset="1" stopColor="#2563EB" />
            </linearGradient>
            <linearGradient id="orangeBadge" x1="63" y1="13" x2="89" y2="39">
                <stop stopColor="#FDBA74" />
                <stop offset="1" stopColor="#F97316" />
            </linearGradient>
        </defs>
    </svg>
);

const GlobalNotificationBlocker = () => {
    const navigate = useNavigate();

    const {
        pendingNotification,
        closeBlockingNotification,
    } = useGlobalNotification();

    const handleViewNotification = () => {
        closeBlockingNotification();
        navigate("/home/notification");
    };

    if (!pendingNotification) return null;

    return (
        <Dialog
            open={Boolean(pendingNotification)}
            disableEscapeKeyDown
            onClose={() => { }}
            maxWidth={false}
            sx={{
                zIndex: 99999,
                "& .MuiBackdrop-root": {
                    background: "rgba(8, 20, 45, 0.62)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                },
            }}
            PaperProps={{
                sx: {
                    width: "calc(100% - 32px)",
                    maxWidth: 330,
                    overflow: "hidden",
                    position: "relative",
                    borderRadius: "22px",
                    background: "linear-gradient(135deg, rgba(30, 64, 115, 0.82), rgba(15, 35, 70, 0.90))",
                    backdropFilter: "blur(28px)",
                    WebkitBackdropFilter: "blur(28px)",
                    border: "1px solid rgba(147, 197, 253, 0.28)",
                    boxShadow: "0 20px 65px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.16)",
                    color: "#fff",
                },
            }}
        >
            {/* Blue and orange ambient glow */}
            <Box
                sx={{
                    position: "absolute",
                    width: 140,
                    height: 140,
                    borderRadius: "50%",
                    background: "rgba(59, 130, 246, 0.35)",
                    filter: "blur(55px)",
                    top: -75,
                    left: -65,
                    pointerEvents: "none",
                }}
            />

            <Box
                sx={{
                    position: "absolute",
                    width: 120,
                    height: 120,
                    borderRadius: "50%",
                    background: "rgba(249, 115, 22, 0.20)",
                    filter: "blur(55px)",
                    bottom: -75,
                    right: -45,
                    pointerEvents: "none",
                }}
            />

            <DialogContent sx={{ p: "22px !important", position: "relative" }}>
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                        gap: 1.5,
                    }}
                >
                    {/* Notification SVG */}
                    <Box
                        sx={{
                            animation: "notificationFloat 2.8s ease-in-out infinite",
                            "@keyframes notificationFloat": {
                                "0%, 100%": { transform: "translateY(0)" },
                                "50%": { transform: "translateY(-5px)" },
                            },
                        }}
                    >
                        <NotificationIcon />
                    </Box>

                    {/* Orange and blue status indicator */}
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.8,
                            px: 1.4,
                            py: 0.5,
                            borderRadius: 20,
                            background: "rgba(249, 115, 22, 0.12)",
                            border: "1px solid rgba(251, 146, 60, 0.25)",
                        }}
                    >
                        <Box
                            sx={{
                                width: 7,
                                height: 7,
                                borderRadius: "50%",
                                background: "#FB923C",
                                boxShadow: "0 0 10px #FB923C",
                            }}
                        />

                        <Typography
                            sx={{
                                fontSize: 9,
                                fontWeight: 800,
                                letterSpacing: 1.5,
                                color: "#FDBA74",
                            }}
                        >
                            NEW NOTIFICATION
                        </Typography>
                    </Box>

                    {/* Only notification title */}
                    <Typography
                        sx={{
                            fontSize: 17,
                            fontWeight: 800,
                            color: "#FFFFFF",
                            lineHeight: 1.45,
                            maxWidth: 270,
                            overflowWrap: "anywhere",
                        }}
                    >
                        {pendingNotification.title || "You have a new notification"}
                    </Typography>

                    {/* View button */}
                    <Button
                        fullWidth
                        variant="contained"
                        endIcon={<ArrowForwardRoundedIcon />}
                        onClick={handleViewNotification}
                        sx={{
                            mt: 1,
                            py: 1.15,
                            borderRadius: "12px",
                            textTransform: "none",
                            fontSize: 13,
                            fontWeight: 800,
                            color: "#FFFFFF",
                            background: "linear-gradient(100deg, #2563EB 0%, #3B82F6 65%, #F97316 150%)",
                            border: "1px solid rgba(255,255,255,0.18)",
                            boxShadow: "0 7px 22px rgba(37, 99, 235, 0.28)",
                            transition: "all 0.25s ease",
                            "&:hover": {
                                background: "linear-gradient(100deg, #1D4ED8, #2563EB 65%, #EA580C 150%)",
                                boxShadow: "0 9px 26px rgba(37, 99, 235, 0.4)",
                                transform: "translateY(-2px)",
                            },
                        }}
                    >
                        View Notification
                    </Button>
                </Box>
            </DialogContent>
        </Dialog>
    );
};

export default GlobalNotificationBlocker;
