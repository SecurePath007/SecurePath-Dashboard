#!/usr/bin/env python3
"""
SecurePath Safety Dashboard - Main Application Entry Point
"""

import os
from app import create_app, db
from app.models import Vehicle, Driver, Alert, Geofence, Incident

# Create Flask application
app = create_app()

@app.shell_context_processor
def make_shell_context():
    """Make database models available in Flask shell"""
    return {
        'db': db,
        'Vehicle': Vehicle,
        'Driver': Driver,
        'Alert': Alert,
        'Geofence': Geofence,
        'Incident': Incident
    }

@app.cli.command()
def init_db():
    """Initialize the database with tables"""
    db.create_all()
    print("Database tables created successfully!")

@app.cli.command()
def seed_db():
    """Seed the database with initial data"""
    from app.seed import seed_database
    seed_database()
    print("Database seeded successfully!")

if __name__ == '__main__':
    # Development server
    app.run(
        host='0.0.0.0',
        port=int(os.getenv('PORT', 5000)),
        debug=os.getenv('FLASK_DEBUG', 'False').lower() == 'true'
    )
