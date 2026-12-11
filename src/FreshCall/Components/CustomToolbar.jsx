import React from "react";
import { Button, TextField, Box, MenuItem } from "@mui/material";
import { GridToolbarContainer, GridToolbarExport } from "@mui/x-data-grid";
import DownloadIcon from "@mui/icons-material/Download";
import FilterAltOffIcon from "@mui/icons-material/FilterAltOff";


// export const CustomToolbar = ({
//     selectedDateType,
//     setSelectedDateType,
//     selectedMonth,
//     setSelectedMonth,
//     setSearchText,
//     searchText
// }) => {
//     const dateOptions = [
//         {
//             value: "sale_date",
//             label: "Sale Date",
//         },
//         {
//             value: "known_policy_expiry_date",
//             label: "Expiry Date",
//         },
//         {
//             value: "registration_date",
//             label: "Registration Date",
//         },
//         {
//             value: "next_followup_date",
//             label: "Reminder Date",
//         },
//     ];

//     return (
//         <GridToolbarContainer
//             sx={{
//                 minHeight: "48px",
//                 px: 1,
//                 py: 0.5,
//                 display: "flex",
//                 justifyContent: "flex-end",
//                 alignItems: "center",
//                 gap: 1,
//                 borderBottom: "1px solid rgba(226, 232, 240, 0.6)",
//             }}
//         >

//             <TextField
//                 size="small"
//                 placeholder="Search registration / customer"
//                 value={searchText}
//                 onChange={(e) => setSearchText(e.target.value)}
//                 sx={{ width: 230, "& .MuiInputBase-root": { height: 36, fontSize: 12, }, "& .MuiOutlinedInput-input": { py: 0.5, }, "& .MuiInputBase-input::placeholder": { fontSize: 12, opacity: 0.7, borderRadius: 10 }, borderRadius: 10 }}
//             />
//             {/* DATE TYPE */}
//             <TextField
//                 select
//                 size="small"
//                 // label="Date Type"
//                 value={selectedDateType}
//                 onChange={(e) => setSelectedDateType(e.target.value)}
//                 SelectProps={{
//                     native: true,
//                 }}
//                 sx={{
//                     width: 170,

//                     "& .MuiInputBase-root": {
//                         height: 36,
//                         fontSize: 12,
//                     },

//                     "& .MuiInputLabel-root": {
//                         fontSize: 12,
//                     },
//                 }}
//             >
//                 <option value="">Select Date</option>

//                 {dateOptions.map((option) => (
//                     <option key={option.value} value={option.value}>
//                         {option.label}
//                     </option>
//                 ))}
//             </TextField>

//             {/* MONTH */}
//             <TextField
//                 type="month"
//                 size="small"
//                 label="Month"
//                 value={selectedMonth}
//                 onChange={(e) => setSelectedMonth(e.target.value)}
//                 InputLabelProps={{
//                     shrink: true,
//                 }}
//                 sx={{
//                     width: 170,

//                     "& .MuiInputBase-root": {
//                         height: 36,
//                         fontSize: 12,
//                     },

//                     "& .MuiInputLabel-root": {
//                         fontSize: 12,
//                     },

//                     "& .MuiOutlinedInput-input": {
//                         py: 0.5,
//                     },
//                 }}
//             />
//         </GridToolbarContainer>
//     );
// };



export const CustomToolbar = ({
    selectedDateType,
    setSelectedDateType,
    selectedMonth,
    setSelectedMonth,
    setSearchText,
    searchText,
}) => {

    const handleClearFilters = () => {
        setSearchText("");
        setSelectedDateType("");
        setSelectedMonth("");
    };

    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "flex-end",
                gap: 1,
                flexWrap: "wrap",
                p: 1,
                width: "50%",
                ml: "auto"
            }}
        >
            {/* Search */}
            <TextField
                size="small"
                placeholder="Search customer or registration..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                sx={{
                    minWidth: 220,
                    flex: 1,
                    "& .MuiInputBase-root": {
                        height: 36,
                        fontSize: 12,
                        borderRadius: "8px",
                    },
                }}
            />

            {/* Date Type */}
            <TextField
                select
                size="small"
                value={selectedDateType}
                onChange={(e) => setSelectedDateType(e.target.value)}
                sx={{
                    minWidth: 160,
                    "& .MuiInputBase-root": {
                        height: 36,
                        fontSize: 12,
                        borderRadius: "8px",
                    },
                }}
            >
                <MenuItem value="">Select Date Type</MenuItem>
                <MenuItem value="sale_date">Sale Date</MenuItem>
                <MenuItem value="known_policy_expiry_date">
                    Policy Expiry Date
                </MenuItem>
                <MenuItem value="registration_date">
                    Registration Date
                </MenuItem>
                <MenuItem value="next_followup_date">
                    Next Follow-up Date
                </MenuItem>
            </TextField>

            {/* Month */}
            <TextField
                type="month"
                size="small"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                sx={{
                    minWidth: 145,
                    "& .MuiInputBase-root": {
                        height: 36,
                        fontSize: 12,
                        borderRadius: "8px",
                    },
                }}
                slotProps={{
                    inputLabel: {
                        shrink: true,
                    },
                }}
            />

            {/* Clear Filters */}
            <Button
                size="small"
                variant="outlined"
                startIcon={<FilterAltOffIcon />}
                onClick={handleClearFilters}
                sx={{
                    height: 36,
                    px: 1.5,
                    fontSize: 11,
                    fontWeight: 700,
                    textTransform: "none",
                    borderRadius: "8px",
                    whiteSpace: "nowrap",
                }}
            >
                Clear Filters
            </Button>
        </Box>
    );
};






export const CaptureListToolbar = ({
    selectedMonth,
    setSelectedMonth,
    onExportExcel
}) => {
    return (
        <GridToolbarContainer
            sx={{
                minHeight: "48px",
                px: 1,
                py: 0.5,
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
                gap: 1,
                borderBottom: "1px solid rgba(226, 232, 240, 0.6)",
            }}
        >
            <TextField
                type="month"
                size="small"
                label="Sale Month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                InputLabelProps={{
                    shrink: true,
                }}
                sx={{
                    width: 170,
                    "& .MuiInputBase-root": {
                        height: 36,
                        fontSize: 12,
                    },
                    "& .MuiInputLabel-root": {
                        fontSize: 12,
                    },
                    "& .MuiOutlinedInput-input": {
                        py: 0.5,
                    },
                }}
            />

            <Button
                variant="contained"
                size="small"
                startIcon={<DownloadIcon />}
                onClick={onExportExcel}
                sx={{
                    height: 36,
                    fontSize: 12,
                    fontWeight: 700,
                    textTransform: "none",
                    borderRadius: 1.5,
                    px: 1.5,
                    background: "linear-gradient(135deg, #2563eb, #3b82f6)",
                    boxShadow: "none",
                    "&:hover": {
                        background: "linear-gradient(135deg, #1d4ed8, #2563eb)",
                        boxShadow: "none",
                    },
                }}
            >
                Export Excel
            </Button>
        </GridToolbarContainer>
    );
};


export const PolicyClaimToolbar = ({
    selectedMonth,
    setSelectedMonth,
}) => {
    return (
        <GridToolbarContainer
            sx={{
                minHeight: "48px",
                px: 1,
                py: 0.5,
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
                gap: 1,
                borderBottom: "1px solid rgba(226, 232, 240, 0.6)",
            }}
        >
            <TextField
                type="month"
                size="small"
                label="Select Month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                InputLabelProps={{
                    shrink: true,
                }}
                sx={{
                    width: 170,
                    "& .MuiInputBase-root": {
                        height: 36,
                        fontSize: 12,
                    },
                    "& .MuiInputLabel-root": {
                        fontSize: 12,
                    },
                    "& .MuiOutlinedInput-input": {
                        py: 0.5,
                    },
                }}
            />

            <GridToolbarExport
                csvOptions={{
                    fileName: "Policy_Claims",
                    utf8WithBom: true,
                }}
                printOptions={{ disableToolbarButton: true }}
                sx={{
                    height: 36,
                    fontSize: 12,
                    fontWeight: 700,
                    textTransform: "none",
                    borderRadius: 1.5,
                    px: 1.5,
                }}
            />
        </GridToolbarContainer>
    );
};