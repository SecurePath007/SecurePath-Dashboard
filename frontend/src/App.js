import React from "react";
import DashboardMetrics from "./DashboardMetrics";
import FleetMap from "./FleetMap";
import GeoFenceMap from "./GeoFenceMap";
import HeatMap from "./HeatMap";
import Charts from "./Charts";
import VehicleChart from "./VehicleChart";
import AlertsPanel from "./AlertsPanel";
import ThresholdAlerts from "./ThresholdAlerts";
import VehicleAlertReport from "./VehicleAlertReport";
import DriverAssessment from "./DriverAssessment";
import SystemHealth from "./SystemHealth";
import LensCleaningAlerts from "./LensCleaningAlerts";
import GeoFenceViolations from "./GeoFenceViolations";
import RiskThresholdSettings from "./RiskThresholdSettings";

function App() {
  return (
    <div className="dashboard">
      {/* Dashboard Header */}
      <div className="dashboard-header">
        <h1 className="dashboard-title">🚛 SecurePath Safety Dashboard</h1>
        <p className="dashboard-subtitle">
          Vehicle backing assistance, automatic braking, and speed restriction monitoring with brake override tracking
        </p>
      </div>

      {/* Dashboard Metrics */}
      <DashboardMetrics />

      {/* Fleet Map */}
      <FleetMap />

      {/* Geo-Fence Map */}
      <GeoFenceMap />

      {/* Heat Map */}
      <HeatMap />

      {/* Charts Grid */}
      <div className="charts-grid">
        <Charts />
        <VehicleChart />
      </div>

      {/* Alerts Panel */}
      <AlertsPanel />

      {/* Threshold Monitoring */}
      <ThresholdAlerts />

      {/* Vehicle Alert Report */}
      <VehicleAlertReport />

      {/* Driver Assessment */}
      <DriverAssessment />

      {/* System Health Monitoring */}
      <SystemHealth />

      {/* Lens Cleaning Alerts */}
      <LensCleaningAlerts />

      {/* Geo-Fence Violations */}
      <GeoFenceViolations />

      {/* Risk Threshold Settings */}
      <RiskThresholdSettings />
    </div>
  );
}

export default App;
