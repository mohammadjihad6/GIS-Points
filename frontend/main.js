require([
  "esri/Map",
  "esri/views/MapView",
  "esri/layers/GraphicsLayer",
  "esri/Graphic",
  "esri/geometry/Point",
  "esri/geometry/Circle",
  "esri/geometry/support/geodesicUtils",
], function (
  Map,
  MapView,
  GraphicsLayer,
  Graphic,
  Point,
  Circle,
  geodesicUtils
) {
  const DUBAI_CENTER_COORDS = { lng: 55.2708, lat: 25.2048 };
  const RADIUS_KM = 10;
  const API_URL = "http://localhost:3001/api/points";

  const circleLayer = new GraphicsLayer();
  const pointsLayer = new GraphicsLayer();

  const centerPoint = new Point({
    longitude: DUBAI_CENTER_COORDS.lng,
    latitude: DUBAI_CENTER_COORDS.lat,
  });
  const radiusCircle = new Circle({
    center: centerPoint,
    radius: RADIUS_KM,
    radiusUnit: "kilometers",
  });
  const circleGraphic = new Graphic({
    geometry: radiusCircle,
    symbol: {
      type: "simple-fill",
      color: [0, 123, 255, 0.15],
      outline: { color: [0, 123, 255, 0.8], width: 2 },
    },
  });
  circleLayer.add(circleGraphic);

  const map = new Map({
    basemap: "streets-vector",
    layers: [circleLayer, pointsLayer],
  });

  const view = new MapView({
    container: "viewDiv",
    map: map,
    center: centerPoint,
    zoom: 11,
  });

  async function fetchAndDisplayPoints() {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Failed to fetch points");
      const points = await response.json();

      pointsLayer.removeAll();

      points.forEach((point) => {
        const pointGeometry = new Point({
          latitude: point.lat,
          longitude: point.lng,
        });
        const distanceResult = geodesicUtils.geodesicDistance(
          centerPoint,
          pointGeometry,
          "kilometers"
        );
        const distanceFromCenter = distanceResult.distance;

        if (distanceFromCenter <= RADIUS_KM) {
          const pointGraphic = new Graphic({
            geometry: pointGeometry,
            symbol: {
              type: "simple-marker",
              style: "circle",
              color: "red",
              size: "10px",
              outline: { color: [255, 255, 255], width: 1 },
            },
            attributes: {
              Name: point.name,
              Latitude: point.lat,
              Longitude: point.lng,
              Distance: `${distanceFromCenter.toFixed(2)} km`,
            },
            popupTemplate: {
              title: "{Name}",
              content: `<b>Latitude:</b> {Latitude}<br><b>Longitude:</b> {Longitude}<br><b>Distance from Center:</b> {Distance}`,
            },
          });
          pointsLayer.add(pointGraphic);
        }
      });
    } catch (error) {
      console.error("Error displaying points:", error);
    }
  }

  view.when(() => {
    const form = document.getElementById("addPointForm");
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const name = document.getElementById("input-name").value;
      const lat = parseFloat(document.getElementById("input-lat").value);
      const lng = parseFloat(document.getElementById("input-lng").value);
      if (!name || isNaN(lat) || isNaN(lng)) {
        return alert("Please fill out all fields correctly.");
      }
      const userPoint = new Point({ latitude: lat, longitude: lng });
      const distanceResult = geodesicUtils.geodesicDistance(
        centerPoint,
        userPoint,
        "kilometers"
      );
      const distance = distanceResult.distance;

      if (distance <= RADIUS_KM) {
        try {
          const postResponse = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, lat, lng }),
          });
          if (!postResponse.ok)
            throw new Error(`Server error: ${postResponse.status}`);

          alert("Point added successfully!");
          form.reset();
          fetchAndDisplayPoints();
        } catch (error) {
          console.error("Failed to add point:", error);
          alert("Failed to add point. See console for details.");
        }
      } else {
        alert(
          `Error: Point must be within ${RADIUS_KM} km of the center.\nYour point is ~${distance.toFixed(
            2
          )} km away.`
        );
      }
    });

    fetchAndDisplayPoints();
  });
});
