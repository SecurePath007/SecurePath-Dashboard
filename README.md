# 🚛 SecurePath Safety Dashboard

A comprehensive, production-ready full-stack dashboard for monitoring vehicle safety systems, including backing assistance, automatic braking, speed restrictions, and geo-fenced area monitoring.

## 🏗️ Architecture

- **Frontend**: React 18 + Vite + Tailwind CSS
- **Backend**: Flask + SQLAlchemy + PostgreSQL
- **Database**: PostgreSQL with migrations
- **Caching**: Redis
- **Containerization**: Docker & Docker Compose
- **Maps**: React Leaflet
- **Charts**: Chart.js + React-Chartjs-2

## 📁 Project Structure

```
securepath-dashboard/
├── client/                    # React frontend
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── pages/            # Page components
│   │   ├── hooks/            # Custom React hooks
│   │   ├── services/         # API services
│   │   ├── styles/           # Styling
│   │   └── utils/            # Utility functions
│   └── public/               # Static assets
├── server/                   # Flask backend
│   ├── src/
│   │   ├── app/
│   │   │   ├── models/       # Database models
│   │   │   ├── routes/       # API routes
│   │   │   ├── services/     # Business logic
│   │   │   └── utils/        # Utilities
│   │   ├── migrations/       # Database migrations
│   │   ├── tests/           # Test suite
│   │   └── seed/            # Seed data
├── database/                 # Database scripts
└── docs/                    # Documentation
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Python 3.11+
- Docker and Docker Compose
- PostgreSQL (or use Docker)

### 1. Clone and Setup

```bash
git clone <repository-url>
cd securepath-dashboard

# Copy environment variables
cp env.example .env
# Edit .env with your configuration
```

### 2. Development with Docker (Recommended)

```bash
# Start all services
docker-compose -f docker-compose.dev.yml up -d

# Run database migrations
docker-compose exec server flask db upgrade

# Seed the database
docker-compose exec server flask seed-db
```

### 3. Development without Docker

#### Backend Setup
```bash
cd server
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements-dev.txt

# Set up database
createdb securepath_dashboard_dev
flask db upgrade
flask seed-db

# Start the server
flask run
```

#### Frontend Setup
```bash
cd client
npm install
npm run dev
```

### 4. Production Deployment

```bash
# Build and start all services
docker-compose up -d

# Run migrations
docker-compose exec server flask db upgrade
```

## 🛠️ Development

### Available Scripts

#### Frontend (client/)
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run test         # Run tests
```

#### Backend (server/)
```bash
flask run            # Start development server
flask db upgrade     # Run database migrations
flask seed-db        # Seed database with sample data
pytest               # Run tests
black .              # Format code
flake8 .             # Lint code
```

### API Endpoints

#### Dashboard
- `GET /api/dashboard/metrics` - Dashboard overview metrics
- `GET /api/vehicles` - Vehicle fleet data
- `GET /api/vehicles/safety` - Vehicle safety metrics

#### Alerts
- `GET /api/alerts` - System alerts
- `GET /api/alerts/thresholds` - Threshold breach alerts
- `GET /api/alerts/vehicles` - Vehicle-specific alerts
- `GET /api/alerts/lens-cleaning` - Lens cleaning alerts

#### Analytics
- `GET /api/analytics/safety` - Safety analytics data
- `GET /api/drivers/assessment` - Driver performance assessments
- `GET /api/vehicles/system-health` - System health monitoring

#### Geo-fences
- `GET /api/geofences` - Geo-fence definitions
- `GET /api/geofence-violations` - Speed violations in geo-fenced areas
- `GET /api/vehicles/geofence-status` - Real-time geo-fence status

#### Settings
- `GET /api/risk-thresholds` - Configurable risk thresholds
- `POST /api/risk-thresholds` - Update risk thresholds

## 🗄️ Database Schema

### Core Models

- **Vehicle**: Fleet vehicles with safety metrics
- **Driver**: Driver information and performance
- **Geofence**: Geographical boundaries with speed limits
- **Alert**: System alerts and notifications
- **Incident**: Safety incidents and violations

### Key Features

- **Real-time Updates**: Live vehicle tracking and alerts
- **Geo-fencing**: Area-specific speed limits and monitoring
- **Driver Assessment**: Performance grading and recommendations
- **System Health**: Component health monitoring
- **Threshold Management**: Configurable alert thresholds
- **Heat Mapping**: Visual risk area identification

## 🧪 Testing

```bash
# Backend tests
cd server
pytest

# Frontend tests
cd client
npm test

# Coverage reports
pytest --cov=app
npm run test:coverage
```

## 📊 Monitoring & Observability

- **Health Checks**: `/health` endpoint for service monitoring
- **Logging**: Structured logging with configurable levels
- **Error Tracking**: Sentry integration for error monitoring
- **Performance**: Redis caching for improved response times

## 🔧 Configuration

### Environment Variables

Key configuration options in `.env`:

```bash
# Database
DATABASE_URL=postgresql://user:pass@localhost:5432/securepath_dashboard

# Flask
FLASK_ENV=development
SECRET_KEY=your-secret-key

# Redis
REDIS_URL=redis://localhost:6379/0

# CORS
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
```

## 🚀 Deployment

### Docker Production

```bash
# Build and deploy
docker-compose up -d

# Scale services
docker-compose up -d --scale server=3
```

### Manual Deployment

1. Set up PostgreSQL database
2. Configure environment variables
3. Run database migrations
4. Build frontend: `npm run build`
5. Start backend: `gunicorn main:app`

## 📈 Performance

- **Frontend**: Vite for fast development and optimized builds
- **Backend**: Flask with SQLAlchemy ORM and Redis caching
- **Database**: PostgreSQL with proper indexing
- **Real-time**: WebSocket support for live updates

## 🔒 Security

- **CORS**: Configured for specific origins
- **JWT**: Token-based authentication
- **Input Validation**: Marshmallow schemas
- **SQL Injection**: SQLAlchemy ORM protection
- **Environment**: Secure environment variable handling

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Run linting and tests
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation in `/docs`
- Review the API documentation

---

**Built with ❤️ for vehicle safety monitoring**
