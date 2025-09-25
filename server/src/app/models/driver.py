from datetime import datetime
from app import db

class Driver(db.Model):
    """Driver model for tracking driver information and performance"""
    
    __tablename__ = 'drivers'
    
    id = db.Column(db.String(50), primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    phone = db.Column(db.String(20), nullable=True)
    license_number = db.Column(db.String(50), unique=True, nullable=False)
    experience_level = db.Column(db.String(20), nullable=False, default='junior')  # junior, intermediate, senior
    hire_date = db.Column(db.Date, nullable=False, default=datetime.utcnow().date())
    is_active = db.Column(db.Boolean, default=True)
    
    # Performance metrics
    total_incidents = db.Column(db.Integer, default=0)
    total_violations = db.Column(db.Integer, default=0)
    safety_score = db.Column(db.Float, default=100.0)
    last_assessment = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Assessment grades
    brake_override_grade = db.Column(db.String(2), default='A')
    speed_control_grade = db.Column(db.String(2), default='A')
    lens_maintenance_grade = db.Column(db.String(2), default='A')
    incident_avoidance_grade = db.Column(db.String(2), default='A')
    geofence_compliance_grade = db.Column(db.String(2), default='A')
    overall_grade = db.Column(db.String(2), default='A')
    
    def __repr__(self):
        return f'<Driver {self.name}>'
    
    def to_dict(self):
        """Convert driver to dictionary for API responses"""
        return {
            'id': self.id,
            'name': self.name,
            'email': self.email,
            'phone': self.phone,
            'licenseNumber': self.license_number,
            'experienceLevel': self.experience_level,
            'hireDate': self.hire_date.isoformat(),
            'isActive': self.is_active,
            'totalIncidents': self.total_incidents,
            'totalViolations': self.total_violations,
            'safetyScore': self.safety_score,
            'lastAssessment': self.last_assessment.isoformat(),
            'grades': {
                'brakeOverride': self.brake_override_grade,
                'speedControl': self.speed_control_grade,
                'lensMaintenance': self.lens_maintenance_grade,
                'incidentAvoidance': self.incident_avoidance_grade,
                'geofenceCompliance': self.geofence_compliance_grade,
                'overall': self.overall_grade
            }
        }
