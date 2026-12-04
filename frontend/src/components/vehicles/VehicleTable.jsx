import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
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
  MenuItem,
  Select,
  InputLabel,
  FormControl,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useState, useEffect } from "react";

const VehicleTable = ({ vehicles, drivers = [], onVehicleAdded }) => {
  const navigate = useNavigate();
  const [openAddVehicle, setOpenAddVehicle] = useState(false);
  const [searchVehicle, setSearchVehicle] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  useEffect(() => {
    setPage(1); // Reset to first page when search or filter changes
  }, [searchVehicle, statusFilter]);
  const [page, setPage] = useState(1);
  const rowsPerPage = 10;

  // check if vehicle has assigned driver, if yes then filter out that driver from available drivers list
  const assignedDriverIds = new Set(
    vehicles.map((vehicle) => Number(vehicle.driver_id)).filter(Boolean),
  );

  const availableDrivers = drivers.filter(
    (driver) =>
      ["available", "active"].includes((driver.status || "").toLowerCase()) &&
      !assignedDriverIds.has(Number(driver.id)),
  );

  // filter vehicles based on search term
  const filteredVehicles = vehicles.filter((vehicle) => {
    const search = searchVehicle.toLowerCase().trim();

    const matchesSearch =
      (vehicle.vehicle_number || "").toLowerCase().includes(search) ||
      (vehicle.manufacturer || "").toLowerCase().includes(search) ||
      (vehicle.model || "").toLowerCase().includes(search) ||
      (vehicle.vehicle_type || "").toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "all" ||
      (vehicle.status || "").toLowerCase() === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // pagination logic
  const totalPages = Math.ceil(filteredVehicles.length / rowsPerPage);

  const paginatedVehicles = filteredVehicles.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage,
  );

  const [vehicleForm, setVehicleForm] = useState({
    vehicle_number: "",
    vehicle_type: "",
    manufacturer: "",
    model: "",
    year: "",
    driver_id: "",
    speed_limit: 80,
  });

  const handleVehicleInputChange = (event) => {
    const { name, value } = event.target;

    setVehicleForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // add vehicle form submission handler
  const handleAddVehicle = async () => {
    // console.log("Vehicle Form Data:", vehicleForm)
    try {
      const token = localStorage.getItem("token");

      const payload = {
        ...vehicleForm,
        year: vehicleForm.year === "" ? null : Number(vehicleForm.year),
        driver_id:
          vehicleForm.driver_id === "" ? null : Number(vehicleForm.driver_id),
        speed_limit: Number(vehicleForm.speed_limit),
      };

      const response = await fetch("http://localhost:5000/api/vehicles", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add vehicle");
      }

      alert("Vehicle added successfully!");

      await onVehicleAdded?.();

      setOpenAddVehicle(false);
    } catch (error) {
      // console.log("Vehicle Form Data:", vehicleForm);
      alert(error.message);
    }
  };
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
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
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
          Back
        </Button>
        <TextField
          size="small"
          placeholder="Search Vehicle..."
          value={searchVehicle}
          onChange={(e) => setSearchVehicle(e.target.value)}
          sx={{
            width: 280,
            backgroundColor: "#fff",
          }}
        />
        <FormControl size="small" sx={{ width: 180, backgroundColor: "#fff" }}>
          <InputLabel id="vehicle-status-label">Status</InputLabel>

          <Select
            labelId="vehicle-status-label"
            value={statusFilter}
            label="Status"
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <MenuItem value="all">All Statuses</MenuItem>
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="offline">Offline</MenuItem>
            <MenuItem value="inactive">Inactive</MenuItem>
          </Select>
        </FormControl>
        <Button
          variant="outlined"
          color="secondary"
          onClick={() => {
            setSearchVehicle("");
            setStatusFilter("all");
          }}
          sx={{ textTransform: "none" }}
        >
          Clear Filters
        </Button>
        ;
        {/* <Typography sx={{ color: "black", fontSize: 30, fontWeight: 600 }}>
          Vehicle List
        </Typography> */}
        <Button
          variant="contained"
          onClick={() => setOpenAddVehicle(true)}
          sx={{ textTransform: "none" }}
        >
          Add Vehicle
        </Button>
      </Box>

      <Dialog
        open={openAddVehicle}
        onClose={() => setOpenAddVehicle(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle
          sx={{
            backgroundColor: "#142D4E",
            color: "#ffffff",
            fontSize: 20,
            fontWeight: 600,
            py: 2,
          }}
        >
          Add New Vehicle
          <Typography
            sx={{
              color: "#cbd5e1",
              fontSize: 12,
              fontWeight: 400,
              mt: 0.5,
            }}
          >
            Register a new vehicle in your fleet
          </Typography>
        </DialogTitle>

        <DialogContent sx={{ p: 3 }}>
          <Box
            sx={{
              mt: 1,
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2,
            }}
          >
            <TextField
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  backgroundColor: "#f8fafc",
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#2563eb",
                },
                "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
                  {
                    borderColor: "#2563eb",
                  },
              }}
              label="Vehicle Number"
              name="vehicle_number"
              value={vehicleForm.vehicle_number}
              onChange={handleVehicleInputChange}
              fullWidth
              required
              placeholder="e.g. KA01AB1234"
            />

            <TextField
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  backgroundColor: "#f8fafc",
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#2563eb",
                },
                "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
                  {
                    borderColor: "#2563eb",
                  },
              }}
              label="Vehicle Type"
              name="vehicle_type"
              value={vehicleForm.vehicle_type}
              onChange={handleVehicleInputChange}
              fullWidth
              required
              placeholder="e.g. Truck, Bus, Van"
            />

            <TextField
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  backgroundColor: "#f8fafc",
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#2563eb",
                },
                "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
                  {
                    borderColor: "#2563eb",
                  },
              }}
              label="Manufacturer"
              name="manufacturer"
              value={vehicleForm.manufacturer}
              onChange={handleVehicleInputChange}
              fullWidth
              placeholder="e.g. Tata, Ashok Leyland"
            />

            <TextField
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  backgroundColor: "#f8fafc",
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#2563eb",
                },
                "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
                  {
                    borderColor: "#2563eb",
                  },
              }}
              label="Model"
              name="model"
              value={vehicleForm.model}
              onChange={handleVehicleInputChange}
              fullWidth
              placeholder="e.g. Prima 2024"
            />

            {/* Manufacturing Year from last 15 years */}
            <FormControl fullWidth>
              <InputLabel id="manufacturing-year-label">
                Manufacturing Year
              </InputLabel>

              <Select
                labelId="manufacturing-year-label"
                name="year"
                value={vehicleForm.year}
                label="Manufacturing Year"
                onChange={handleVehicleInputChange}
                sx={{
                  borderRadius: 2,
                  backgroundColor: "#f8fafc",
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#2563eb",
                  },
                }}
              >
                {Array.from(
                  { length: 15 },
                  (_, index) => new Date().getFullYear() - index,
                ).map((year) => (
                  <MenuItem key={year} value={year}>
                    {year}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl
              fullWidth
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  backgroundColor: "#f8fafc",
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#2563eb",
                },
                "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
                  {
                    borderColor: "#2563eb",
                  },
              }}
            >
              <InputLabel id="driver-select-label">Assign Driver</InputLabel>
              <Select
                labelId="driver-select-label"
                name="driver_id"
                value={vehicleForm.driver_id}
                label="Assign Driver"
                onChange={handleVehicleInputChange}
              >
                <MenuItem value="">
                  <em>Unassigned</em>
                </MenuItem>

                {availableDrivers.map((driver) => (
                  <MenuItem key={driver.id} value={driver.id}>
                    {driver.name} (ID: {driver.id})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </DialogContent>

        <DialogActions
          sx={{
            px: 3,
            py: 2,
            borderTop: "1px solid #e2e8f0",
            gap: 1,
          }}
        >
          <Button onClick={() => setOpenAddVehicle(false)} color="inherit">
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleAddVehicle}
            sx={{
              backgroundColor: "#2563eb",
              borderRadius: 2,
              px: 3,
              textTransform: "none",
              fontWeight: 600,
              "&:hover": {
                backgroundColor: "#1d4ed8",
              },
            }}
          >
            Add Vehicle
          </Button>
        </DialogActions>
      </Dialog>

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
              {filteredVehicles.length === 0 ? (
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
                paginatedVehicles.map((vehicle) => (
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

        {/* Pagination */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: 2,
            mt: 2,
          }}
        >
          <Typography variant="body2" color="text.secondary">
            Page {page} of {totalPages || 1}
          </Typography>

          <Button
            variant="outlined"
            size="small"
            disabled={page === 1}
            onClick={() => setPage((prev) => prev - 1)}
          >
            Previous
          </Button>

          <Button
            variant="outlined"
            size="small"
            disabled={page >= totalPages}
            onClick={() => setPage((prev) => prev + 1)}
          >
            Next
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
export default VehicleTable;
