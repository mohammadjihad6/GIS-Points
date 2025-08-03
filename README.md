# GIS Points Submission Task

This web application allows users to submit geographic points (latitude, longitude, and name) and visualize them on a map within a predefined radius in Dubai.

## How to Run the Application

### 1. Backend Server

- Navigate to the `backend` directory:

  ```bash
  cd backend

  Install dependencies:
  npm install

  Run the server:
  node server.js

  The server will start on http://localhost:3001

  ```

### 2. Frontend Application

    Open the frontend directory in your code editor (e.g., VS Code).

    If using VS Code, install the Live Server extension.

    Right-click on index.html and choose "Open with Live Server".

    Your browser will open the application, usually at http://127.0.0.1:5500.

```

Tools, Libraries, and Frameworks:

  Backend: Node.js, Express.js, Cors

  Frontend: Vanilla JavaScript (ES6+), HTML5, CSS3

  Mapping Library: ArcGIS Maps SDK for JavaScript (v4.29)

API Endpoint Descriptions

POST /api/points

  Description: Accepts and saves a new geographic point.

  Request Body (JSON):

  {

"name": "Example Place",
"lat": 25.2048,
"lng": 55.2708
}

Response:

  201 Created: On success.

  400 Bad Request: If required fields are missing.

  GET /api/points

  Description: Returns a list of all saved points.

  Response (JSON):

  [

{
"name": "Example Place",
"lat": 25.2048,
"lng": 55.2708
}
]

Known Issues or Limitations

  The backend stores data in memory, so all submitted points will be lost when the server is restarted.

  The application requires an active internet connection to load the ArcGIS Maps SDK and basemap tiles.

```

```

```
