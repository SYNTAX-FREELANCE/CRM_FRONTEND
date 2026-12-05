import { useMemo } from "react";
import { Chip, Stack, Typography, useTheme } from "@mui/material";
import CallIcon from "@mui/icons-material/Call";
import { Box } from "@mui/joy";
import { format, isValid, parse } from "date-fns";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import Tooltip from "@mui/material/Tooltip";



const formatDateOnly = (value) => {
  if (!value) return "-";

  const dateString = String(value).slice(0, 10);

  const date = parse(dateString, "yyyy-MM-dd", new Date());

  return isValid(date) ? format(date, "dd-MM-yyyy") : "-";
};


const getDateOnly = (value) => {
  if (!value) return "";

  return String(value).slice(0, 10);
};

export const TastkColumns = (openLead, isMobile = false, isDark) => {
  const mobileColumns = [
    {
      field: "customer_name",
      headerName: "Customer Name",
      minWidth: 180,
      flex: 1,
      renderCell: ({ row }) => (
        <Stack direction="row" alignItems="center" spacing={0.7}>
          <Typography
            sx={{ fontSize: 12, }}
            variant="body2"
            fontWeight={600}
            color={isDark ? "#f8fafc" : "#0f172a"}

          >
            {row.customer_name}
          </Typography>

          {row.is_previous_customer === 1 && (
            <Tooltip title="Returning Customer">
              <SupportAgentIcon
                sx={{
                  fontSize: 16,
                  color: "#ff730e",
                }}
              />
            </Tooltip>
          )}
        </Stack>
      ),
    },
    {
      field: "action",
      headerName: "Call",
      width: 90,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params) => (
        <Box
          onClick={(e) => {
            e.stopPropagation();
            openLead(params.row);
          }}
          sx={{
            color: "#2563eb",
            display: "flex",
            alignItems: "center",
            gap: 0.7,
            cursor: "pointer",
          }}
        >
          <CallIcon sx={{ fontSize: 16 }} />
          <Typography variant="body2" fontWeight={700} sx={{ fontSize: 12 }}>
            Call
          </Typography>
        </Box>
      ),
    },
  ];

  const desktopColumns = [
    {
      field: "customer_name",
      headerName: "Customer Name",
      minWidth: 180,
      flex: 1,
      valueGetter: (value, row) => {
        const val =
          typeof value === "object" && value !== null && "value" in value
            ? value.value
            : (value ?? row?.customer_name);
        return val || "";
      },
      renderCell: ({ row }) => (
        <Stack direction="row" alignItems="center" spacing={0.7}>
          {row.is_previous_customer === 1 && (
            <Tooltip placement="top" title="Returning Customer">
              <SupportAgentIcon
                sx={{
                  fontSize: 18,
                  color: isDark ? "#f8fafc" : "#0f172a",
                }}
              />
            </Tooltip>
          )}
          <Typography
            sx={{ fontSize: 12, }}
            variant="body2"
            fontWeight={600}
            color={isDark ? "#f8fafc" : "#0f172a"}
          >
            {row.customer_name}
          </Typography>
        </Stack>
      ),
    },
    {
      field: "model",
      headerName: "Model",
      minWidth: 140,
      flex: 1,
      valueGetter: (value, row) => {
        const val =
          typeof value === "object" && value !== null && "value" in value
            ? value.value
            : (value ?? row?.model);
        return val || "";
      },
      renderCell: (params) => (
        <Typography
          sx={{ fontSize: 12, }}
          variant="body2"
          color={isDark ? "#f8fafc" : "#0f172a"}
          fontWeight={600}
        >
          {params.value}
        </Typography>
      ),
    },
    {
      field: "vehicle_category",
      headerName: "Category",
      minWidth: 140,
      flex: 1,
      valueGetter: (value, row) => {
        const val =
          typeof value === "object" && value !== null && "value" in value
            ? value.value
            : (value ?? row?.model);
        return val || "";
      },
      renderCell: (params) => (
        <Typography
          sx={{ fontSize: 12, }}
          variant="body2"
          color={isDark ? "#f8fafc" : "#0f172a"}
          fontWeight={600}
        >
          {params.value}
        </Typography>
      ),
    },

    {
      field: "known_policy_expiry_date",
      headerName: "Expiry Date",
      minWidth: 140,
      flex: 0.8,

      valueGetter: (value, row) => {
        const val =
          typeof value === "object" && value !== null && "value" in value
            ? value.value
            : (value ?? row?.known_policy_expiry_date);

        return getDateOnly(val);
      },

      renderCell: ({ value }) => {
        if (!value || !isValid(new Date(value))) {
          return "-";
        }

        return (
          <Stack direction="row" alignItems="center" gap={1}>
            <Typography
              variant="body2"
              sx={{ fontSize: 12, }}
              fontWeight={600}
              color={isDark ? "#f8fafc" : "#0f172a"}
            >
              {formatDateOnly(value)}
            </Typography>
          </Stack>
        );
      },
    },
    {
      field: "registration_date",
      headerName: "REGISTRATION DATE",
      minWidth: 140,
      flex: 0.8,

      valueGetter: (value, row) => {
        const val =
          typeof value === "object" && value !== null && "value" in value
            ? value.value
            : (value ?? row?.registration_date);

        return getDateOnly(val);
      },

      renderCell: ({ value }) => {
        if (!value || !isValid(new Date(value))) {
          return "-";
        }

        return (
          <Stack direction="row" alignItems="center" gap={1}>
            <Typography
              variant="body2"
              sx={{ fontSize: 12, }}
              fontWeight={600}
              color={isDark ? "#f8fafc" : "#0f172a"}
            >
              {formatDateOnly(value)}
            </Typography>
          </Stack>
        );
      },
    },
    {
      field: "sale_date",
      headerName: "SALE DATE",
      minWidth: 140,
      flex: 0.8,

      valueGetter: (value, row) => {
        const val =
          typeof value === "object" && value !== null && "value" in value
            ? value.value
            : (value ?? row?.sale_date);

        return getDateOnly(val);
      },

      renderCell: ({ value }) => {
        if (!value || !isValid(new Date(value))) {
          return "-";
        }

        return (
          <Stack direction="row" alignItems="center" gap={1}>
            <Typography
              variant="body2"
              sx={{ fontSize: 12, }}
              fontWeight={600}
              color={isDark ? "#f8fafc" : "#0f172a"}
            >
              {formatDateOnly(value)}
            </Typography>
          </Stack>
        );
      },
    },

    {
      field: "next_followup_date",
      headerName: "REMINDER DATE",
      minWidth: 140,
      flex: 0.8,

      valueGetter: (value, row) => {
        const val =
          typeof value === "object" && value !== null && "value" in value
            ? value.value
            : (value ?? row?.next_followup_date);

        return getDateOnly(val);
      },

      renderCell: ({ value }) => {
        if (!value || !isValid(new Date(value))) {
          return "-";
        }

        return (
          <Stack direction="row" alignItems="center" gap={1}>
            <Typography
              variant="body2"
              sx={{ fontSize: 12, }}
              fontWeight={600}
              color={isDark ? "#f8fafc" : "#0f172a"}
            >
              {formatDateOnly(value)}
            </Typography>
          </Stack>
        );
      },
    },
    ,
    {
      field: "registration_number",
      headerName: "Vehicle Reg No",
      minWidth: 150,
      flex: 1,
      valueGetter: (value, row) => {
        const val =
          typeof value === "object" && value !== null && "value" in value
            ? value.value
            : (value ?? row?.registration_number);
        return val || "";
      },
      renderCell: (params) => (
        <Typography
          variant="body2"
          sx={{ fontSize: 12, }}
          fontWeight={600}
          color={isDark ? "#f8fafc" : "#0f172a"}
        >
          {params.value}
        </Typography>
      ),
    },
    {
      field: "action",
      headerName: "Call",
      width: 120,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      renderCell: (params) => (
        <Box
          onClick={(e) => {
            e.stopPropagation();
            openLead(params.row);
          }}
          sx={{
            color: "#2563eb",
            fontSize: 12,
            display: "flex",
            gap: 1,
            alignItems: "center",
            cursor: "pointer",
          }}
        >
          <CallIcon sx={{ fontSize: 16 }} />
          <Typography
            variant="body2"
            fontWeight={700}
            color={isDark ? "#f8fafc" : "#0f172a"}
          >
            Call
          </Typography>
        </Box>
      ),
    },
  ];

  return isMobile ? mobileColumns : desktopColumns;
};
