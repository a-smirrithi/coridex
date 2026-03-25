const axios = require("axios");

let lat = 13.0827;
let lon = 80.2707;

setInterval(() => {
  lat += 0.0005;
  lon += 0.0005;

  axios.post("http://localhost:3000/bus-data", {
    bus_id: "BUS_1",
    latitude: lat,
    longitude: lon,
    timestamp: Date.now()
  });

  console.log("Sent:", lat, lon);
}, 3000);