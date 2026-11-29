// // import VehicleTable from "./components/vehicles/VehicleTable";
// import { useEffect, useState } from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Dashboard from "./pages/Dashboard";
// import Login from "./pages/Login";
// import Vehicles from "./pages/Vehicles";
// import VehicleDetails from "./pages/VehicleDetails";
// import Alerts from "./pages/Alerts";
// import Trips from "./pages/Trips";
// import TripDetails from "./pages/TripDetails";
// import Drivers from "./pages/Drivers";
// import DriverDetails from "./pages/DriverDetails";

// function App() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (token) {
//       setIsLoggedIn(true);
//     }
//   }, []);
//   const handleLogin = () => {
//     console.log("User Logged In");
//     setIsLoggedIn(true);
//   };
//   return (
//     <BrowserRouter>
//       {isLoggedIn ? (
//         <Routes>
//           {" "}
//           <Route path="/" element={<Dashboard />} />
//           <Route path="/vehicles" element={<Vehicles />} />
//           <Route path="/vehicles/:id" element={<VehicleDetails />} />{" "}
//           <Route path="/alerts" element={<Alerts />} />
//           <Route path="/trips" element={<Trips />} />
//           <Route path="/trips/:id" element={<TripDetails />} />
//           <Route path="/drivers" element={<Drivers />} />
//           <Route path="/drivers/:id" element={<DriverDetails />} />
//         </Routes>
//       ) : (
//         <Login onLogin={handleLogin} />
//       )}
//     </BrowserRouter>
//   );
// }

// export default App;

import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Vehicles from "./pages/Vehicles";
import VehicleDetails from "./pages/VehicleDetails";
import Alerts from "./pages/Alerts";
import Trips from "./pages/Trips";
import TripDetails from "./pages/TripDetails";
import Drivers from "./pages/Drivers";
import DriverDetails from "./pages/DriverDetails";

// Read the expiry time from the JWT payload.
const getTokenExpiry = (token) => {
  try {
    const payload = token.split(".")[1];
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");

    const decodedPayload = JSON.parse(atob(base64));

    if (
      typeof decodedPayload.exp !== "number" ||
      !Number.isFinite(decodedPayload.exp)
    ) {
      return null;
    }

    return decodedPayload.exp * 1000;
  } catch {
    return null;
  }
};

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setIsLoggedIn(false);
      return;
    }

    const expiryTime = getTokenExpiry(token);

    if (!expiryTime || expiryTime <= Date.now()) {
      localStorage.removeItem("token");
      setIsLoggedIn(false);
      return;
    }

    setIsLoggedIn(true);

    // Automatically log out when the token expires.
    const timeoutId = setTimeout(() => {
      localStorage.removeItem("token");
      setIsLoggedIn(false);
    }, expiryTime - Date.now());

    return () => clearTimeout(timeoutId);
  }, []);

  const handleLogin = () => {
    const token = localStorage.getItem("token");
    const expiryTime = token ? getTokenExpiry(token) : null;

    if (expiryTime && expiryTime > Date.now()) {
      setIsLoggedIn(true);
    } else {
      localStorage.removeItem("token");
      setIsLoggedIn(false);
    }
  };

  // Prevent the dashboard from rendering before auth is checked.
  if (isLoggedIn === null) {
    return <div>Checking authentication...</div>;
  }

  return (
    <BrowserRouter>
      {isLoggedIn ? (
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/vehicles/:id" element={<VehicleDetails />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/trips" element={<Trips />} />
          <Route path="/trips/:id" element={<TripDetails />} />
          <Route path="/drivers" element={<Drivers />} />
          <Route path="/drivers/:id" element={<DriverDetails />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </BrowserRouter>
  );
}

export default App;
