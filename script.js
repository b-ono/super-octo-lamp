const map = L.map("map", { scrollWheelZoom: false }).setView([46.6, 10.6], 8);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  maxZoom: 13,
  minZoom: 5,
}).addTo(map);

const stops = {
  "Gai\u00dfau": [47.466, 9.604],
  Landeck: [47.138, 10.564],
  Reschenpass: [46.83, 10.507],
  Meran: [46.668, 11.159],
  Rovereto: [45.89, 11.04],
  Ballino: [45.94, 10.8],
  Ledrosee: [45.88, 10.74],
  Riva: [45.885, 10.844],
};

const routes = [
  {
    name: "Tag 1",
    color: "#95502c",
    points: ["Gai\u00dfau", "Landeck", "Reschenpass", "Meran"],
  },
  {
    name: "Tag 2",
    color: "#ae8f51",
    points: ["Meran", "Rovereto", "Ballino", "Ledrosee", "Riva"],
  },
  {
    name: "Tag 3",
    color: "#1e3246",
    points: ["Riva", "Rovereto", "Reschenpass", "Landeck", "Gai\u00dfau"],
  },
];

const layers = [];

routes.forEach((route) => {
  const coords = route.points.map((point) => stops[point]);
  const line = L.polyline(coords, {
    color: route.color,
    weight: 5,
    opacity: 0.85,
  }).addTo(map);

  line.bindTooltip(route.name, { sticky: true });
  layers.push(line);
});

Object.entries(stops).forEach(([name, coords]) => {
  const marker = L.circleMarker(coords, {
    radius: 6,
    color: "#0d233a",
    fillColor: "#f5f4ea",
    fillOpacity: 0.9,
    weight: 2,
  }).addTo(map);

  marker.bindPopup(`<strong>${name}</strong>`);
  layers.push(marker);
});

const group = L.featureGroup(layers);
map.fitBounds(group.getBounds().pad(0.15));
