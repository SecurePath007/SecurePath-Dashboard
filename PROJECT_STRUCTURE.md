# SecurePath Safety Dashboard - Production Structure

```
securepath-dashboard/
├── README.md                          # Project documentation & setup
├── .env.example                       # Environment variables template
├── .env                               # Local environment variables (gitignored)
├── .gitignore                         # Git ignore rules
├── docker-compose.yml                 # Multi-service Docker setup
├── docker-compose.dev.yml             # Development Docker setup
├── .github/
│   └── workflows/
│       ├── ci.yml                     # Continuous Integration
│       └── deploy.yml                 # Deployment pipeline
│
├── client/                            # Frontend (React + Vite)
│   ├── public/                        # Static assets only
│   │   ├── favicon.ico
│   │   └── index.html
│   ├── src/                           # Application source code
│   │   ├── components/                # Reusable UI components
│   │   │   ├── common/                # Shared components
│   │   │   │   ├── Button/
│   │   │   │   ├── Card/
│   │   │   │   ├── LoadingSpinner/
│   │   │   │   └── Modal/
│   │   │   ├── dashboard/             # Dashboard-specific components
│   │   │   │   ├── DashboardMetrics/
│   │   │   │   ├── FleetMap/
│   │   │   │   ├── GeoFenceMap/
│   │   │   │   ├── HeatMap/
│   │   │   │   └── Charts/
│   │   │   ├── alerts/                # Alert-related components
│   │   │   │   ├── AlertsPanel/
│   │   │   │   ├── ThresholdAlerts/
│   │   │   │   ├── GeoFenceViolations/
│   │   │   │   └── LensCleaningAlerts/
│   │   │   ├── analytics/             # Analytics components
│   │   │   │   ├── DriverAssessment/
│   │   │   │   ├── SystemHealth/
│   │   │   │   └── VehicleAlertReport/
│   │   │   └── settings/              # Settings components
│   │   │       └── RiskThresholdSettings/
│   │   ├── pages/                     # Page components
│   │   │   ├── Dashboard/
│   │   │   ├── Analytics/
│   │   │   ├── Alerts/
│   │   │   └── Settings/
│   │   ├── hooks/                     # Custom React hooks
│   │   │   ├── useApi.js
│   │   │   ├── useRealTimeData.js
│   │   │   └── useLocalStorage.js
│   │   ├── services/                  # API services
│   │   │   ├── api.js
│   │   │   ├── vehicles.js
│   │   │   ├── alerts.js
│   │   │   └── analytics.js
│   │   ├── styles/                    # Styling
│   │   │   ├── globals.css
│   │   │   ├── components.css
│   │   │   └── variables.css
│   │   ├── utils/                     # Utility functions
│   │   │   ├── constants.js
│   │   │   ├── formatters.js
│   │   │   └── validators.js
│   │   ├── context/                   # React Context
│   │   │   ├── AuthContext.js
│   │   │   └── ThemeContext.js
│   │   ├── App.jsx                    # Main app component
│   │   ├── main.jsx                   # App entry point
│   │   └── vite.config.js             # Vite configuration
│   ├── package.json
│   ├── package-lock.json
│   ├── Dockerfile
│   ├── .eslintrc.js                   # ESLint configuration
│   └── tailwind.config.js             # Tailwind CSS config
│
├── server/                            # Backend (Flask)
│   ├── src/                           # Application source code
│   │   ├── app/                       # Main application package
│   │   │   ├── __init__.py            # Flask app factory
│   │   │   ├── models/                # Database models
│   │   │   │   ├── __init__.py
│   │   │   │   ├── vehicle.py
│   │   │   │   ├── driver.py
│   │   │   │   ├── alert.py
│   │   │   │   ├── geofence.py
│   │   │   │   └── incident.py
│   │   │   ├── routes/                # API routes
│   │   │   │   ├── __init__.py
│   │   │   │   ├── vehicles.py
│   │   │   │   ├── alerts.py
│   │   │   │   ├── analytics.py
│   │   │   │   ├── geofences.py
│   │   │   │   └── dashboard.py
│   │   │   ├── services/              # Business logic
│   │   │   │   ├── __init__.py
│   │   │   │   ├── vehicle_service.py
│   │   │   │   ├── alert_service.py
│   │   │   │   ├── analytics_service.py
│   │   │   │   └── geofence_service.py
│   │   │   ├── utils/                 # Utility functions
│   │   │   │   ├── __init__.py
│   │   │   │   ├── database.py
│   │   │   │   ├── validators.py
│   │   │   │   └── helpers.py
│   │   │   └── config.py              # Configuration
│   │   ├── migrations/                # Database migrations
│   │   │   ├── versions/
│   │   │   └── env.py
│   │   ├── tests/                     # Test suite
│   │   │   ├── __init__.py
│   │   │   ├── conftest.py
│   │   │   ├── test_models.py
│   │   │   ├── test_routes.py
│   │   │   └── test_services.py
│   │   ├── seed/                      # Database seed data
│   │   │   ├── __init__.py
│   │   │   ├── vehicles.py
│   │   │   ├── drivers.py
│   │   │   └── geofences.py
│   │   └── main.py                    # Application entry point
│   ├── requirements.txt               # Python dependencies
│   ├── requirements-dev.txt           # Development dependencies
│   ├── Dockerfile
│   ├── .env.example
│   └── alembic.ini                    # Database migration config
│
├── database/                          # Database related files
│   ├── init.sql                       # Database initialization
│   ├── seed.sql                       # Seed data
│   └── migrations/                    # SQL migrations
│
└── docs/                              # Documentation
    ├── api.md                         # API documentation
    ├── deployment.md                  # Deployment guide
    └── development.md                 # Development setup
```

## Key Improvements:

### 🏗️ **Architecture**
- **Separation of Concerns**: Clear separation between client, server, and database
- **Modular Design**: Components, services, and utilities in dedicated folders
- **Scalable Structure**: Easy to add new features and maintain

### 🛠️ **Development**
- **Modern Stack**: Vite for frontend, Flask with proper structure for backend
- **Database**: PostgreSQL with proper migrations
- **Testing**: Comprehensive test suite
- **Linting**: ESLint for frontend, flake8 for backend

### 🚀 **Production Ready**
- **Docker**: Multi-service setup with development and production configs
- **CI/CD**: GitHub Actions for testing and deployment
- **Environment**: Proper environment variable management
- **Documentation**: Comprehensive setup and API documentation

### 📁 **File Organization**
- **src/ folders**: All application code in dedicated src directories
- **public/ only for static assets**: No application code in public folders
- **Dedicated folders**: Components, hooks, services, models, routes
- **Shared configs**: Environment, Docker, linting at root level
