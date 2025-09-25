from datetime import datetime
from app import db

class Geofence(db.Model):
    """Geofence model for defining geographical boundaries with speed limits"""
    
    __tablename__ = 'geofences'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    geofence_type = db.Column(db.String(50), nullable=False)  # school_zone, residential, commercial, warehouse, construction
    center_lat = db.Column(db.Float, nullable=False)
    center_lng = db.Column(db.Float, nullable=False)
    radius = db.Column(db.Float, nullable=False)  # in meters
    default_speed_limit = db.Column(db.Float, nullable=False)  # km/h
    description = db.Column(db.Text, nullable=True)
    
    # Time restrictions
    time_restrictions_start = db.Column(db.Time, nullable=True)
    time_restrictions_end = db.Column(db.Time, nullable=True)
    time_restrictions_days = db.Column(db.String(20), nullable=True)  # comma-separated days
    
    # Status
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    violations = db.relationship('GeofenceViolation', backref='geofence', lazy=True)
    
    def __repr__(self):
        return f'<Geofence {self.name}>'
    
    def to_dict(self):
        """Convert geofence to dictionary for API responses"""
        return {
            'id': self.id,
            'name': self.name,
            'type': self.geofence_type,
            'center': {
                'lat': self.center_lat,
                'lng': self.center_lng
            },
            'radius': self.radius,
            'defaultSpeedLimit': self.default_speed_limit,
            'description': self.description,
            'timeRestrictions': {
                'start': self.time_restrictions_start.strftime('%H:%M') if self.time_restrictions_start else None,
                'end': self.time_restrictions_end.strftime('%H:%M') if self.time_restrictions_end else None,
                'days': self.time_restrictions_days.split(',') if self.time_restrictions_days else []
            } if self.time_restrictions_start else None,
            'isActive': self.is_active,
            'createdAt': self.created_at.isoformat(),
            'updatedAt': self.updated_at.isoformat()
        }

class GeofenceViolation(db.Model):
    """Model for tracking geo-fence speed violations"""
    
    __tablename__ = 'geofence_violations'
    
    id = db.Column(db.Integer, primary_key=True)
    vehicle_id = db.Column(db.String(50), db.ForeignKey('vehicles.id'), nullable=False)
    geofence_id = db.Column(db.Integer, db.ForeignKey('geofences.id'), nullable=False)
    speed_limit = db.Column(db.Float, nullable=False)
    actual_speed = db.Column(db.Float, nullable=False)
    speed_violation = db.Column(db.Float, nullable=False)  # actual - limit
    violation_percentage = db.Column(db.Float, nullable=False)  # (violation / limit) * 100
    violation_type = db.Column(db.String(100), nullable=False)
    severity = db.Column(db.String(20), nullable=False)  # low, medium, high, critical
    location_lat = db.Column(db.Float, nullable=False)
    location_lng = db.Column(db.Float, nullable=False)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
    
    def __repr__(self):
        return f'<GeofenceViolation {self.id}>'
    
    def to_dict(self):
        """Convert violation to dictionary for API responses"""
        return {
            'id': self.id,
            'vehicleId': self.vehicle_id,
            'geofenceId': self.geofence_id,
            'geofenceName': self.geofence.name if self.geofence else 'Unknown',
            'geofenceType': self.geofence.geofence_type if self.geofence else 'unknown',
            'speedLimit': self.speed_limit,
            'actualSpeed': self.actual_speed,
            'speedViolation': self.speed_violation,
            'violationPercentage': self.violation_percentage,
            'violationType': self.violation_type,
            'severity': self.severity,
            'location': {
                'lat': self.location_lat,
                'lng': self.location_lng
            },
            'timestamp': self.timestamp.isoformat(),
            'driver': self.vehicle.driver.name if self.vehicle and self.vehicle.driver else 'Unknown'
        }
