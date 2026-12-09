# Vehicle Fleet Monitoring System

A full-stack web application designed to monitor and manage vehicle fleets, drivers, trips, and vehicle telemetry through a centralized dashboard.

The system helps fleet managers track vehicle status, monitor operational activities, identify potential issues, and manage fleet operations efficiently.

## 🚀 Features

### 1. Authentication & Authorization

- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected API routes.
- Role-based access structure.

### 2. Dashboard

- Overview of total vehicles.
- Active and offline vehicle statistics.
- Total drivers and driver availability.
- Active and completed trips.
- Active fleet alerts.
- Centralized fleet monitoring.

### 3. Vehicle Management

- Add new vehicles.
- View vehicle details.
- Update vehicle information.
- Delete vehicles.
- Search vehicles.
- Filter vehicles by status.
- Pagination for vehicle records.
- Configure vehicle speed limits.

### 4. Driver Management

- Add, view, update, and delete drivers.
- Driver information management.
- Driving licence validation.
- Indian mobile number validation.
- Driver availability and status tracking.
- Search and filter driver records.

### 5. Vehicle Telemetry Monitoring

- Monitor vehicle location (latitude and longitude).
- Track vehicle speed.
- Monitor fuel levels.
- Monitor battery voltage.
- Monitor engine temperature.
- Track ignition status.
- Track odometer readings.

### 6. Trip Management

- Monitor vehicle trips.
- Track trip status.
- View trip details.
- Associate drivers and vehicles with trips.
- Track completed and active trips.

### 7. Automated Alert Management

The system identifies potential vehicle issues based on configured monitoring thresholds.

Supported alert conditions include:

- Overspeed detection.
- Low fuel level.
- Low battery voltage.
- High engine temperature.
- Excessive vehicle idling.
- Vehicle offline detection.

## 🛠️ Technology Stack

| Category          | Technologies                |
| ----------------- | --------------------------- |
| Frontend          | React.js, Vite              |
| UI Framework      | Material UI (MUI)           |
| Backend           | Node.js, Express.js         |
| Database          | PostgreSQL                  |
| Authentication    | JWT, bcryptjs               |
| API Communication | REST APIs                   |
| Development Tools | VS Code, Postman, pgAdmin 4 |
| Version Control   | Git, GitHub                 |

## 🏗️ Project Architecture

The application follows a client-server architecture.

```text
Vehicle Fleet Monitoring System
│
├── frontend/
│   ├── React.js
│   ├── Vite
│   ├── Material UI
│   └── API Integration
│
├── backend/
│   ├── Node.js
│   ├── Express.js
│   ├── Controllers
│   ├── Routes
│   ├── Middleware
│   ├── Authentication
│   └── Database Integration
│
└── PostgreSQL Database
    ├── Users
    ├── Vehicles
    ├── Drivers
    ├── Telemetry
    ├── Trips
    └── Alerts
```

## 🔄 Application Workflow

1. A user registers an account or logs in using their credentials.
2. The backend validates the credentials and generates a JWT token.
3. The frontend stores the authentication token and uses it for protected API requests.
4. The dashboard retrieves fleet statistics from the backend.
5. Fleet managers manage vehicles and drivers through the application.
6. Vehicle telemetry records are used to monitor vehicle conditions.
7. The backend evaluates configured monitoring conditions and generates alerts.
8. Trip information is used to monitor vehicle and driver activities.
9. The dashboard displays the latest available fleet information.

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Govindaraj773/vehicle-fleet-monitoring.git
```

```bash
cd vehicle-fleet-monitoring
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Configure the required environment variables in the backend `.env` file:

```env
PORT=5000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret
```

Create the PostgreSQL database and configure the database connection.

Start the backend using the start script configured in `backend/package.json`.

### 3. Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Configure the frontend `.env` file:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend using the development script configured in `frontend/package.json`.

### 4. Access the Application

Frontend:

```text
http://localhost:5173
```

Backend health check:

```text
http://localhost:5000/api/health
```

## 🔐 Security

- JWT-based authentication.
- Password hashing with bcryptjs.
- Protected backend API endpoints.
- Environment variables for sensitive configuration.
- Authentication middleware for secured routes.

## 📸 Application Screenshots

Screenshots will be added after completing the application deployment.

- Dashboard
- Vehicle Management
- Driver Management
- Trip Management
- Alert Management
- Vehicle Details

## 🚀 Deployment

Deployment information will be updated after the production deployment.

Planned deployment components:

- Frontend hosting.
- Backend hosting.
- PostgreSQL database hosting.
- Environment configuration.
- CI/CD integration.

## 🔮 Future Improvements

- Real-time vehicle tracking using GPS integration.
- Interactive fleet tracking map.
- Advanced analytics and reporting.
- Vehicle maintenance scheduling.
- Email and notification integration.
- Improved user roles and permissions.
- Scalable architecture for large vehicle fleets.
- CI/CD automation.

## 👨‍💻 Author

**Govindaraj Cholappagol**

Full Stack Developer

- GitHub: [Govindaraj773](https://github.com/Govindaraj773)
- LinkedIn: [LinkedIn Profile](https://www.linkedin.com/in/govindaraj-cholappagol-063213179/)

---

_Developed as a full-stack portfolio project to demonstrate frontend development, backend engineering, database management, authentication, and system design._
