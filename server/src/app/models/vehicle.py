from datetime import datetime
from app import db

class Vehicle(db.Model):
    """Vehicle model for tracking fleet vehicles"""
    
    __tablename__ = 'vehicles'
    
    id = db.Column(db.String(50), primary_key=True)
    driver_id = db.Column(db.String(50), db.ForeignKey('drivers.id'), nullable=True)
    status = db.Column(db.String(20), nullable=False, default='Active')
    lat = db.Column(db.Float, nullable=False)
    lng = db.Column(db.Float, nullable=False)
    speed = db.Column(db.Float, nullable=False, default=0.0)
    fuel = db.Column(db.Integer, nullable=False, default=100)
    route = db.Column(db.String(100), nullable=True)
    last_update = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Safety system metrics
    brake_override_count = db.Column(db.Integer, default=0)
    reversing_speed = db.Column(db.Float, default=0.0)
    backing_incidents = db.Column(db.Integer, default=0)
    automatic_braking_events = db.Column(db.Integer, default=0)
    speed_violations = db.Column(db.Integer, default=0)
    geofence_violations = db.Column(db.Integer, default=0)
    
    # Relationships
    driver = db.relationship('Driver', backref='vehicles', lazy=True)
    alerts = db.relationship('Alert', backref='vehicle', lazy=True)
    incidents = db.relationship('Incident', backref='vehicle', lazy=True)
    
    def __repr__(self):
        return f'<Vehicle {self.id}>'
    
    def to_dict(self):
        """Convert vehicle to dictionary for API responses"""
        return {
            'id': self.id,
            'driver': self.driver.name if self.driver else 'Unknown',
            'status': self.status,
            'lat': self.lat,
            'lng': self.lng,
            'speed': self.speed,
            'fuel': self.fuel,
            'route': self.route,
            'lastUpdate': self.last_update.isoformat(),
            'brakeOverrideCount': self.brake_override_count,
            'reversingSpeed': self.reversing_speed,
            'backingIncidents': self.backing_incidents,
            'automaticBrakingEvents': self.automatic_braking_events,
            'speedViolations': self.speed_violations,
            'geofenceViolations': self.geofence_violations
        }
