# backend/app.py
from flask import Flask, jsonify
from flask_cors import CORS
import random
from datetime import datetime, timedelta

app = Flask(__name__)
CORS(app)  # allow frontend (React) to call backend

# Test endpoint
@app.route("/api/hello", methods=["GET"])
def hello():
    return jsonify({"message": "Hello from SecurePath backend!"})

# Vehicles endpoint with enhanced data
@app.route("/api/vehicles", methods=["GET"])
def vehicles():
    trucks = [
        {
            "id": "Truck-101", 
            "lat": 43.6532, 
            "lng": -79.3832, 
            "status": "Active",
            "driver": "John Smith",
            "fuel": 85,
            "speed": 65,
            "route": "Toronto Downtown",
            "lastUpdate": datetime.now().isoformat(),
            "brakeOverrideCount": 3,
            "reversingSpeed": 5.2
        },
        {
            "id": "Truck-102", 
            "lat": 43.7, 
            "lng": -79.42, 
            "status": "Idle",
            "driver": "Sarah Johnson",
            "fuel": 92,
            "speed": 0,
            "route": "Warehouse",
            "lastUpdate": datetime.now().isoformat(),
            "brakeOverrideCount": 1,
            "reversingSpeed": 4.8
        },
        {
            "id": "Truck-103", 
            "lat": 43.64, 
            "lng": -79.37, 
            "status": "En Route",
            "driver": "Mike Davis",
            "fuel": 78,
            "speed": 45,
            "route": "Mississauga",
            "lastUpdate": datetime.now().isoformat(),
            "brakeOverrideCount": 7,
            "reversingSpeed": 8.5
        },
    ]
    return jsonify(trucks)

# Dashboard metrics endpoint
@app.route("/api/dashboard/metrics", methods=["GET"])
def dashboard_metrics():
    return jsonify({
        "totalVehicles": 15,
        "vehiclesWithSafety": 15,
        "brakeOverrideEvents": 23,
        "automaticBrakingEvents": 8,
        "incidentsWithPerson": 3,
        "speedViolations": 3,
        "geofenceViolations": 5,
        "thresholdBreaches": 2
    })

# Vehicle safety performance data
@app.route("/api/vehicles/safety", methods=["GET"])
def vehicle_safety():
    vehicles = ["Truck-101", "Truck-102", "Truck-103", "Truck-104", "Truck-105"]
    safety_data = []
    
    for vehicle in vehicles:
        safety_data.append({
            "vehicleId": vehicle,
            "backingIncidents": random.randint(0, 5),
            "automaticBrakingEvents": random.randint(0, 12),
            "speedViolations": random.randint(0, 3),
            "reversingSpeedLimit": random.randint(3, 8),  # km/h
            "maxReversingSpeed": random.randint(5, 12)   # km/h
        })
    
    return jsonify(safety_data)

# Safety alerts endpoint
@app.route("/api/alerts", methods=["GET"])
def alerts():
    return jsonify([
        {
            "id": 1,
            "type": "warning",
            "message": "Truck-101: Backing incident detected - obstacle avoidance activated",
            "timestamp": datetime.now().isoformat(),
            "vehicleId": "Truck-101"
        },
        {
            "id": 2,
            "type": "info",
            "message": "Truck-103: Automatic braking system engaged during backing maneuver",
            "timestamp": datetime.now().isoformat(),
            "vehicleId": "Truck-103"
        },
        {
            "id": 3,
            "type": "critical",
            "message": "Truck-102: Speed violation detected during reversing - speed restriction activated",
            "timestamp": datetime.now().isoformat(),
            "vehicleId": "Truck-102"
        }
    ])

# Brake override tracking with location data
@app.route("/api/brake-override/events", methods=["GET"])
def brake_override_events():
    events = [
        {
            "id": 1,
            "vehicleId": "Truck-101",
            "timestamp": datetime.now().isoformat(),
            "location": {"lat": 43.6532, "lng": -79.3832},
            "reason": "Obstacle detection",
            "driver": "John Smith"
        },
        {
            "id": 2,
            "vehicleId": "Truck-103",
            "timestamp": datetime.now().isoformat(),
            "location": {"lat": 43.64, "lng": -79.37},
            "reason": "Pedestrian detected",
            "driver": "Mike Davis"
        },
        {
            "id": 3,
            "vehicleId": "Truck-101",
            "timestamp": datetime.now().isoformat(),
            "location": {"lat": 43.6515, "lng": -79.3850},
            "reason": "Vehicle in blind spot",
            "driver": "John Smith"
        }
    ]
    return jsonify(events)

# Incident tracking with person involvement
@app.route("/api/incidents", methods=["GET"])
def incidents():
    incidents_data = [
        {
            "id": 1,
            "vehicleId": "Truck-102",
            "timestamp": datetime.now().isoformat(),
            "location": {"lat": 43.7, "lng": -79.42},
            "type": "Person detected - automatic brake applied",
            "severity": "high",
            "brakeOverrideUsed": False,
            "driver": "Sarah Johnson"
        },
        {
            "id": 2,
            "vehicleId": "Truck-103",
            "timestamp": datetime.now().isoformat(),
            "location": {"lat": 43.6420, "lng": -79.3720},
            "type": "Pedestrian in backing path - brake override activated",
            "severity": "critical",
            "brakeOverrideUsed": True,
            "driver": "Mike Davis"
        }
    ]
    return jsonify(incidents_data)

# Heat map data for high-risk areas
@app.route("/api/heatmap", methods=["GET"])
def heatmap_data():
    # Generate heat map data based on incident frequency and brake override events
    heatmap_points = [
        {"lat": 43.6532, "lng": -79.3832, "weight": 8, "type": "high_risk"},  # Toronto Downtown
        {"lat": 43.7, "lng": -79.42, "weight": 5, "type": "medium_risk"},     # Warehouse area
        {"lat": 43.64, "lng": -79.37, "weight": 12, "type": "critical_risk"}, # Mississauga
        {"lat": 43.6515, "lng": -79.3850, "weight": 6, "type": "medium_risk"},
        {"lat": 43.6420, "lng": -79.3720, "weight": 9, "type": "high_risk"},
        {"lat": 43.6580, "lng": -79.3780, "weight": 4, "type": "low_risk"},
        {"lat": 43.6350, "lng": -79.3850, "weight": 7, "type": "medium_risk"}
    ]
    return jsonify(heatmap_points)

# Threshold configuration and monitoring
@app.route("/api/thresholds", methods=["GET"])
def get_thresholds():
    return jsonify({
        "brakeOverrideThreshold": 5,  # Max brake overrides per day
        "speedViolationThreshold": 3,  # Max speed violations per day
        "incidentThreshold": 2,        # Max incidents per day
        "alertContacts": [
            {"name": "Fleet Manager", "email": "fleet.manager@securepath.com", "phone": "+1-555-0101"},
            {"name": "Safety Officer", "email": "safety@securepath.com", "phone": "+1-555-0102"},
            {"name": "Operations Director", "email": "operations@securepath.com", "phone": "+1-555-0103"}
        ]
    })

# Threshold breach alerts
@app.route("/api/alerts/thresholds", methods=["GET"])
def threshold_alerts():
    alerts = [
        {
            "id": 1,
            "type": "threshold_breach",
            "vehicleId": "Truck-103",
            "threshold": "brakeOverrideThreshold",
            "currentValue": 7,
            "thresholdValue": 5,
            "message": "Truck-103 exceeded brake override threshold (7/5)",
            "timestamp": datetime.now().isoformat(),
            "severity": "critical",
            "notifiedContacts": ["Fleet Manager", "Safety Officer"]
        },
        {
            "id": 2,
            "type": "threshold_breach",
            "vehicleId": "Truck-101",
            "threshold": "speedViolationThreshold",
            "currentValue": 4,
            "thresholdValue": 3,
            "message": "Truck-101 exceeded speed violation threshold (4/3)",
            "timestamp": datetime.now().isoformat(),
            "severity": "high",
            "notifiedContacts": ["Fleet Manager"]
        }
    ]
    return jsonify(alerts)

# Geo-fenced areas with different reversing speed limits
@app.route("/api/geofences", methods=["GET"])
def get_geofences():
    geofences = [
        {
            "id": 1,
            "name": "School Zone - Downtown Elementary",
            "type": "school_zone",
            "center": {"lat": 43.6532, "lng": -79.3832},
            "radius": 500,  # meters
            "defaultSpeedLimit": 5,  # km/h
            "description": "Reduced speed zone around school",
            "active": True,
            "timeRestrictions": {
                "start": "07:00",
                "end": "18:00",
                "days": ["monday", "tuesday", "wednesday", "thursday", "friday"]
            }
        },
        {
            "id": 2,
            "name": "Residential Area - Quiet Street",
            "type": "residential",
            "center": {"lat": 43.7, "lng": -79.42},
            "radius": 300,
            "defaultSpeedLimit": 8,  # km/h
            "description": "Residential area with children and pets",
            "active": True,
            "timeRestrictions": None
        },
        {
            "id": 3,
            "name": "High Traffic Commercial Zone",
            "type": "commercial",
            "center": {"lat": 43.64, "lng": -79.37},
            "radius": 750,
            "defaultSpeedLimit": 3,  # km/h - very slow for safety
            "description": "Busy commercial area with heavy pedestrian traffic",
            "active": True,
            "timeRestrictions": {
                "start": "06:00",
                "end": "22:00",
                "days": ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday"]
            }
        },
        {
            "id": 4,
            "name": "Warehouse Loading Zone",
            "type": "warehouse",
            "center": {"lat": 43.6515, "lng": -79.3850},
            "radius": 200,
            "defaultSpeedLimit": 10,  # km/h - slightly higher for efficiency
            "description": "Controlled warehouse environment",
            "active": True,
            "timeRestrictions": None
        },
        {
            "id": 5,
            "name": "Construction Zone - Highway 401",
            "type": "construction",
            "center": {"lat": 43.6420, "lng": -79.3720},
            "radius": 1000,
            "defaultSpeedLimit": 4,  # km/h - extra cautious
            "description": "Active construction area with workers",
            "active": True,
            "timeRestrictions": {
                "start": "07:00",
                "end": "17:00",
                "days": ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday"]
            }
        }
    ]
    return jsonify(geofences)

# Vehicle geo-fence status and violations
@app.route("/api/vehicles/geofence-status", methods=["GET"])
def vehicle_geofence_status():
    vehicles = [
        {
            "vehicleId": "Truck-101",
            "currentLocation": {"lat": 43.6532, "lng": -79.3832},
            "currentGeofence": {
                "id": 1,
                "name": "School Zone - Downtown Elementary",
                "type": "school_zone",
                "speedLimit": 5,
                "enteredAt": datetime.now().isoformat()
            },
            "currentSpeed": 5.2,
            "speedViolation": True,
            "violationSeverity": "high"
        },
        {
            "vehicleId": "Truck-102",
            "currentLocation": {"lat": 43.7, "lng": -79.42},
            "currentGeofence": {
                "id": 2,
                "name": "Residential Area - Quiet Street",
                "type": "residential",
                "speedLimit": 8,
                "enteredAt": datetime.now().isoformat()
            },
            "currentSpeed": 7.5,
            "speedViolation": False,
            "violationSeverity": None
        },
        {
            "vehicleId": "Truck-103",
            "currentLocation": {"lat": 43.64, "lng": -79.37},
            "currentGeofence": {
                "id": 3,
                "name": "High Traffic Commercial Zone",
                "type": "commercial",
                "speedLimit": 3,
                "enteredAt": datetime.now().isoformat()
            },
            "currentSpeed": 8.5,
            "speedViolation": True,
            "violationSeverity": "critical"
        }
    ]
    return jsonify(vehicles)

# Geo-fence violation tracking
@app.route("/api/geofence-violations", methods=["GET"])
def geofence_violations():
    violations = [
        {
            "id": 1,
            "vehicleId": "Truck-101",
            "geofenceId": 1,
            "geofenceName": "School Zone - Downtown Elementary",
            "geofenceType": "school_zone",
            "speedLimit": 5,
            "actualSpeed": 5.2,
            "speedViolation": 0.2,
            "violationPercentage": 4.0,
            "timestamp": datetime.now().isoformat(),
            "location": {"lat": 43.6532, "lng": -79.3832},
            "severity": "high",
            "driver": "John Smith",
            "violationType": "Minor speed exceedance in school zone"
        },
        {
            "id": 2,
            "vehicleId": "Truck-103",
            "geofenceId": 3,
            "geofenceName": "High Traffic Commercial Zone",
            "geofenceType": "commercial",
            "speedLimit": 3,
            "actualSpeed": 8.5,
            "speedViolation": 5.5,
            "violationPercentage": 183.3,
            "timestamp": datetime.now().isoformat(),
            "location": {"lat": 43.64, "lng": -79.37},
            "severity": "critical",
            "driver": "Mike Davis",
            "violationType": "Severe speed violation in commercial area"
        },
        {
            "id": 3,
            "vehicleId": "Truck-102",
            "geofenceId": 2,
            "geofenceName": "Residential Area - Quiet Street",
            "geofenceType": "residential",
            "speedLimit": 8,
            "actualSpeed": 9.2,
            "speedViolation": 1.2,
            "violationPercentage": 15.0,
            "timestamp": datetime.now().isoformat(),
            "location": {"lat": 43.7, "lng": -79.42},
            "severity": "medium",
            "driver": "Sarah Johnson",
            "violationType": "Moderate speed exceedance in residential area"
        },
        {
            "id": 4,
            "vehicleId": "Truck-105",
            "geofenceId": 5,
            "geofenceName": "Construction Zone - Highway 401",
            "geofenceType": "construction",
            "speedLimit": 4,
            "actualSpeed": 6.8,
            "speedViolation": 2.8,
            "violationPercentage": 70.0,
            "timestamp": datetime.now().isoformat(),
            "location": {"lat": 43.6420, "lng": -79.3720},
            "severity": "high",
            "driver": "Robert Wilson",
            "violationType": "Significant speed violation in construction zone"
        },
        {
            "id": 5,
            "vehicleId": "Truck-104",
            "geofenceId": 4,
            "geofenceName": "Warehouse Loading Zone",
            "geofenceType": "warehouse",
            "speedLimit": 10,
            "actualSpeed": 12.5,
            "speedViolation": 2.5,
            "violationPercentage": 25.0,
            "timestamp": datetime.now().isoformat(),
            "location": {"lat": 43.6515, "lng": -79.3850},
            "severity": "medium",
            "driver": "Lisa Chen",
            "violationType": "Moderate speed exceedance in warehouse zone"
        }
    ]
    return jsonify(violations)

# Vehicle-specific thresholds
@app.route("/api/vehicles/thresholds", methods=["GET"])
def vehicle_thresholds():
    vehicle_thresholds = [
        {
            "vehicleId": "Truck-101",
            "driver": "John Smith",
            "experienceLevel": "senior",
            "thresholds": {
                "brakeOverrideThreshold": 3,  # Lower for experienced driver
                "speedViolationThreshold": 2,
                "incidentThreshold": 1,
                "geofenceViolationThreshold": 2
            },
            "currentCounts": {
                "brakeOverrideCount": 4,  # Exceeded threshold
                "speedViolationCount": 1,
                "incidentCount": 0,
                "geofenceViolationCount": 3  # Exceeded threshold
            },
            "status": "threshold_breached"
        },
        {
            "vehicleId": "Truck-102",
            "driver": "Sarah Johnson",
            "experienceLevel": "intermediate",
            "thresholds": {
                "brakeOverrideThreshold": 5,
                "speedViolationThreshold": 3,
                "incidentThreshold": 2,
                "geofenceViolationThreshold": 4
            },
            "currentCounts": {
                "brakeOverrideCount": 2,
                "speedViolationCount": 1,
                "incidentCount": 1,
                "geofenceViolationCount": 2
            },
            "status": "within_limits"
        },
        {
            "vehicleId": "Truck-103",
            "driver": "Mike Davis",
            "experienceLevel": "junior",
            "thresholds": {
                "brakeOverrideThreshold": 4,  # Higher for new driver
                "speedViolationThreshold": 2,
                "incidentThreshold": 1,
                "geofenceViolationThreshold": 3
            },
            "currentCounts": {
                "brakeOverrideCount": 7,  # Exceeded threshold
                "speedViolationCount": 4,  # Exceeded threshold
                "incidentCount": 2,  # Exceeded threshold
                "geofenceViolationCount": 1
            },
            "status": "multiple_thresholds_breached"
        },
        {
            "vehicleId": "Truck-104",
            "driver": "Lisa Chen",
            "experienceLevel": "senior",
            "thresholds": {
                "brakeOverrideThreshold": 3,
                "speedViolationThreshold": 2,
                "incidentThreshold": 1,
                "geofenceViolationThreshold": 2
            },
            "currentCounts": {
                "brakeOverrideCount": 1,
                "speedViolationCount": 0,
                "incidentCount": 0,
                "geofenceViolationCount": 1
            },
            "status": "within_limits"
        },
        {
            "vehicleId": "Truck-105",
            "driver": "Robert Wilson",
            "experienceLevel": "intermediate",
            "thresholds": {
                "brakeOverrideThreshold": 5,
                "speedViolationThreshold": 3,
                "incidentThreshold": 2,
                "geofenceViolationThreshold": 4
            },
            "currentCounts": {
                "brakeOverrideCount": 6,  # Exceeded threshold
                "speedViolationCount": 2,
                "incidentCount": 1,
                "geofenceViolationCount": 5  # Exceeded threshold
            },
            "status": "threshold_breached"
        }
    ]
    return jsonify(vehicle_thresholds)

# Alert Report - Vehicles that have breached their thresholds
@app.route("/api/alerts/vehicles", methods=["GET"])
def vehicle_alert_report():
    alert_report = [
        {
            "vehicleId": "Truck-101",
            "driver": "John Smith",
            "experienceLevel": "senior",
            "breachedThresholds": [
                {
                    "threshold": "brakeOverrideThreshold",
                    "limit": 3,
                    "current": 4,
                    "severity": "high"
                },
                {
                    "threshold": "geofenceViolationThreshold",
                    "limit": 2,
                    "current": 3,
                    "severity": "medium"
                }
            ],
            "overallSeverity": "high",
            "lastBreachTime": datetime.now().isoformat(),
            "recommendations": [
                "Review recent backing incidents",
                "Schedule additional training session",
                "Consider route optimization"
            ]
        },
        {
            "vehicleId": "Truck-103",
            "driver": "Mike Davis",
            "experienceLevel": "junior",
            "breachedThresholds": [
                {
                    "threshold": "brakeOverrideThreshold",
                    "limit": 4,
                    "current": 7,
                    "severity": "critical"
                },
                {
                    "threshold": "speedViolationThreshold",
                    "limit": 2,
                    "current": 4,
                    "severity": "critical"
                },
                {
                    "threshold": "incidentThreshold",
                    "limit": 1,
                    "current": 2,
                    "severity": "high"
                }
            ],
            "overallSeverity": "critical",
            "lastBreachTime": datetime.now().isoformat(),
            "recommendations": [
                "Immediate driver retraining required",
                "Consider temporary route reassignment",
                "Increase supervision frequency",
                "Review vehicle safety systems"
            ]
        },
        {
            "vehicleId": "Truck-105",
            "driver": "Robert Wilson",
            "experienceLevel": "intermediate",
            "breachedThresholds": [
                {
                    "threshold": "brakeOverrideThreshold",
                    "limit": 5,
                    "current": 6,
                    "severity": "medium"
                },
                {
                    "threshold": "geofenceViolationThreshold",
                    "limit": 4,
                    "current": 5,
                    "severity": "medium"
                }
            ],
            "overallSeverity": "medium",
            "lastBreachTime": datetime.now().isoformat(),
            "recommendations": [
                "Review geo-fence zone awareness",
                "Additional safety briefing required"
            ]
        }
    ]
    return jsonify(alert_report)

# Driver Assessment Analytics
@app.route("/api/drivers/assessment", methods=["GET"])
def driver_assessment():
    driver_assessments = [
        {
            "driverId": "DRV001",
            "driverName": "John Smith",
            "vehicleId": "Truck-101",
            "experienceLevel": "senior",
            "assessmentPeriod": "last_30_days",
            "grades": {
                "brakeOverrideManagement": {
                    "score": 75,
                    "grade": "B",
                    "details": "4 overrides in 30 days (limit: 3)",
                    "trend": "improving"
                },
                "speedControl": {
                    "score": 90,
                    "grade": "A",
                    "details": "1 speed violation in 30 days",
                    "trend": "stable"
                },
                "lensMaintenance": {
                    "score": 95,
                    "grade": "A",
                    "details": "Always cleaned within 5 minutes",
                    "trend": "excellent"
                },
                "incidentAvoidance": {
                    "score": 85,
                    "grade": "B+",
                    "details": "0 incidents with person involvement",
                    "trend": "stable"
                },
                "geoFenceCompliance": {
                    "score": 70,
                    "grade": "C+",
                    "details": "3 geo-fence violations in 30 days",
                    "trend": "needs_improvement"
                }
            },
            "overallGrade": "B",
            "overallScore": 83,
            "recommendations": [
                "Focus on brake override reduction",
                "Improve geo-fence zone awareness",
                "Continue excellent lens maintenance"
            ]
        },
        {
            "driverId": "DRV002",
            "driverName": "Sarah Johnson",
            "vehicleId": "Truck-102",
            "experienceLevel": "intermediate",
            "assessmentPeriod": "last_30_days",
            "grades": {
                "brakeOverrideManagement": {
                    "score": 88,
                    "grade": "B+",
                    "details": "2 overrides in 30 days (limit: 5)",
                    "trend": "good"
                },
                "speedControl": {
                    "score": 92,
                    "grade": "A-",
                    "details": "1 speed violation in 30 days",
                    "trend": "stable"
                },
                "lensMaintenance": {
                    "score": 100,
                    "grade": "A+",
                    "details": "Perfect maintenance record",
                    "trend": "excellent"
                },
                "incidentAvoidance": {
                    "score": 90,
                    "grade": "A-",
                    "details": "1 minor incident, no person involvement",
                    "trend": "good"
                },
                "geoFenceCompliance": {
                    "score": 85,
                    "grade": "B",
                    "details": "2 geo-fence violations in 30 days",
                    "trend": "improving"
                }
            },
            "overallGrade": "A-",
            "overallScore": 91,
            "recommendations": [
                "Maintain current performance",
                "Continue excellent safety practices"
            ]
        },
        {
            "driverId": "DRV003",
            "driverName": "Mike Davis",
            "vehicleId": "Truck-103",
            "experienceLevel": "junior",
            "assessmentPeriod": "last_30_days",
            "grades": {
                "brakeOverrideManagement": {
                    "score": 45,
                    "grade": "F",
                    "details": "7 overrides in 30 days (limit: 4)",
                    "trend": "declining"
                },
                "speedControl": {
                    "score": 30,
                    "grade": "F",
                    "details": "4 speed violations in 30 days",
                    "trend": "declining"
                },
                "lensMaintenance": {
                    "score": 60,
                    "grade": "D",
                    "details": "Average cleaning time: 12 minutes",
                    "trend": "needs_improvement"
                },
                "incidentAvoidance": {
                    "score": 40,
                    "grade": "F",
                    "details": "2 incidents with person involvement",
                    "trend": "critical"
                },
                "geoFenceCompliance": {
                    "score": 80,
                    "grade": "B-",
                    "details": "1 geo-fence violation in 30 days",
                    "trend": "good"
                }
            },
            "overallGrade": "F",
            "overallScore": 51,
            "recommendations": [
                "Immediate retraining required",
                "Focus on speed control and brake management",
                "Improve lens maintenance response time",
                "Consider temporary route reassignment"
            ]
        }
    ]
    return jsonify(driver_assessments)

# System Health Monitoring
@app.route("/api/vehicles/system-health", methods=["GET"])
def system_health():
    system_health_data = [
        {
            "vehicleId": "Truck-101",
            "driver": "John Smith",
            "overallHealth": 87,
            "systems": {
                "backingCamera": {
                    "health": 95,
                    "status": "excellent",
                    "lastMaintenance": "2024-01-15",
                    "issues": []
                },
                "automaticBraking": {
                    "health": 90,
                    "status": "good",
                    "lastMaintenance": "2024-01-10",
                    "issues": []
                },
                "speedRestriction": {
                    "health": 85,
                    "status": "good",
                    "lastMaintenance": "2024-01-12",
                    "issues": ["Minor calibration needed"]
                },
                "lensCleaning": {
                    "health": 80,
                    "status": "fair",
                    "lastMaintenance": "2024-01-08",
                    "issues": ["Lens cleaning frequency below optimal"]
                },
                "brakeOverride": {
                    "health": 92,
                    "status": "excellent",
                    "lastMaintenance": "2024-01-14",
                    "issues": []
                }
            }
        },
        {
            "vehicleId": "Truck-102",
            "driver": "Sarah Johnson",
            "overallHealth": 94,
            "systems": {
                "backingCamera": {
                    "health": 98,
                    "status": "excellent",
                    "lastMaintenance": "2024-01-16",
                    "issues": []
                },
                "automaticBraking": {
                    "health": 95,
                    "status": "excellent",
                    "lastMaintenance": "2024-01-14",
                    "issues": []
                },
                "speedRestriction": {
                    "health": 92,
                    "status": "excellent",
                    "lastMaintenance": "2024-01-15",
                    "issues": []
                },
                "lensCleaning": {
                    "health": 100,
                    "status": "excellent",
                    "lastMaintenance": "2024-01-16",
                    "issues": []
                },
                "brakeOverride": {
                    "health": 90,
                    "status": "good",
                    "lastMaintenance": "2024-01-13",
                    "issues": []
                }
            }
        },
        {
            "vehicleId": "Truck-103",
            "driver": "Mike Davis",
            "overallHealth": 65,
            "systems": {
                "backingCamera": {
                    "health": 70,
                    "status": "fair",
                    "lastMaintenance": "2024-01-05",
                    "issues": ["Frequent lens cleaning required"]
                },
                "automaticBraking": {
                    "health": 75,
                    "status": "fair",
                    "lastMaintenance": "2024-01-08",
                    "issues": ["High activation frequency"]
                },
                "speedRestriction": {
                    "health": 60,
                    "status": "poor",
                    "lastMaintenance": "2024-01-03",
                    "issues": ["Frequent violations", "System calibration needed"]
                },
                "lensCleaning": {
                    "health": 45,
                    "status": "poor",
                    "lastMaintenance": "2024-01-02",
                    "issues": ["Delayed cleaning response", "Lens quality degraded"]
                },
                "brakeOverride": {
                    "health": 55,
                    "status": "poor",
                    "lastMaintenance": "2024-01-04",
                    "issues": ["Excessive override usage", "System stress"]
                }
            }
        }
    ]
    return jsonify(system_health_data)

# Lens Cleaning Alerts
@app.route("/api/alerts/lens-cleaning", methods=["GET"])
def lens_cleaning_alerts():
    lens_alerts = [
        {
            "id": 1,
            "vehicleId": "Truck-103",
            "driver": "Mike Davis",
            "alertType": "lens_cleaning_required",
            "triggeredAt": datetime.now().isoformat(),
            "timeElapsed": 15,  # minutes
            "threshold": 10,  # minutes
            "severity": "high",
            "status": "pending",
            "location": {"lat": 43.64, "lng": -79.37},
            "message": "Lens cleaning required - 15 minutes elapsed (threshold: 10 minutes)"
        },
        {
            "id": 2,
            "vehicleId": "Truck-101",
            "driver": "John Smith",
            "alertType": "lens_cleaning_delayed",
            "triggeredAt": datetime.now().isoformat(),
            "timeElapsed": 8,
            "threshold": 5,
            "severity": "medium",
            "status": "pending",
            "location": {"lat": 43.6532, "lng": -79.3832},
            "message": "Lens cleaning delayed - 8 minutes elapsed (threshold: 5 minutes)"
        }
    ]
    return jsonify(lens_alerts)

# Risk Threshold Configuration
@app.route("/api/risk-thresholds", methods=["GET"])
def get_risk_thresholds():
    risk_thresholds = {
        "heatmapRiskLevels": {
            "critical_risk": {
                "minIncidents": 10,
                "color": "#dc3545",
                "description": "Critical Risk - Immediate attention required"
            },
            "high_risk": {
                "minIncidents": 7,
                "maxIncidents": 9,
                "color": "#fd7e14",
                "description": "High Risk - Urgent monitoring needed"
            },
            "medium_risk": {
                "minIncidents": 4,
                "maxIncidents": 6,
                "color": "#ffc107",
                "description": "Medium Risk - Regular monitoring required"
            },
            "low_risk": {
                "minIncidents": 1,
                "maxIncidents": 3,
                "color": "#28a745",
                "description": "Low Risk - Minimal concern"
            }
        },
        "driverAssessmentThresholds": {
            "gradeA": {
                "minScore": 90,
                "description": "Excellent performance"
            },
            "gradeB": {
                "minScore": 80,
                "maxScore": 89,
                "description": "Good performance"
            },
            "gradeC": {
                "minScore": 70,
                "maxScore": 79,
                "description": "Average performance"
            },
            "gradeD": {
                "minScore": 60,
                "maxScore": 69,
                "description": "Below average performance"
            },
            "gradeF": {
                "maxScore": 59,
                "description": "Poor performance - intervention required"
            }
        },
        "systemHealthThresholds": {
            "excellent": {
                "minHealth": 90,
                "color": "#28a745",
                "description": "System operating optimally"
            },
            "good": {
                "minHealth": 80,
                "maxHealth": 89,
                "color": "#ffc107",
                "description": "System functioning well"
            },
            "fair": {
                "minHealth": 70,
                "maxHealth": 79,
                "color": "#fd7e14",
                "description": "System needs attention"
            },
            "poor": {
                "maxHealth": 69,
                "color": "#dc3545",
                "description": "System requires immediate maintenance"
            }
        },
        "lensCleaningThresholds": {
            "immediate": {
                "maxMinutes": 5,
                "severity": "medium",
                "description": "Lens cleaning required within 5 minutes"
            },
            "urgent": {
                "maxMinutes": 10,
                "severity": "high",
                "description": "Lens cleaning required within 10 minutes"
            },
            "critical": {
                "maxMinutes": 15,
                "severity": "critical",
                "description": "Lens cleaning critically overdue"
            }
        }
    }
    return jsonify(risk_thresholds)

# Update Risk Thresholds
@app.route("/api/risk-thresholds", methods=["POST"])
def update_risk_thresholds():
    # In a real application, this would update the database
    # For now, we'll just return success
    return jsonify({
        "status": "success",
        "message": "Risk thresholds updated successfully",
        "timestamp": datetime.now().isoformat()
    })

# Safety analytics
@app.route("/api/analytics/safety", methods=["GET"])
def safety_analytics():
    return jsonify({
        "labels": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "backingIncidents": [2, 1, 3, 2, 4, 1, 0],
        "automaticBraking": [5, 8, 6, 9, 7, 3, 2],
        "speedViolations": [1, 2, 0, 3, 2, 1, 0],
        "brakeOverrideEvents": [3, 5, 4, 7, 6, 2, 1],
        "incidentsWithPerson": [1, 0, 2, 1, 3, 0, 0],
        "geofenceViolations": [2, 3, 1, 4, 2, 1, 0]
    })

if __name__ == "__main__":
    app.run(debug=True)