from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # allow frontend to fetch from backend

@app.route("/api/hello")
def hello():
    return jsonify({"message": "Hello from the SecurePath backend"})

@app.route("/api/alerts")
def alerts():
    data = [
        {"vehicle": "Truck 23", "type": "Brake Override"},
        {"vehicle": "Truck 41", "type": "Camera Obstructed"},
        {"vehicle": "System", "type": "All Clear"}
    ]
    return jsonify(data)

@app.route("/api/fleet")
def fleet():
    data = {
        "vehicles": [
            {"id": "Truck 12", "status": "running", "lat": 43.6532, "lng": -79.3832},   # Toronto
            {"id": "Truck 23", "status": "offline", "lat": 40.7128, "lng": -74.0060}, # NYC
            {"id": "Truck 41", "status": "running", "lat": 34.0522, "lng": -118.2437} # LA
        ]
    }
    return jsonify(data)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)