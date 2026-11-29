import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const VehicleTable = ({ vehicles }) => {
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        p: 3,
        minHeight: "100vh",
        backgroundColor: "#f8f9fa",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "left",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Button
          variant="contained"
          onClick={() => navigate("/")}
          startIcon={<ArrowBackIcon />}
          sx={{
            textTransform: "none",
            color: "#1976d2",
            borderColor: "#90caf9",
            backgroundColor: "#e3f2fd",
            "&:hover": {
              backgroundColor: "#bbdefb",
              borderColor: "#64b5f6",
            },
          }}
        >
          Back to Dashboard
        </Button>
        <Typography sx={{ paddingLeft: 30, color: "black", fontSize: 30 }}>
          Vehicle List
        </Typography>
      </Box>

      <Box>
        <TableContainer
          component={Paper}
          elevation={0}
          sx={{
            mt: 3,
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 2,
            overflow: "hidden",
          }}
        >
          <Table size="small">
            <TableHead>
              <TableRow
                sx={{
                  backgroundColor: "#e3f2fd",
                  "& th": {
                    py: 1.25,
                    color: "#0d47a1",
                    borderBottom: "1px solid #bbdefb",
                  },
                }}
              >
                <TableCell>
                  <Typography variant="subtitle2" fontWeight={600}>
                    Vehicle
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="subtitle2" fontWeight={600}>
                    Type
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="subtitle2" fontWeight={600}>
                    Status
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="subtitle2" fontWeight={600}>
                    Speed Limit
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="subtitle2" fontWeight={600}>
                    Driver
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="subtitle2" fontWeight={600}>
                    Actions
                  </Typography>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {vehicles.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    <Box sx={{ py: 4 }}>
                      <Typography variant="body1" color="text.secondary">
                        No vehicles found
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              ) : (
                vehicles.map((vehicle) => (
                  <TableRow
                    key={vehicle.id}
                    hover
                    sx={{
                      "& td": { py: 1 },
                      "&:last-child td, &:last-child th": { border: 0 },
                    }}
                  >
                    {/* Vehicle (2 lines instead of 3) */}
                    <TableCell>
                      <Stack spacing={0}>
                        <Typography
                          variant="body2"
                          fontWeight={600}
                          lineHeight={1.3}
                        >
                          {vehicle.vehicle_number}
                        </Typography>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          lineHeight={1.3}
                        >
                          {vehicle.manufacturer} {vehicle.model} ({vehicle.year}
                          )
                        </Typography>
                      </Stack>
                    </TableCell>

                    {/* Type */}
                    <TableCell>
                      <Typography variant="body2">
                        {vehicle.vehicle_type}
                      </Typography>
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      <Chip
                        label={vehicle.status}
                        color={
                          vehicle.status === "active"
                            ? "success"
                            : vehicle.status === "offline"
                              ? "error"
                              : "default"
                        }
                        size="small"
                        sx={{
                          height: 22,
                          fontSize: "0.75rem",
                          textTransform: "capitalize",
                          fontWeight: 500,
                        }}
                      />
                    </TableCell>

                    {/* Speed Limit */}
                    <TableCell>
                      <Chip
                        label={`${vehicle.speed_limit} km/h`}
                        variant="outlined"
                        size="small"
                        sx={{ height: 22, fontSize: "0.75rem" }}
                      />
                    </TableCell>

                    {/* Driver */}
                    <TableCell>
                      <Typography
                        variant="body2"
                        color={
                          vehicle.driver_id ? "text.primary" : "text.secondary"
                        }
                      >
                        {vehicle.driver_id
                          ? `Driver #${vehicle.driver_id}`
                          : "Unassigned"}
                      </Typography>
                    </TableCell>

                    {/* Actions */}
                    <TableCell>
                      <Button
                        variant="outlined"
                        size="small"
                        sx={{
                          py: 0.25,
                          px: 1.25,
                          fontSize: "0.75rem",
                          minWidth: 0,
                        }}
                        onClick={() =>
                          navigate(`/vehicles/${vehicle.id}`, {
                            state: { vehicle },
                          })
                        }
                      >
                        View
                      </Button>

                      <Button
                        variant="outlined"
                        size="small"
                        sx={{
                          ml: 1,
                          py: 0.25,
                          px: 1.25,
                          fontSize: "0.75rem",
                          minWidth: 0,
                        }}
                        onClick={() =>
                          navigate(`/vehicles/${vehicle.id}`, {
                            state: {
                              vehicle,
                              editMode: true,
                            },
                          })
                        }
                      >
                        Edit
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  );
};
export default VehicleTable;
