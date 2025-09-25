from app import db
from app.models import Driver
from datetime import date, datetime

def seed_drivers():
    """Seed drivers table with sample data"""
    print("Seeding drivers...")
    
    drivers_data = [
        {
            'id': 'DRV001',
            'name': 'John Smith',
            'email': 'john.smith@securepath.com',
            'phone': '+1-555-0101',
            'license_number': 'DL123456789',
            'experience_level': 'senior',
            'hire_date': date(2020, 1, 15),
            'is_active': True,
            'total_incidents': 2,
            'total_violations': 5,
            'safety_score': 92.5,
            'brake_override_grade': 'A',
            'speed_control_grade': 'A-',
            'lens_maintenance_grade': 'A',
            'incident_avoidance_grade': 'A',
            'geofence_compliance_grade': 'B+',
            'overall_grade': 'A-'
        },
        {
            'id': 'DRV002',
            'name': 'Sarah Johnson',
            'email': 'sarah.johnson@securepath.com',
            'phone': '+1-555-0102',
            'license_number': 'DL123456790',
            'experience_level': 'intermediate',
            'hire_date': date(2021, 6, 10),
            'is_active': True,
            'total_incidents': 1,
            'total_violations': 3,
            'safety_score': 88.0,
            'brake_override_grade': 'B+',
            'speed_control_grade': 'A-',
            'lens_maintenance_grade': 'A',
            'incident_avoidance_grade': 'A-',
            'geofence_compliance_grade': 'A',
            'overall_grade': 'A-'
        },
        {
            'id': 'DRV003',
            'name': 'Mike Davis',
            'email': 'mike.davis@securepath.com',
            'phone': '+1-555-0103',
            'license_number': 'DL123456791',
            'experience_level': 'junior',
            'hire_date': date(2022, 3, 20),
            'is_active': True,
            'total_incidents': 4,
            'total_violations': 12,
            'safety_score': 75.5,
            'brake_override_grade': 'C+',
            'speed_control_grade': 'C',
            'lens_maintenance_grade': 'B',
            'incident_avoidance_grade': 'C+',
            'geofence_compliance_grade': 'D+',
            'overall_grade': 'C'
        },
        {
            'id': 'DRV004',
            'name': 'Lisa Chen',
            'email': 'lisa.chen@securepath.com',
            'phone': '+1-555-0104',
            'license_number': 'DL123456792',
            'experience_level': 'intermediate',
            'hire_date': date(2021, 9, 5),
            'is_active': True,
            'total_incidents': 0,
            'total_violations': 2,
            'safety_score': 95.0,
            'brake_override_grade': 'A',
            'speed_control_grade': 'A',
            'lens_maintenance_grade': 'A+',
            'incident_avoidance_grade': 'A',
            'geofence_compliance_grade': 'A',
            'overall_grade': 'A'
        },
        {
            'id': 'DRV005',
            'name': 'Robert Wilson',
            'email': 'robert.wilson@securepath.com',
            'phone': '+1-555-0105',
            'license_number': 'DL123456793',
            'experience_level': 'senior',
            'hire_date': date(2019, 11, 12),
            'is_active': True,
            'total_incidents': 1,
            'total_violations': 4,
            'safety_score': 89.5,
            'brake_override_grade': 'A-',
            'speed_control_grade': 'B+',
            'lens_maintenance_grade': 'A',
            'incident_avoidance_grade': 'A-',
            'geofence_compliance_grade': 'B+',
            'overall_grade': 'B+'
        }
    ]
    
    for driver_data in drivers_data:
        # Check if driver already exists
        existing_driver = Driver.query.filter_by(id=driver_data['id']).first()
        if not existing_driver:
            driver = Driver(**driver_data)
            db.session.add(driver)
    
    db.session.commit()
    print(f"Seeded {len(drivers_data)} drivers")
