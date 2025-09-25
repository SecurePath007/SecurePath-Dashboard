from .vehicles import seed_vehicles
from .drivers import seed_drivers
from .geofences import seed_geofences
from .alerts import seed_alerts

def seed_database():
    """Seed the database with initial data"""
    print("Seeding database...")
    
    # Seed in order due to foreign key dependencies
    seed_drivers()
    seed_vehicles()
    seed_geofences()
    seed_alerts()
    
    print("Database seeding completed!")
