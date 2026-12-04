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
import { useState } from "react";

const VehicleTable = ({ vehicles, drivers = [], onVehicleAdded }) => {
  const navigate = useNavigate();
  const [openAddVehicle, setOpenAddVehicle] = useState(false);
  const [searchVehicle, setSearchVehicle] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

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
        <DialogTitle>Add New Vehicle</DialogTitle>

        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Vehicle Number"
              name="vehicle_number"
              value={vehicleForm.vehicle_number}
              onChange={handleVehicleInputChange}
              fullWidth
              required
              placeholder="e.g. KA01AB1234"
            />

            <TextField
              label="Vehicle Type"
              name="vehicle_type"
              value={vehicleForm.vehicle_type}
              onChange={handleVehicleInputChange}
              fullWidth
              required
              placeholder="e.g. Truck, Bus, Van"
            />

            <TextField
              label="Manufacturer"
              name="manufacturer"
              value={vehicleForm.manufacturer}
              onChange={handleVehicleInputChange}
              fullWidth
              placeholder="e.g. Tata, Ashok Leyland"
            />

            <TextField
              label="Model"
              name="model"
              value={vehicleForm.model}
              onChange={handleVehicleInputChange}
              fullWidth
              placeholder="e.g. Prima 2024"
            />
            <TextField
              label="Manufacturing Year"
              name="year"
              type="number"
              value={vehicleForm.year}
              onChange={handleVehicleInputChange}
              fullWidth
              placeholder="e.g. 2024"
              inputProps={{ min: 1990, max: new Date().getFullYear() }}
            />
            {/* <TextField
              label="Speed Limit (km/h)"
              name="speed_limit"
              type="number"
              value={vehicleForm.speed_limit}
              onChange={handleVehicleInputChange}
              fullWidth
              required
              inputProps={{ min: 1, max: 200 }}
            /> */}

            <FormControl fullWidth>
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
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpenAddVehicle(false)} color="inherit">
            Cancel
          </Button>

          <Button variant="contained" onClick={handleAddVehicle}>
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
                filteredVehicles.map((vehicle) => (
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
