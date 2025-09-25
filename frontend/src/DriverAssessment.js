import React, { useEffect, useState } from 'react';

function DriverAssessment() {
  const [driverAssessments, setDriverAssessments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDriverAssessments = async () => {
      try {
        const response = await fetch('http://127.0.0.1:5000/api/drivers/assessment');
        const data = await response.json();
        setDriverAssessments(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching driver assessments:', error);
        setLoading(false);
      }
    };

    fetchDriverAssessments();
    
    // Refresh assessments every 5 minutes
    const interval = setInterval(fetchDriverAssessments, 300000);
    return () => clearInterval(interval);
  }, []);

  const getGradeColor = (grade) => {
    switch (grade) {
      case 'A+':
      case 'A':
      case 'A-':
        return '#28a745';
      case 'B+':
      case 'B':
      case 'B-':
        return '#ffc107';
      case 'C+':
      case 'C':
      case 'C-':
        return '#fd7e14';
      case 'D':
        return '#dc3545';
      case 'F':
        return '#6f42c1';
      default:
        return '#6c757d';
    }
  };

  const getScoreColor = (score) => {
    if (score >= 90) return '#28a745';
    if (score >= 80) return '#ffc107';
    if (score >= 70) return '#fd7e14';
    if (score >= 60) return '#dc3545';
    return '#6f42c1';
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'excellent':
        return '🌟';
      case 'improving':
        return '📈';
      case 'stable':
        return '➡️';
      case 'declining':
        return '📉';
      case 'needs_improvement':
        return '⚠️';
      case 'critical':
        return '🚨';
      default:
        return '📊';
    }
  };

  const getExperienceLevelColor = (level) => {
    switch (level) {
      case 'senior':
        return '#28a745';
      case 'intermediate':
        return '#ffc107';
      case 'junior':
        return '#dc3545';
      default:
        return '#6c757d';
    }
  };

  if (loading) {
    return (
      <div className="alerts-container">
        <h2 className="chart-title">Driver Performance Assessment</h2>
        <div>Loading driver assessments...</div>
      </div>
    );
  }

  return (
    <div className="alerts-container">
      <h2 className="chart-title">Driver Performance Assessment</h2>
      <p style={{ marginBottom: "20px", color: "#666", fontSize: "0.9rem" }}>
        30-day performance evaluation with detailed grading and recommendations
      </p>

      <div style={{ display: "grid", gap: "25px" }}>
        {driverAssessments.map((driver) => (
          <div 
            key={driver.driverId} 
            style={{ 
              border: `2px solid ${getScoreColor(driver.overallScore)}`,
              borderRadius: "15px",
              padding: "25px",
              backgroundColor: "#fff",
              boxShadow: "0 6px 20px rgba(0,0,0,0.1)"
            }}
          >
            {/* Driver Header */}
            <div style={{ 
              display: "flex", 
              justifyContent: "space-between", 
              alignItems: "center",
              marginBottom: "20px",
              paddingBottom: "15px",
              borderBottom: "2px solid #eee"
            }}>
              <div>
                <h3 style={{ margin: "0 0 8px 0", color: "#333", fontSize: "1.4rem" }}>
                  {driver.driverName}
                </h3>
                <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
                  <span style={{ color: "#666" }}>
                    <strong>Vehicle:</strong> {driver.vehicleId}
                  </span>
                  <span 
                    style={{ 
                      padding: "6px 12px", 
                      borderRadius: "6px", 
                      backgroundColor: getExperienceLevelColor(driver.experienceLevel),
                      color: "white",
                      fontSize: "0.9rem",
                      fontWeight: "bold"
                    }}
                  >
                    {driver.experienceLevel.toUpperCase()}
                  </span>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ 
                  fontSize: "2.5rem", 
                  marginBottom: "8px",
                  color: getGradeColor(driver.overallGrade)
                }}>
                  {driver.overallGrade}
                </div>
                <div style={{ 
                  fontSize: "1.2rem",
                  fontWeight: "bold",
                  color: getScoreColor(driver.overallScore)
                }}>
                  {driver.overallScore}%
                </div>
              </div>
            </div>

            {/* Performance Grades Grid */}
            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
              gap: "15px",
              marginBottom: "20px"
            }}>
              {Object.entries(driver.grades).map(([category, gradeData]) => (
                <div 
                  key={category}
                  style={{ 
                    padding: "15px",
                    backgroundColor: "#f8f9fa",
                    borderRadius: "10px",
                    borderLeft: `4px solid ${getGradeColor(gradeData.grade)}`
                  }}
                >
                  <div style={{ 
                    display: "flex", 
                    justifyContent: "space-between", 
                    alignItems: "center",
                    marginBottom: "8px"
                  }}>
                    <h4 style={{ margin: "0", fontSize: "0.9rem", color: "#333" }}>
                      {category.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </h4>
                    <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                      <span style={{ 
                        fontSize: "1.1rem",
                        fontWeight: "bold",
                        color: getGradeColor(gradeData.grade)
                      }}>
                        {gradeData.grade}
                      </span>
                      <span style={{ fontSize: "0.8rem" }}>
                        {getTrendIcon(gradeData.trend)}
                      </span>
                    </div>
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "#666", marginBottom: "5px" }}>
                    Score: {gradeData.score}%
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "#888" }}>
                    {gradeData.details}
                  </div>
                </div>
              ))}
            </div>

            {/* Recommendations */}
            <div style={{ 
              backgroundColor: "#e3f2fd", 
              padding: "15px", 
              borderRadius: "10px",
              border: "1px solid #bbdefb"
            }}>
              <h4 style={{ margin: "0 0 10px 0", color: "#1976d2" }}>
                📋 Recommendations:
              </h4>
              <ul style={{ margin: "0", paddingLeft: "20px" }}>
                {driver.recommendations.map((recommendation, index) => (
                  <li key={index} style={{ marginBottom: "5px", color: "#333" }}>
                    {recommendation}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DriverAssessment;
