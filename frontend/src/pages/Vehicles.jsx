// import { useEffect, useState } from "react";
// import { Box, Typography } from "@mui/material";

// import VehicleTable from "../components/vehicles/VehicleTable";

// const Vehicles = () => {
//   const [vehicles, setVehicles] = useState([]);

//   useEffect(() => {
//     const fetchVehicles = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         console.log("Token:", token);

//         const response = await fetch("http://localhost:5000/api/vehicles", {
//           method: "GET",
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         const data = await response.json();

//         console.log("Fetched Vehicles Data:", data);

//         setVehicles(data.vehicles);
//       } catch (error) {
//         console.error("Error fetching vehicles:", error);
//       }
//     };

//     console.log("Fetching vehicles data...");

//     fetchVehicles();
//   }, []);

//   return (
//     <Box
//       sx={{
//         p: 3,
//         minHeight: "100vh",
//         backgroundColor: "#f8f9fa",
//       }}
//     >
//       <VehicleTable vehicles={vehicles} />
//       {/* <Typography variant="h4">Vehicles</Typography> */}
//     </Box>
//   );
// };

// export default Vehicles;

import { useEffect, useState } from "react";
import { Box } from "@mui/material";

import VehicleTable from "../components/vehicles/VehicleTable";

const API_URL = "http://localhost:5000/api";

const Vehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [drivers, setDrivers] = useState([]);

  const fetchVehicles = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/vehicles`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch vehicles");
      }

      setVehicles(data.vehicles || []);
    } catch (error) {
      console.error("Error fetching vehicles:", error);
    }
  };

  const fetchDrivers = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/drivers`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch drivers");
      }

      setDrivers(data.drivers || []);
    } catch (error) {
      console.error("Error fetching drivers:", error);
    }
  };

  useEffect(() => {
    fetchVehicles();
    fetchDrivers();
  }, []);

  const handleVehicleAdded = async () => {
    await fetchVehicles();
    await fetchDrivers();
  };

  return (
    <Box
      sx={{
        p: 3,
        minHeight: "100vh",
        backgroundColor: "#f8f9fa",
      }}
    >
      <VehicleTable
        vehicles={vehicles}
        drivers={drivers}
        onVehicleAdded={handleVehicleAdded}
      />
    </Box>
  );
};

export default Vehicles;
