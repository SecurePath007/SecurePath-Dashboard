-- SecurePath Safety Dashboard Database Initialization
-- This script sets up the initial database structure

-- Create database if it doesn't exist
-- Note: This is typically handled by the PostgreSQL container

-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";

-- Create custom types
DO $$ BEGIN
    CREATE TYPE vehicle_status AS ENUM ('Active', 'Idle', 'Maintenance', 'Offline');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE experience_level AS ENUM ('junior', 'intermediate', 'senior');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE geofence_type AS ENUM ('school_zone', 'residential', 'commercial', 'warehouse', 'construction');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE alert_severity AS ENUM ('low', 'medium', 'high', 'critical');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Create indexes for better performance
-- These will be created by SQLAlchemy migrations, but we can add some custom ones here

-- Performance indexes
CREATE INDEX IF NOT EXISTS idx_vehicles_location ON vehicles USING GIST (ST_Point(lng, lat));
CREATE INDEX IF NOT EXISTS idx_vehicles_status ON vehicles (status);
CREATE INDEX IF NOT EXISTS idx_vehicles_last_update ON vehicles (last_update);

CREATE INDEX IF NOT EXISTS idx_alerts_timestamp ON alerts (timestamp);
CREATE INDEX IF NOT EXISTS idx_alerts_severity ON alerts (severity);
CREATE INDEX IF NOT EXISTS idx_alerts_vehicle_id ON alerts (vehicle_id);

CREATE INDEX IF NOT EXISTS idx_geofence_violations_timestamp ON geofence_violations (timestamp);
CREATE INDEX IF NOT EXISTS idx_geofence_violations_severity ON geofence_violations (severity);
CREATE INDEX IF NOT EXISTS idx_geofence_violations_location ON geofence_violations USING GIST (ST_Point(location_lng, location_lat));

-- Create views for common queries
CREATE OR REPLACE VIEW vehicle_safety_summary AS
SELECT 
    v.id,
    v.status,
    d.name as driver_name,
    d.experience_level,
    v.brake_override_count,
    v.reversing_speed,
    v.backing_incidents,
    v.automatic_braking_events,
    v.speed_violations,
    v.geofence_violations,
    v.last_update
FROM vehicles v
LEFT JOIN drivers d ON v.driver_id = d.id;

CREATE OR REPLACE VIEW active_alerts_summary AS
SELECT 
    a.id,
    a.type,
    a.severity,
    a.message,
    a.vehicle_id,
    v.status as vehicle_status,
    d.name as driver_name,
    a.timestamp
FROM alerts a
LEFT JOIN vehicles v ON a.vehicle_id = v.id
LEFT JOIN drivers d ON v.driver_id = d.id
WHERE a.is_active = true
ORDER BY a.timestamp DESC;

-- Create functions for common operations
CREATE OR REPLACE FUNCTION calculate_violation_severity(
    speed_limit FLOAT,
    actual_speed FLOAT
) RETURNS alert_severity AS $$
BEGIN
    IF actual_speed >= speed_limit * 2 THEN
        RETURN 'critical';
    ELSIF actual_speed >= speed_limit * 1.5 THEN
        RETURN 'high';
    ELSIF actual_speed >= speed_limit * 1.2 THEN
        RETURN 'medium';
    ELSE
        RETURN 'low';
    END IF;
END;
$$ LANGUAGE plpgsql;

-- Grant permissions
-- Note: In production, create specific users with limited permissions
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO securepath;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO securepath;
GRANT ALL PRIVILEGES ON ALL FUNCTIONS IN SCHEMA public TO securepath;
